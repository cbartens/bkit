
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/docs.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/manage/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/core/.agents/rules.md .bkit/core/.bkit/install.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/wo … [bkit] line shortened, 4431 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (up to 1200s), 4th in line: in use by bkit tests run bkit:gate:static-unit-integration 1300-manager-s-answer build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 49795, since 00:18:00), last run took 19m6s; bkit tests run bkit:gate:changed a consumer feature build-group-gate-11 — a consumer checkout (pid 61288, since 00:25:43), last run took 1m12s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 1 min so far) (up to 1200s), 4th in line: in use by bkit tests run bkit:gate:static-unit-integration 1300-manager-s-answer build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 49795, since 00:18:00), last run took 19m6s; bkit tests run bkit:gate:changed a consumer feature build-group-gate-11 — a consumer checkout (pid 61288, since 00:25:43), last run took 1m12s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 2 min so far) (up to 1200s), 4th in line: in use by bkit tests run bkit:gate:static-unit-integration 1300-manager-s-answer build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 49795, since 00:18:00), last run took 19m6s; bkit tests run bkit:gate:changed a consumer feature build-group-gate-11 — a consumer checkout (pid 61288, since 00:25:43), last run took 1m12s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 3 min so far) (up to 1200s), 4th in line: in use by bkit tests run bkit:gate:static-unit-integration 1300-manager-s-answer build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 49795, since 00:18:00), last run took 19m6s; bkit tests run bkit:gate:changed a consumer feature build-group-gate-11 — a consumer checkout (pid 61288, since 00:25:43), last run took 1m12s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 4 min so far) (up to 1200s), 4th in line: in use by bkit tests run bkit:gate:static-unit-integration 1300-manager-s-answer build-run-tests — /Users/christian/Documents/GitHub/bkit/.worktrees/1300-manager-s-answer (pid 49795, since 00:18:00), last run took 19m6s; bkit tests run bkit:gate:changed a consumer feature build-group-gate-11 — a consumer checkout (pid 61288, since 00:25:43), last run took 1m12s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 5 min so far) (up to 1200s), 2nd in line: in use by run — a consumer checkout (pid 87366, since 00:40:11), last run took 1m16s; bkit tests run bkit:gate:changed a consumer feature build-group-gate-11 — a consumer checkout (pid 61288, since 00:25:43), last run took 1m12s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1335-plan-review-ignores build-holistic-gate is waiting for tests (still, 6 min so far) (up to 1200s), 1st in line: in use by run — a consumer checkout (pid 87366, since 00:40:11), last run took 1m16s; bkit tests run bkit:gate:changed 1127-build-agents-read build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1127-build-agents-read (pid 32192, since 00:40:47), last run took 0m2s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 127014ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 361ms
   ✓ interrupted reviewer reports (7)
     ✓ repairs two unfinished siblings individually before recording the review 348ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3777ms
     ✓ requires nonempty unfenced reviewer sections 405ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 423ms
     ✓ requires local evidence for the Build producer named by its clamp log 1074ms
     ✓ finishes validated CI evidence rounds without local clamp records 402ms
     ✓ finishes a CI round only with its own failed job count 591ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 357ms
     ✓ done --group writes group on the row 316ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 395ms
     ✓ reports a failed commit with exit 8 without writing the row 548ms
     ✓ a failed commit leaves no row staged in the index 367ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 548ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 453ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 631ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 322ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 635ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 311ms
     ✓ --ref reads the status file as committed on that ref, not from disk 336ms
     ✓ --ref exits 3 when the ref does not carry the status file 383ms
     ✓ fails when the row does not list the artifact, or carries another attempt 341ms
     ✓ fails on a missing artifact 345ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 505ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 485ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 617ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 433ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 531ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 398ms
       ✓ keeps derived text out of comment bodies and commit descriptions 502ms
     ✓ a true | false header field is true when any agent sets it true 314ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 339ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 464ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 586ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 780ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 604ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 670ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1200ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 634ms
     ✓ --post needs --number; without --post there is no tracker key 546ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 354ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 523ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 386ms
     ✓ --attempt-of checks the row carries the derived counter 311ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 696ms
     ✓ writeStepRow refuses when a recorded path changed 779ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 347ms
     ✓ writeStepRow appends its commit sha to the record 771ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 706ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 310ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 656ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 533ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 817ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 376ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1047ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 760ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 710ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 317ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 991ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 475ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 475ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 543ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 469ms
     ✓ the tests step's finish passes its own group's and taken-over tests 843ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 413ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 399ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 442ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 483ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 564ms
     ✓ the refusal names the recorded baseline to restore 435ms
     ✓ refuses a later code step that changes a BLOCKED change again 567ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 525ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 942ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 498ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 414ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 521ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 478ms
     ✓ the same contradicted finish run again adds no second task or row 575ms
     ✓ exit 11 adds a takeover while the owning task is open 513ms
     ✓ a mixed refusal names both tests and words the problem for each kind 638ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 548ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 459ms
     ✓ preserves the baseline blob in a legacy additive change record 423ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 893ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 836ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1092ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 958ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 507ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 489ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 689ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 739ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 926ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 619ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 898ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 483ms
     ✓ does not count an artifact the run found committed when it started 577ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 606ms
     ✓ commits a bkit.workflows change that only rewords comments 619ms
     ✓ commits a package.json change outside bkit.workflows 603ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 892ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-debug-failure-diagnose report 338ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1225ms
     ✓ the gaps-remediate and holistic steps build the output too 1562ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 458ms
     ✓ an empty bkit:generate script counts as undeclared 534ms
     ✓ a step that is not a code step never runs bkit:generate 470ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1183ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1651ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1317ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 977ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1329ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1414ms
     ✓ --commit=none does not run bkit:generate 314ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 764ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1236ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 885ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 887ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1354ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2165ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 812ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 869ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 633ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 878ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 889ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 810ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 736ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1393ms
     ✓ refuses steps done for build-plan-tests in the build workflow 334ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1021ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1922ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 698ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 430ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 621ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 490ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1256ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 930ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1370ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 959ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 619ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 839ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 520ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 338ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 622ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 429ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 138300ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2619ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 425ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1219ms
     ✓ writes no row when status.jsonl does not exist 433ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 457ms
     ✓ aborts a rebase only when one is in progress 888ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 775ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 679ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 784ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 847ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 640ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 831ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 589ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1300ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 541ms
     ✓ --max-exceeded says a handover is due without any sentinel 436ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 405ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 357ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 442ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 318ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 413ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 348ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 316ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 433ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 364ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 427ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 368ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1832ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1862ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 947ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 967ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 862ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 793ms
     ✓ skips an error file in the log folder that is a directory 836ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 927ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 927ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 812ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 334ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 327ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 743ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 346ms
     ✓ a debug run in SOAK mode always needs a handover 562ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1104ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1244ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6373ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 740ms
       ✓ counts subagents of an earlier chat the run's session rows name 614ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1179ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 626ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1437ms
       ✓ records no context block, and still closes, outside a Claude Code session 676ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 629ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 656ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 704ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 727ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1170ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 763ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 706ms
     ✓ records ending held and publish false on the workflow-done row 787ms
     ✓ defaults the close row to ending done 798ms
     ✓ refuses an unknown ending 305ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 808ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 754ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 772ms
     ✓ always writes the telemetry, whatever the runtime 682ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 573ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 667ms
     ✓ an unwritable stats path is logged and never fails the close 667ms
     ✓ appends the completeness row before the workflow-done row 836ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 875ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 806ms
     ✓ writes one completeness row per close 1397ms
     ✓ leaves out the previous run's rows that share a second with this run's start 1023ms
     ✓ still closes when the completeness check throws 1000ms
     ✓ still closes when the completeness row write throws 985ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1002ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1318ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 780ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 806ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1572ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 731ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1666ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 939ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 902ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 944ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 827ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 781ms
     ✓ --record-step writes the close step's row before workflow-done 642ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 705ms
     ✓ --number without --outbox is a usage error 530ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3066ms
     ✓ preserves unlanded file deletions and ledger additions on close 4267ms
     ✓ preserves dirty work and uncertain branch evidence during close 5454ms
     ✓ preserves a local feature ref changed after its cleanup proof 5072ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2539ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1775ms
     ✓ a close that landed releases the lock 2487ms
     ✓ removes the worktree before it releases the lock 2417ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3457ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15382ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4826ms
       ✓ closePr refuses when the PR base is unknown 2802ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2599ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 201373ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1788ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3557ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1775ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3674ms
     ✓ continues only the explicitly recorded target through the public merge command 2365ms
     ✓ fetches the unseen feature head before classifying the base 1871ms
     ✓ fast forwards the feature before either base path is chosen 4096ms
     ✓ merges divergent feature tips without rebasing either side 2393ms
     ✓ continues the feature merge before starting a dev merge 3971ms
     ✓ publishes local code with a CI running head before bookkeeping 4140ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5280ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3658ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2746ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1655ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2740ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1515ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1850ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2975ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1857ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2071ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1239ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1249ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 684ms
     ✓ Path B once dev moved; --head checks a given commit 1021ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 999ms
     ✓ --merge-docs merges dev when docs/ is behind 1354ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1262ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1968ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2054ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1618ms
     ✓ --merge-docs skips an empty bkit:generate script 1313ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1142ms
     ✓ --merge-docs never merges on dev itself 1001ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1387ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1455ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1292ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1384ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 763ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1680ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1311ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2143ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1680ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1467ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1655ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1304ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2054ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1318ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 646ms
     ✓ exits 10 when the fetch fails 842ms
     ✓ refuses --merge-docs with --head, and an unknown --head 617ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1592ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1331ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1205ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1198ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1274ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1230ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 611ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 584ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3482ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1067ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1010ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1499ms
     ✓ a failed install stops ship (16) 1271ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1353ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1343ms
     ✓ exits 10 when the fetch fails 957ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 611ms
     ✓ preserves unlanded file type changes in the shared landed comparison 606ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1268ms
     ✓ names only the file whose branch version never reached dev 1196ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1286ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1447ms
     ✓ a path under a directory named : that dev never touched is not reported landed 546ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 357ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 562ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2739ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2605ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2577ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3028ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5989ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6535ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1306ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1695ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1715ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2629ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2675ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1819ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7942ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2664ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2841ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2337ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1753ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1063ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3420ms
     ✓ land removes the worktree when only the copied .env is untracked 3252ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 3218ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3336ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4171ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2869ms
     ✓ landPr refuses a main-based PR without retrying 674ms
     ✓ landPr refuses when the PR base is unknown 713ms
     ✓ PR not open (closed): stops (17) at once, no retry 1034ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 92586ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1082ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 886ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4074ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1818ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 356ms
     ✓ expires a persisted helper when the Darwin boot session changes 377ms
     ✓ expires conservatively for unreadable Darwin identity null 339ms
     ✓ expires conservatively for unreadable Darwin identity "" 396ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 319ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1432ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 417ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 318ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 331ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 488ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 327ms
     ✓ PASS is 0 failures with or without reports 418ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 432ms
     ✓ a log under the outbox is named main-checkout relative in the record 458ms
     ✓ a log small enough is copied whole: not clamped, raw null 443ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 360ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1074ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 330ms
     ✓ numbers runs within the workflow's active run and per step 925ms
     ✓ tests run --file records the tested snapshot on its test-run row 385ms
     ✓ a FAIL test-run row records each failing case as file and name 504ms
     ✓ a PASS test-run row records no failed tests 889ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 389ms
     ✓ preserves the formal result when local evidence capture is unavailable 1274ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 584ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1255ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 463ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 316ms
     ✓ the nothing-to-run row records the tested snapshot 412ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 367ms
     ✓ an empty selection whose raw log cannot be written records no PASS 356ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1139ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 980ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1520ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1226ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 740ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 602ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 691ms
     ✓ a deleted file that no file mentions passes and the log says so 403ms
     ✓ a failed importer search runs the whole check 583ms
     ✓ --changed-since=feature-base starts at the feature's start commit 732ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 479ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 957ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 420ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 414ms
     ✓ a failing required push gate leaves the failed marker 372ms
     ✓ uncommitted code blocks the receipt until it is committed 716ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 486ms
     ✓ only the required push gate records a receipt 544ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 677ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 468ms
     ✓ a planned test that passes is a vacuous gap, exit 1 332ms
     ✓ a planned test absent from a loaded report is a missing gap 354ms
     ✓ a file that fails to load is a red of kind red-not-loaded 578ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 321ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 311ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 448ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 636ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1046ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 430ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 698ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 543ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1012ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 412ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 462ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 625ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 482ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 633ms
       ✓ a resumed tests red skips a taken-over entry 461ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 867ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1235ms
     ✓ green: a passed-accepted test is already landed, not a gap 538ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 518ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 517ms
     ✓ green: --group audits only that group's tasks 487ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 661ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1321ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1096ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 850ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 835ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 535ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 882ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 578ms
     ✓ green: lists each gap kind, with the runner output 553ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1068ms
       ✓ green keeps an excepted existing test that fails as not-green 457ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 442ms
       ✓ green clears an exception-only task from a human commit 316ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 573ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 481ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 429ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 387ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1596ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 512ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 410ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 445ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 500ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 356ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 324ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 474ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 311ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 343ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 385ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 312ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2118ms
     ✓ --flush with nothing to record commits and pushes nothing 1081ms
     ✓ --flush carries the named worktree's logs into the dev commit 2169ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2134ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2688ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2442ms
     ✓ closePr titles the PR by the record it carries 2627ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15620ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3865ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4370ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2573ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2698ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3019ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2988ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2869ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3789ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13926ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2799ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2920ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2000ms
     ✓ --push commits in the named worktree, not the checkout it runs from 829ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4635ms
   ✓ bkit workflows links (2)
     ✓ names the branch, not the remote-tracking ref, in each URL 309ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 753ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 358ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 397ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 446ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1605ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 515ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2669ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2160ms
       ✓ a run closed by workflow-failed keeps no parked copy 2208ms
       ✓ a run closed by workflow-done keeps no parked copy 2056ms
       ✓ a FAILED run gets no row 2200ms
       ✓ a DONE run gets no row 2542ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2341ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 335ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1741ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 829ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1446ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 651ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1819ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 560ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 441ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 739ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 499ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 597ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 750ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 304ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 423ms
     ✓ refuses a code conflict and aborts the rebase on the spot 422ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 528ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 515ms
     ✓ produces byte-identical output to merge=union 1175ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 921ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 929ms
     ✓ refuses a lockfile whose regenerate command fails 646ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1242ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1034ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 632ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 731ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 953ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1208ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 722ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 548ms
       ✓ runs (0) with the landed path count once dev moved 825ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 455ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 687ms
         ✓ compares with origin/dev when local dev is behind it 892ms
         ✓ names the ref it skipped on when local dev and origin/dev match 490ms
         ✓ errors (2) when --against is given as well 589ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1086ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1647ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2453ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 661ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 618ms
     ✓ --mode=abort pushes when the branch has no open PR 1092ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 600ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 543ms
     ✓ --open-pr carries the MCP answer and skips gh 808ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1075ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1359ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2290ms
     ✓ skip-ci HEAD on the replay is refused 810ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2052ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 816ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1303ms
     ✓ a fetch that fails exits 10 598ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 762ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 757ms
     ✓ scan-diff attributes deletion to its old test ins… 723ms
     ✓ scan-diff consumes each moved assertion once and … 809ms
     ✓ scan-diff does not match identical assertions fro… 726ms
     ✓ scan-diff does not match the same leaf test name … 800ms
     ✓ scan-diff does not match a same-named test with d… 718ms
     ✓ scan-diff does not match a same-named test with c… 693ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 736ms
     ✓ --paths with no match exits 1 661ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 534ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1017ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 996ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 899ms
     ✓ scan-diff ignores a removed comment in a test file 948ms
     ✓ scan-diff ignores an assertion moved within the file 746ms
     ✓ scan-diff still reports a removed assertion 847ms
     ✓ scan-diff reports an assertion re-added only outside the test file 740ms
     ✓ scan-diff finds an added pytest mark skip 884ms
     ✓ scan-diff finds an added unittest skip 720ms
     ✓ scan-diff finds an added bare skip call 719ms
     ✓ scan-diff ignores a quoted skip in a documentation file 677ms
     ✓ scan-diff ignores a marker literal in a non-test source file 716ms
     ✓ scan-diff ignores an assertion whose expectation changed 700ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 740ms
     ✓ scan-diff reports a deleted test file 708ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 555ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 713ms
     ✓ reports undeclared and runs nothing with an empty script 717ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 950ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1077ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 789ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1534ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1992ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1363ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1616ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1808ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 934ms
     ✓ runs the full gate for replayed debug code 1148ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1565ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1365ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1355ms
     ✓ a push that fails without a server answer is returned once, never retried 965ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1678ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1125ms
     ✓ lands from a clone whose fetch refspec omits dev 1754ms
     ✓ build throwing stops the landing and removes the throwaway checkout 374ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1031ms
     ✓ saves the failed job count without the capstone job 301ms
     ✓ a CI selection keeps the failed job names, capstone left out 633ms
     ✓ counts the capstone job when it is the only failed job 489ms
     ✓ saves no failed job count when no job failed 334ms
     ✓ filters branch and PR discovery by configured workflow and exact head 776ms
     ✓ freezes explicit workflow run attempt and all failed job pages 307ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1662ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2107ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1588ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1261ms
     ✓ checks the named repository base and fails closed on missing evidence 594ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 396ms
     ✓ rejects MCP green runs from another workflow at the same head 638ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 630ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 411ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1117ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 468ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 765ms
     ✓ a failed re-trigger push names the cause in the log 482ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1105ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1835ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 917ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 603ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 774ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 647ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 441ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1017ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1376ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1503ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 591ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 596ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 385ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 363ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 424ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 366ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 367ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 413ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 406ms
     ✓ debug: a failure test run is a failed run 397ms
     ✓ debug: a timed_out test run is a failed run 375ms
     ✓ debug: a startup_failure test run is a failed run 371ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 388ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 333ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 624ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 459ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 763ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 588ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 502ms
     ✓ --file and --step go together 355ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2893ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 814ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 622ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 670ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 644ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 596ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 685ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 645ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 461ms
     ✓ invalidates missing corrupt and unsupported progress cache 1045ms
     ✓ contains cache read and write failures as standalone degradation 442ms
     ✓ uses legacy receipts and contains receipt failures 430ms
     ✓ records an engine-action row and skips the same key + body on a re-run 375ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 48195ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 3130ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2784ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 314ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 349ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 332ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2577ms
     ✓ does not fall back through a malformed later success receipt 1330ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 865ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 986ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1110ms
     ✓ a gate that has not finished leaves no failed receipt 809ms
     ✓ the restore step leaves another worktree's .failed file alone 799ms
     ✓ a pending attempt whose process is gone is not treated as running 3035ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3810ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1045ms
     ✓ does not record a committed tree 842ms
     ✓ records no proof for a failed gate or lighter gate 1280ms
     ✓ requires integration proof when integration is declared 1875ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2341ms
> [bkit] TRUNCATED HERE — 114 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 509ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 505ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 353ms
       ✓ real appended decision revisions reach only their run summary after resume 1511ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower carries an owner raise on one side through a merge with a lowered other side
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ lower's refusal names the owner-only raise and holds no ready-to-paste raise line 563ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1823ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 1770ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 1746ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 1713ms
     ✓ update leaves out an unstaged edit and names it as not counted 1377ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 941ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 1668ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 3477ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 1140ms
     ✓ the not-valid-JSON line names the --record path the script read 533ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
> [bkit] TRUNCATED HERE — 79 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 698ms
     ✓ fails with a fetch error when there is no origin to rebase onto 767ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 748ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 351ms
     ✓ tells a caller inside the removed worktree where to cd 363ms
     ✓ fails with its own exit code when git cannot remove a marked path 303ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1184ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2244ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 428ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 320ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 592ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 895ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1393ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 502ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2064ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 699ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 6595ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3723ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1358ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1837ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1359ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2976ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1634ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1665ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 111670ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 545ms
     ✓ names each net-new and worsened finding in the log and the JSON 484ms
     ✓ fails on a net score rise with no net count change 516ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 527ms
     ✓ treats a net score at or below 0.001 as float noise 386ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 476ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 504ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 511ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 457ms
     ✓ exits 4 on a dropped net field instead of silently passing 515ms
     ✓ exits 4 on no summary instead of silently passing 496ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 27316ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 4002ms
     ✓ a genuinely new finding fails the gate 3472ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 3334ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 3517ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ copies write-good from the main worktree into a linked one, without vale sync 345ms
     ✓ falls back to vale sync when the main worktree has none 402ms
     ✓ fails when vale sync cannot restore the required styles 368ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 599ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 390ms
     ✓ is a usage error when the commit cannot be read 308ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 487ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 421ms
     ✓ exits 1 naming the files outside, whatever the commit message says 462ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 872ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 539ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 464ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 348ms
     ✓ counts commits behind origin/dev and the divergence age 526ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 744ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ from a worktree, still names the main checkout and its outbox 385ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit repo info — whether this repo's bkit is behind the newest release (4)
     ✓ prints the upgrade advisory when the pin is older than the newest release 343ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 300ms
     ✓ an unpinned repo reports nulls and asks no registry 300ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 615ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 397ms
     ✓ follows summary cursors even when the first page is shorter than the limit 443ms
     ✓ reports excluded intervals as unread even when pagination finishes 344ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 443ms
     ✓ reports an unread remainder at the page cap 371ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 313ms
     ✓ rejects missing summaries instead of treating them as empty results 308ms
     ✓ reports a failed first page as unavailable 376ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 411ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 308ms
     ✓ follows summary cursors even when the first page is shorter than the limit 613ms
     ✓ reports excluded intervals as unread even when pagination finishes 976ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 928ms
     ✓ reports an unread remainder at the page cap 812ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 734ms
     ✓ rejects missing summaries instead of treating them as empty results 475ms
     ✓ reports a failed first page as unavailable 436ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 12255ms
   ✓ bkit status route (19)
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1299ms
     ✓ counts files committed since --base 669ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1021ms
     ✓ runs nothing and exits 0 when no file changed 607ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 655ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 818ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 3351ms
     ✓ a refused dev push is logged, never fails the close 2696ms
     ✓ an unreachable remote is logged, never fails the close 1004ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 26651ms
   ✓ workflow shell fences (4)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 742ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1689ms
     ✓ runGit keeps output past Node's 1MB default 443ms
     ✓ runGit names ENOBUFS when output passes the limit 3487ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ rejects stale cross-worktree invocation and conflicting overrides 439ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1082ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (114 tests) 6322ms
   ✓ bkit counters route --point (9)
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 710ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 527ms
     ✓ retries a failed create once, and exits 5 when it fails twice 627ms
     ✓ exits 5 when the open-PR probe errors 351ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 370ms
     ✓ prs open still opens against any other base 359ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ returns the open PR for the current branch, filtering by --base when given 367ms
     ✓ exits 1 with found=false when there is none 435ms
     ✓ exits 4 when gh errors and 80 when it needs auth 595ms
     ✓ refuses a bad --state or --number 359ms
   ✓ bkit prs scan-body (10)
     ✓ flags [skip ci] in the landed commit body (exit 1) 307ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 301ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 381ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 444ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 353ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 610ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 327ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 345ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 383ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 18121ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 542ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1711ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 432ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (418 tests) 1635ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 446ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 882ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 362ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 340ms
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 402ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 698ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1174ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 547ms
     ✓ challenge gate without --base sizes only the branch's own lines 613ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 628ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2429ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 508ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4922ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 1918ms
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
> [bkit] TRUNCATED HERE — 494 lines omitted. Dropped content was NOT read.
     ✓ reclaims only a proven dead matching process identity 679ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 403ms
   ✓ bkit locks release (7)
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 449ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2252ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 366ms
     ✓ keeps non-semver tag citations when run from a linked worktree 312ms
 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 909ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 4375ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 816ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 555ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 952ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1445ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 308ms
     ✓ limits execSync and execFileSync the same way 609ms
     ✓ stops a child that ignores SIGTERM at the remaining time 305ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 1892ms
   ✓ guardRepoConfig (6)
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 375ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 2055ms
   ✓ bkit setup protect-main — apply (5)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 2085ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-N96y5M/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 322ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 245ms
stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-DWbdt8/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-DWbdt8/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-8zewfU/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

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
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-mtN6A2/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1777ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 369ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 439ms
stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-Azbgf4/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-Azbgf4/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-Azbgf4/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-nm7zRQ/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-7D8N1z/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (161 tests) 722ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (27 tests) 180ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 1436ms
   ✓ plan review summary and unreviewed listing (12)
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 394ms
     ✓ bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths 306ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1145ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (31 tests) 1375ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1253ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 200ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 226ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1327ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 330ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 596ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 399ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 121ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 948ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 354ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 571ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 608ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 108ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1014ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 488ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 87ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1046ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 318ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 401ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 845ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (49 tests) 158ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 89ms
(node:66741) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:66741) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 113ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (28 tests) 102ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 534ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-obcjYN/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 193ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-5VNeEI/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zziQmd/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-KRKRdw/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-dLcTRy/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (315 tests) 377ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3IFw82/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 720ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 433ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 313ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 162ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 150ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 78ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-ksL8FV/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 111ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 149ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 542ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 415ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 76ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 332ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 88ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 280ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 280ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 261ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 153ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 129ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 215ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 36ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 56ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 257ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 170ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (78 tests) 199ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 212ms
stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when model lookup missing for name
[bkit-install] Missing model lookup for unknown-agent

stderr | .bkit/core/engine/render/hosts.test.ts > T3 — subagent frontmatter rewrite > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when model lookup missing for name
[bkit-install] Missing opencode model lookup for unknown-agent

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > picks up consumer allowed-domains from .agents/context.md
[test] core: .bkit/allowlist.json

stderr | .bkit/core/engine/render/hosts.test.ts > applyOpencodeAgent > exits non-zero when frontmatter is missing the `name` field
[bkit-install] Subagent frontmatter missing 'name' field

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

 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 76ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > dry-run keeps the retired copy but reports the removal
[test] [dry-run] core: .bkit/allowlist.json
[test] [dry-run] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > leaves a .cursor/allowlist.json bkit never recorded alone
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 49ms
stderr | .bkit/core/engine/render/hosts.test.ts > applyAntigravityPrompt > exits non-zero when the Google model lookup is missing
[bkit-install] Missing antigravity model lookup for nope

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 195ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 94ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 43ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 166ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 68ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 40ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (34 tests) 159ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 78ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 98ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 154ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 38ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 104ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 163ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 74ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 109ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 11ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 114ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 91ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 79ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 92ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 84ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798296688895.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798296688898.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798296688899.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798296688907.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 26ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 83ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 56ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 116ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 41ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 30ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 25ms
(node:82365) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:82365) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:82365) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:82365) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 48ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 71ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 21ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (63 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 25ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 14ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 26ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 27ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 24ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 41ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 19ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 19ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 6ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  206 passed (206)
      Tests  10583 passed | 3 skipped (10586)
   Start at  00:41:53
   Duration  579.15s (tests 97%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798295722214-35819-f56b47e03d3b-3rXag8/reports/vitest-91296.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798295722214-35819-f56b47e03d3b-3rXag8/reports/node-90986.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (233.86025ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (751.231334ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (317.4045ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (494.39075ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (454.90725ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (384.74375ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (687.890167ms)
    ✔ direct cancellation waits for SIGTERM cleanup (253.529ms)
    ✔ shell cancellation waits for SIGTERM cleanup (348.924042ms)
    ✔ direct cancellation waits for SIGINT cleanup (208.038459ms)
    ✔ shell cancellation waits for SIGINT cleanup (352.532666ms)
    ✔ direct cancellation waits for SIGHUP cleanup (224.562167ms)
    ✔ shell cancellation waits for SIGHUP cleanup (308.494167ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (424.995667ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1266.446042ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1278.676416ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1247.467083ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (244.111167ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (948.603333ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (131.978125ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (238.952333ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (141.689333ms)
  ✔ live-process (9643.52025ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4205.252791ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10118.682792ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (518.055833ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1565.984958ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3744.997959ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (774.25525ms)
    ✔ preserves arguments, output and nonzero exit status (176.523667ms)
    ✔ runs an entire shell chain and retains its failure (95.449792ms)
    ✔ reports a missing command as 127 (94.962583ms)
    ✔ requires a command (91.499417ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1314.793ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (304.255209ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (156.588208ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1472.55325ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1382.418917ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (71.523583ms)
    ✔ --hold-s and --grace-s need whole numbers (348.895375ms)
    ✔ holds a real macOS assertion only while the command runs (336.989333ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3211.5665ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4689.242375ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (4200.533417ms)
  ✔ worker-pool (20689.200333ms)
  ✔ ships a command-scoped sleep prevention wrapper (107.711167ms)
✔ bkit-test-awake (20692.697625ms)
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
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2724.310375ms)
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
✔ scripts/ci/bkit-check-capstone.test.mjs (901.544625ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (303.523125ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (450.714542ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (431.159917ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (384.128792ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (692.077625ms)
    ✔ direct cancellation waits for SIGTERM cleanup (224.793917ms)
    ✔ shell cancellation waits for SIGTERM cleanup (343.651208ms)
    ✔ direct cancellation waits for SIGINT cleanup (206.092459ms)
    ✔ shell cancellation waits for SIGINT cleanup (331.003ms)
    ✔ direct cancellation waits for SIGHUP cleanup (219.650291ms)
    ✔ shell cancellation waits for SIGHUP cleanup (345.397792ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (439.599292ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1286.652708ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1255.684083ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1222.912458ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (197.846625ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (858.906834ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (163.407375ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (267.937917ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (125.467542ms)
  ✔ live-process (9449.149375ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4083.501834ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10094.790458ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (549.537708ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1201.983208ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3777.655041ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (740.19975ms)
    ✔ preserves arguments, output and nonzero exit status (144.266ms)
    ✔ runs an entire shell chain and retains its failure (101.792916ms)
    ✔ reports a missing command as 127 (103.820917ms)
    ✔ requires a command (81.77025ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1319.391083ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (322.323042ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (150.797916ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1543.631291ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1334.130416ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (131.202916ms)
    ✔ --hold-s and --grace-s need whole numbers (270.38ms)
    ✔ holds a real macOS assertion only while the command runs (236.756917ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3217.944292ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4839.653791ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (4241.537666ms)
  ✔ worker-pool (20549.099208ms)
  ✔ ships a command-scoped sleep prevention wrapper (81.259125ms)
✔ bkit-test-awake (20553.608292ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (2.218875ms)
✔ gives the bats limit in whole seconds, 30 under CI (0.392375ms)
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
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (2657.474125ms)
✔ format skips a changed symlink instead of failing on it (1932.710917ms)
✔ format still fails a changed regular file prettier would rewrite (1635.961917ms)
✔ passes the limit args to the node --test stage (2560.334875ms)
✔ a changed workflow or prompt file runs the text ceiling test (115320.065708ms)
✔ a changed or deleted rules master runs the text ceiling test (257.836125ms)
✔ a deleted tracked prompt file runs the text ceiling test (146.241792ms)
✔ a missing ceiling test file fails the named stage when a text path changed (142.006875ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (197.254708ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (115.234708ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (91.230042ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (3818.193625ms)
✔ prose stage passes on a clean changed covered .md file (3425.353375ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1268.472208ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1474.429333ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (8353.820125ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (5031.360334ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (4922.70925ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (13.411667ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1618.136958ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (192.960625ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (841.039291ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (421.797666ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (416.132125ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (351.168208ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (547.775ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (642.962167ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (460.2235ms)
ℹ tests 118
ℹ suites 6
ℹ pass 118
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 151548.05275

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798295722214-35819-f56b47e03d3b-3rXag8/reports/bats-gML893 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 526 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 287 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 323 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 319 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 290 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 280 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 262 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 389 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 426 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 474 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 496 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 497 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 558 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 511 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1334 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 1485 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 557 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 492 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 418 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 633 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 506 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 561 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 403 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 777 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 41 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 43 ms
ok 27 stub: the response selector is cleared before running its body # in 56 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 96 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 102 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 51 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 55 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 82 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 43 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 102 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 175 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 926 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 706 ms
ok 38 refresh drops a file deleted in the index from the build # in 646 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 860 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 380 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 286 ms
ok 42 an absent doc is built from the starter # in 314 ms
ok 43 a doc with one marker stops the run and is not written # in 196 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 231 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 254 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 251 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts .bkit/core/engine/checks/after/host-permissions.test.ts .bkit/core/engine/checks/before/files.ts .bkit/core/engine/checks/before/index.test.ts .bkit/core/engine/checks/before/index.ts .bkit/core/engine/commands/ci/push-gate.test.ts .bkit/core/engine/commands/ci/push-gate.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/guard.integration.test.ts .bkit/core/engine/commands/workflow/locks.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts .bkit/core/engine/commands/workflow/status.test.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/wo … [bkit] line shortened, 370 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/docs.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/hooks/bkit-guardrails.cjs .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills.md .agents/skills/manage/SKILL.md .agents/skills/node/SKILL.md .agents/skills/node/rules/assets/graceful-server.test.ts .agents/skills/node/rules/assets/graceful-server.ts .agents/skills/node/rules/async-patterns.md .agents/skills/node/rules/caching.md .agents/skills/node/rules/environment.md .agents/skills/node/rules/error-handling.md .agents/skills/node/rules/flaky-tests.md .agents/skills/node/rules/graceful-shutdown.md .agents/skills/node/rules/logging.md .agents/skills/node/rules/modules.md .agents/skills/node/rules/node-modules-exploration.md .agents/skills/node/rules/performance.md .agents/skills/node/rules/profiling.md .agents/skills/node/rules/streams.md .agents/skills/node/rules/stuck-processes-and-tests.md .agents/skills/node/rules/testing.md .agents/skills/node/rules/typescript.md .agents/skills/node/tile.json .bkit/core/.agents/rules.md .bkit/core/.bkit/install.md .bkit/core/.bkit/prompts.md .bkit/core/.bkit/providers.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts .b … [bkit] line shortened, 4374 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=CHANGELOG.md --glob=DETAILS.md --glob=docs/architecture.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/migrations.md --glob=docs/observability.md --glob=docs/security.md --glob=docs/testing.md

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 24 files.
passed: true
skipped: null
files: 24

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1335-plan-review-ignores
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2094 of 4998 lines (181 KB of 429 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
