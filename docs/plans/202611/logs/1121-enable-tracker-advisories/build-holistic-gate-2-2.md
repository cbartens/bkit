
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-dec … [bkit] line shortened, 39018 bytes dropped

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1121-enable-tracker-advisories build-holistic-gate is waiting for tests (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 787-show-authoring-rules build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/787-show-authoring-rules (pid 47340, since 21:10:05), last run took 25m56s; run — /Users/christian/Documents/GitHub/bkit (pid 66811, since 21:24:13), last run took 1m18s

[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1121-enable-tracker-advisories

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 66218ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1302ms
   ✓ preserves the requested event for selected-workflow verification 573ms
   ✓ requires selected other-workflow success at the exact pushed head 1818ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1030ms
     ✓ a CI selection keeps the failed job names, capstone left out 473ms
     ✓ filters branch and PR discovery by configured workflow and exact head 541ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1343ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1212ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1226ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1266ms
     ✓ checks the named repository base and fails closed on missing evidence 509ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 350ms
     ✓ rejects MCP capstone jobs belonging to another run 456ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 506ms
     ✓ --fetch refreshes origin/<branch> before gating 506ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 559ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1111ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 438ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 630ms
     ✓ a failed re-trigger push names the cause in the log 530ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1054ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1714ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 843ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 487ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 827ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 634ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 820ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 916ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 389ms
     ✓ CLI: verdict JSON, body scan, exit codes 584ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 481ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1423ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 1098ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1017ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1108ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 657ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 411ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 490ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 414ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1337ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 443ms
       ✓ without --repo no call gains a --repo flag 475ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1825ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 301ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 319ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 323ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 332ms
     ✓ debug: a failure test run is a failed run 333ms
     ✓ debug: a timed_out test run is a failed run 309ms
     ✓ debug: a startup_failure test run is a failed run 467ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 338ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 607ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 355ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 703ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 471ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 478ms
     ✓ --file and --step go together 320ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2242ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 593ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 460ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 504ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 575ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 580ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 582ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 577ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 727ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 601ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 166376ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 492ms
   ✓ the corpus matches the instructions store (9)
     ✓ has no findings 16446ms
     ✓ every prompt and workflow has the three header blocks 480ms
     ✓ sync has nothing left to rewrite 10951ms
     ✓ every clause reaches the cut-off of one surface it applies to 1723ms
   ✓ the plan-runbook-tasks clause (1)
     ✓ plan-runbook-tasks requires packing groups within caps 18024ms
   ✓ the plan-out-of-scope clause (1)
     ✓ plan-out-of-scope names the issue's Out of Scope section as a word-for-word source 17121ms
   ✓ the plan-supersession-inventory clause (1)
     ✓ plan-supersession-inventory covers superseded whole test files via DELETE and in-file cases via UPDATE 17525ms
   ✓ ledgers query readers (4)
     ✓ ledger update utilities check and repair row summaries across all four ledgers 17932ms
     ✓ ledger-query-each states why cross-ledger impact queries whole rows 17709ms
     ✓ prompt and workflow ledger reads use brief with key or state why whole rows are needed 22194ms
   ✓ retired strategy clauses stay recorded and synced carriers match instructions.md 25109ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (307 tests) 121127ms
   ✓ reviewer repair paths (11)
     ✓ requires content in an unfinished list section before recording the review 309ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 302ms
     ✓ accepts section suffixes and ignores commented completion sections 352ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 340ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3235ms
     ✓ requires nonempty unfenced reviewer sections 471ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 430ms
     ✓ requires local evidence for the Build producer named by its clamp log 1160ms
     ✓ finishes validated CI evidence rounds without local clamp records 398ms
     ✓ finishes a CI round only with its own failed job count 629ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 422ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 491ms
     ✓ carries extra fields, parsed as JSON when they are JSON 329ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 460ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 433ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 362ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 315ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 408ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 316ms
     ✓ --ref reads the status file as committed on that ref, not from disk 369ms
     ✓ --ref exits 3 when the ref does not carry the status file 409ms
     ✓ fails on a placeholder left in the artifact 365ms
     ✓ fails when the row's verdict differs from the artifact's 428ms
     ✓ fails when the row does not list the artifact, or carries another attempt 380ms
     ✓ fails on a missing artifact 403ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 430ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 427ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 526ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 718ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 460ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 507ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 337ms
       ✓ keeps derived text out of comment bodies and commit descriptions 477ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 394ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 469ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 521ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 674ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 617ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 657ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1092ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 632ms
     ✓ --post needs --number; without --post there is no tracker key 408ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 567ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 396ms
     ✓ --attempt-of checks the row carries the derived counter 302ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 742ms
     ✓ writeStepRow refuses when a recorded path changed 948ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 441ms
     ✓ writeStepRow appends its commit sha to the record 740ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 779ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 465ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 835ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 751ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1023ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 415ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1183ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 850ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 674ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 395ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 993ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 458ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 444ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 469ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 450ms
     ✓ the tests step's finish passes its own group's and taken-over tests 758ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 432ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 351ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 350ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 399ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 423ms
     ✓ the refusal names the recorded baseline to restore 353ms
     ✓ refuses a later code step that changes a BLOCKED change again 515ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 470ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 814ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 421ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 666ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 459ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 421ms
     ✓ the same contradicted finish run again adds no second task or row 515ms
     ✓ exit 11 adds a takeover while the owning task is open 462ms
     ✓ a mixed refusal names both tests and words the problem for each kind 569ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 545ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 381ms
     ✓ preserves the baseline blob in a legacy additive change record 425ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 785ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 740ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 788ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 844ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 419ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 378ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 551ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 678ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 819ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 579ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 804ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 416ms
     ✓ does not count an artifact the run found committed when it started 504ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 574ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 953ms
   ✓ bkit steps finish (28)
     ✓ counts only the Fixable gap lines under a verify gap-count line 351ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 403ms
     ✓ counts plus items under ## CRITICAL 326ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1401ms
     ✓ the gaps-remediate and holistic steps build the output too 2445ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 656ms
     ✓ an empty bkit:generate script counts as undeclared 662ms
     ✓ a step that is not a code step never runs bkit:generate 661ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1294ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1171ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1100ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 731ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1119ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 882ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 714ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1072ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 824ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 782ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1242ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2001ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 867ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 867ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 748ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1030ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 868ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 848ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 794ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1046ms
     ✓ refuses steps done for build-plan-tests in the build workflow 316ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 763ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1362ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 509ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 333ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 490ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 419ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1190ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1025ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1214ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 833ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 661ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 929ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 566ms
   ✓ steps finish build-challenge shared findings (3)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 343ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 570ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (293 tests) 101518ms
   ✓ closed workflow runs do not supply a slop base to the full gate 888ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 661ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4270ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1391ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 322ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1040ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 509ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 387ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 398ms
     ✓ a log under the outbox is named main-checkout relative in the record 499ms
     ✓ a log small enough is copied whole: not clamped, raw null 375ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 302ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1434ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 361ms
     ✓ numbers runs within the workflow's active run and per step 1040ms
     ✓ tests run --file records the tested snapshot on its test-run row 453ms
     ✓ a FAIL test-run row records each failing case as file and name 429ms
     ✓ a PASS test-run row records no failed tests 1250ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 390ms
     ✓ preserves the formal result when local evidence capture is unavailable 1538ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 616ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1599ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1094ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 1068ms
     ✓ the nothing-to-run row records the tested snapshot 753ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 1333ms
     ✓ an empty selection whose raw log cannot be written records no PASS 1296ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2705ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1394ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1753ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1399ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 850ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 757ms
     ✓ changed-since refuses a sha that names no commit 316ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 778ms
     ✓ a deleted file that no file mentions passes and the log says so 498ms
     ✓ a failed importer search runs the whole check 744ms
     ✓ --changed-since=feature-base starts at the feature's start commit 883ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 690ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1371ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 486ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 458ms
     ✓ a failing required push gate leaves the failed marker 588ms
     ✓ uncommitted code blocks the receipt until it is committed 863ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 467ms
     ✓ only the required push gate records a receipt 726ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 692ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ locks the whole file for a test named only through a `${}` string next to an unrelated each-test 325ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 398ms
   ✓ bkit tests red / green (55)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 752ms
     ✓ a planned test that passes is a vacuous gap, exit 1 405ms
     ✓ a planned test absent from a loaded report is a missing gap 385ms
     ✓ a file that fails to load is a red of kind red-not-loaded 587ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 597ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 302ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 680ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 430ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 361ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1111ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 560ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 848ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1179ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1330ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1037ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 680ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1377ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 452ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 865ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 363ms
       ✓ a resumed tests red skips a taken-over entry 933ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 627ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1084ms
     ✓ green: a passed-accepted test is already landed, not a gap 459ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 443ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 460ms
     ✓ green: --group audits only that group's tasks 436ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 525ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 872ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 890ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 866ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 907ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 560ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 861ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 590ms
     ✓ green: lists each gap kind, with the runner output 552ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1169ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 570ms
       ✓ green clears an exception-only task from a human commit 349ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 631ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 491ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 367ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 385ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1487ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 396ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 495ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 499ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 554ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 634ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1569ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 537ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 521ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 615ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 417ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 390ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 303ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 523ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 128319ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ adopts the main checkout even when called from a linked worktree 343ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1722ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 538ms
     ✓ the adopted linked worktree holds the log directory 480ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 619ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2057ms
     ✓ says so when the adopted worktree has no hooks directory 980ms
     ✓ does not report a ~ hooks directory that exists 726ms
     ✓ names no package install for a missing hooks directory outside the checkout 744ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 696ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 887ms
     ✓ may debug in place on dev 424ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 905ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1072ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 949ms
     ✓ a new run of the same FID rewrites startSha 1422ms
     ✓ a resume of the same FID reuses the record 1377ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1658ms
       ✓ drops a commit id that is not on the branch 1836ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1555ms
       ✓ writes an empty commit list when the run has no run-commits row 2544ms
       ✓ ignores a row from before the open run started 1666ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2188ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1989ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1928ms
       ✓ ignores the row on origin/dev when the run there is closed 2214ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1903ms
         ✓ wins over the row on origin/dev, which is then not needed 2820ms
         ✓ wins over the row in the checkout's own log while the run is open 2163ms
         ✓ still drops a commit id that is not on the branch 2249ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2166ms
         ✓ is ignored when it was parked for another workflow 5165ms
         ✓ is removed once the record is rebuilt 4526ms
         ✓ is removed when the live record already stands for the open run 2141ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1309ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1114ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1375ms
     ✓ a stale record without a lock is replaced 1243ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1055ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3647ms
     ✓ names inherited commits and ship recovery in the refusal 932ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1071ms
     ✓ ship names a missing feat branch 316ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 949ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 329ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 343ms
     ✓ fails with a fetch error when there is no origin to rebase onto 471ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 582ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 623ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 508ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 334ms
     ✓ never commits an entry only the main checkout's copy list names 337ms
   ✓ paths (2)
     ✓ resolves the same marker from inside the worktree 344ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 492ms
     ✓ tells a caller inside the removed worktree where to cd 365ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1361ms
       ✓ preserves staged-only mode during landed cleanup 2265ms
       ✓ preserves staged-only type during landed cleanup 1518ms
       ✓ preserves staged-only deletion during landed cleanup 1396ms
       ✓ removes landed staged content when both index and working contents are on dev 1413ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1536ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 2958ms
         ✓ still refuses appended friction rows as uncommitted 2024ms
         ✓ still refuses friction rows alone as uncommitted 1750ms
         ✓ still refuses another dirty path as uncommitted 1574ms
         ✓ still refuses an edited committed row as uncommitted 1680ms
         ✓ still refuses a removed committed row as uncommitted 1459ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 1163ms
       ✓ deletes the proved local and remote branch at their landed tips 1397ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1671ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2401ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2199ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 1751ms
       ✓ still refuses as not-landed when a branch file differs from local dev 1427ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 581ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 619ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 549ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1034ms
   ✓ resolveFeatureWorktree (3)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 794ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1159ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 439ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1714ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 564ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 347ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 322ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 677ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 464ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 377ms
     ✓ decisions skip exits 1 when the loop question is not Decide 320ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 1088ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 592ms
     ✓ refuses a code conflict and aborts the rebase on the spot 529ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 718ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 504ms
     ✓ produces byte-identical output to merge=union 1169ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 784ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 860ms
     ✓ refuses a lockfile whose regenerate command fails 572ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1126ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 969ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 568ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 676ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 869ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1236ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 578ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 558ms
       ✓ runs (0) with the landed path count once dev moved 1005ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 528ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 676ms
         ✓ compares with origin/dev when local dev is behind it 1104ms
         ✓ names the ref it skipped on when local dev and origin/dev match 701ms
         ✓ errors (2) when --against is given as well 589ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1313ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1572ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2193ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 548ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 765ms
     ✓ --mode=abort pushes when the branch has no open PR 816ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 620ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 515ms
     ✓ --open-pr carries the MCP answer and skips gh 738ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1162ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1415ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2618ms
     ✓ skip-ci HEAD on the replay is refused 944ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2260ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 836ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1377ms
     ✓ a fetch that fails exits 10 540ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 667ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 709ms
     ✓ scan-diff attributes deletion to its old test ins… 754ms
     ✓ scan-diff consumes each moved assertion once and … 700ms
     ✓ scan-diff does not match identical assertions fro… 673ms
     ✓ scan-diff does not match the same leaf test name … 702ms
     ✓ scan-diff does not match a same-named test with d… 732ms
     ✓ scan-diff does not match a same-named test with c… 688ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 689ms
     ✓ --paths with no match exits 1 656ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 491ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1064ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1030ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 647ms
     ✓ scan-diff ignores a removed comment in a test file 592ms
     ✓ scan-diff ignores an assertion moved within the file 648ms
     ✓ scan-diff still reports a removed assertion 686ms
     ✓ scan-diff reports an assertion re-added only outside the test file 608ms
     ✓ scan-diff finds an added pytest mark skip 707ms
     ✓ scan-diff finds an added unittest skip 643ms
     ✓ scan-diff finds an added bare skip call 678ms
     ✓ scan-diff ignores a quoted skip in a documentation file 630ms
     ✓ scan-diff ignores a marker literal in a non-test source file 641ms
     ✓ scan-diff ignores an assertion whose expectation changed 896ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 634ms
     ✓ scan-diff reports a deleted test file 618ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 550ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 3359ms
     ✓ publishes local code with a CI running head before bookkeeping 3920ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5806ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3457ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2136ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3027ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1667ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1994ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2783ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2504ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1708ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1102ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1229ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 625ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1512ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1815ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1714ms
     ✓ --merge-docs skips an empty bkit:generate script 1243ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1060ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1884ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2899ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1612ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1991ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2620ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1359ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 687ms
     ✓ exits 10 when the fetch fails 721ms
     ✓ refuses --merge-docs with --head, and an unknown --head 727ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2005ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1728ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2743ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1915ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1787ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1730ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1241ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1418ms
     ✓ a failed install stops ship (16) 1296ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1421ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1547ms
     ✓ exits 10 when the fetch fails 1136ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 774ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2361ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1938ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1716ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1051ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3494ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 567ms
     ✓ reports undeclared and runs nothing with an empty script 776ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 700ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 840ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 716ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 490ms
     ✓ reads Test attempt from a tests pause 342ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2445ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 422ms
     ✓ merged ship failure preserves label order while replacing stale next labels 301ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 762ms
     ✓ writes no row when status.jsonl does not exist 469ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 533ms
     ✓ aborts a rebase only when one is in progress 916ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 794ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 612ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 751ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 896ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 834ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 836ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 554ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1315ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 439ms
     ✓ --max-exceeded says a handover is due without any sentinel 476ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 334ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 345ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 505ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 357ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 365ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 388ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 332ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 368ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 434ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 455ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1479ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1508ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 878ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 807ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 808ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 860ms
     ✓ skips an error file in the log folder that is a directory 780ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 778ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 918ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 857ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 328ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 326ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 333ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 360ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 339ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 350ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 308ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 351ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1027ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 366ms
     ✓ bkit workflows fail treats an empty --next-step as absent 344ms
     ✓ a debug run in SOAK mode always needs a handover 647ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1241ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1235ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6588ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 721ms
       ✓ counts subagents of an earlier chat the run's session rows name 773ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1582ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 704ms
       ✓ records no context block, and still closes, outside a Claude Code session 741ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1047ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 843ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 728ms
     ✓ records ending held and publish false on the workflow-done row 767ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 560ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 728ms
     ✓ an unwritable stats path is logged and never fails the close 653ms
     ✓ appends the completeness row before the workflow-done row 679ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 736ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 806ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1318ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 675ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 627ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1489ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 605ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 823ms
     ✓ --number without --outbox is a usage error 642ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 841ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 370ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 338ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1988ms
     ✓ --flush with nothing to record commits and pushes nothing 1137ms
     ✓ --flush carries the named worktree's logs into the dev commit 2064ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2544ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2677ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2502ms
     ✓ closePr titles the PR by the record it carries 2692ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15347ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3877ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4093ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2632ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3148ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2810ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3029ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3598ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4459ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14072ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2996ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2559ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2635ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1253ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6295ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3746ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 7361ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3254ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2277ms
     ✓ a close that landed releases the lock 2717ms
     ✓ removes the worktree before it releases the lock 3090ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 390ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 880ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 480ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 382ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 309ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1419ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 437ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2244ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2205ms
       ✓ a run closed by workflow-failed keeps no parked copy 1996ms
       ✓ a run closed by workflow-done keeps no parked copy 1980ms
       ✓ a FAILED run gets no row 1971ms
       ✓ a DONE run gets no row 2064ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2070ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 712ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1184ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 487ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1133ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 531ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1396ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 411ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 456ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 374ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 503ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 663ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 52473ms
   ✓ pushToDev (37)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1244ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1521ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1199ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1178ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1625ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 866ms
     ✓ runs the full gate for replayed debug code 1107ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1605ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1004ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1266ms
     ✓ a push that fails without a server answer is returned once, never retried 973ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1384ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 917ms
     ✓ lands from a clone whose fetch refspec omits dev 1174ms
     ✓ build throwing stops the landing and removes the throwaway checkout 319ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 45870ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 627ms
     ✓ names each net-new and worsened finding in the log and the JSON 456ms
     ✓ fails on a net score rise with no net count change 411ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 528ms
     ✓ treats a net score at or below 0.001 as float noise 357ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 450ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 465ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 404ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 413ms
     ✓ exits 4 on a dropped net field instead of silently passing 412ms
     ✓ exits 4 on no summary instead of silently passing 398ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3848ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 964ms
     ✓ a genuinely new finding fails the gate 775ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 744ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 714ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit ci min-push (44)
     ✓ exits 1 naming the files outside, whatever the commit message says 347ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 608ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 388ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 304ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (31 tests) 29940ms
   ✓ verified incremental push gates (31)
     ✓ keeps the later failure when two full gates overlap on the same commit 2027ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1832ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 310ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2092ms
     ✓ does not fall back through a malformed later success receipt 1081ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 750ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 868ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 847ms
     ✓ a gate that has not finished leaves no failed receipt 552ms
     ✓ the restore step leaves another worktree's .failed file alone 572ms
     ✓ a pending attempt whose process is gone is not treated as running 1964ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1628ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 545ms
     ✓ does not record a committed tree 461ms
     ✓ records no proof for a failed gate or lighter gate 782ms
     ✓ requires integration proof when integration is declared 1162ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1939ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 916ms
     ✓ counts files committed since --base 557ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 824ms
     ✓ runs nothing and exits 0 when no file changed 568ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 775ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3970ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2860ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1016ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1496ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 962ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2362ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1172ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1189ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 398ms
   ✓ bkit prs merge (11)
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 326ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 308ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record in a merge conflict > lower applies the merge rule to a rebase that carries a raise above ours' ceiling
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p2.md; the record holds only on a commit that carries them with the record.
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 565ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 955ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 359ms
     ✓ challenge gate without --base sizes only the branch's own lines 493ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 469ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1597ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 399ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 14060ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 499ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1908ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 323ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 3932ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower settles a revert of a raise at ours' ceiling less the lowering theirs carries
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 334ms
     ✓ counts commits behind origin/dev and the divergence age 403ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 560ms
   ✓ bkit repo info — the per-run session folder (4)
     ✓ prints a fresh, existing sessionDir under the outbox's sessions/ on every call 316ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 383ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 627ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 504ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 414ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 459ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 537ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1664ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 382ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1335ms
     ✓ runGit names ENOBUFS when output passes the limit 875ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 714ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1013ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (133 tests) 6735ms
   ✓ bkit status route (19)
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 519ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1875ms
     ✓ a refused dev push is logged, never fails the close 2362ms
     ✓ an unreachable remote is logged, never fails the close 733ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 5176ms
   ✓ bkit disk prune — notes (5)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ answers for the cwd, not an inherited GIT_DIR 415ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 303ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 301ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (409 tests) 1065ms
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
> [bkit] TRUNCATED HERE — 350 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (22 tests) 1924ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 328ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 417ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 592ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 303ms
> [bkit] TRUNCATED HERE — 128 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1425ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (22 tests) 1394ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 323ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 378ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 1213ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 476ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 785ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-DiWk5g/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-1C6loK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-zMePwh/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 765ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-xgzakS/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-p5CBfe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/shared/chats.test.ts (38 tests) 718ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-YvU7HK/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 631ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

(node:72455) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (328 tests) 630ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 404ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (127 tests) 142ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 532ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 300ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 382ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 274ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 430ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (18 tests) 253ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 436ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 374ms
stderr | .bkit/core/engine/install/write.test.ts > writeTier2 — html-comment markers > does NOT append when dest has duplicate/unparseable markers (avoids compounding corruption)
[bkit] Managed block markers present but unparseable in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-Cl3B9x/architecture.md — skipping (expected exactly one start/end)

 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 221ms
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

 ✓ .bkit/core/engine/checks/before/index.test.ts (19 tests) 234ms
stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 242ms
 ✓ .bkit/core/engine/install/write.test.ts (132 tests) 331ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 189ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (68 tests) 161ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 352ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (60 tests) 203ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (57 tests) 228ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 247ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 226ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 318ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (17 tests) 252ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 288ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 151ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 259ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (101 tests) 129ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 192ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 133ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (106 tests) 188ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (83 tests) 125ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-7s3efi/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (24 tests) 151ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 165ms
 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 105ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 131ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 153ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 128ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (148 tests) 125ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 112ms
 ✓ .bkit/core/engine/shared/settings.test.ts (49 tests) 121ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 146ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 38ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 137ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 82ms
(node:78047) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:78047) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (86 tests) 107ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (53 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 128ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 112ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (27 tests) 63ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 79ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 101ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (44 tests) 106ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 106ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 81ms
 ✓ .bkit/core/engine/render/models.test.ts (39 tests) 57ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (27 tests) 76ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 64ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 63ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 78ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 68ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 65ms
(node:79922) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:79922) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:79922) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:79922) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 71ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 44ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 56ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 65ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 70ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (16 tests) 38ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 53ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 69ms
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

 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 26ms
 ✓ .bkit/core/engine/commands/stats.test.ts (20 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 23ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 52ms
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

 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 23ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (61 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (27 tests) 33ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 28ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 23ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 26ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 30ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 23ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 20ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797593929813.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797593929815.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1797593929816.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1797593929823.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 22ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 15ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 22ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 19ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (37 tests) 22ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 25ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (4 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 13ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 15ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 20ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms

 Test Files  203 passed (203)
      Tests  10332 passed | 3 skipped (10335)
   Start at  21:30:30
   Duration  501.27s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797593387272-19923-7039b0cc1588-ON7fcF/reports/vitest-88982.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797593387272-19923-7039b0cc1588-ON7fcF/reports/node-88939.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (125.499667ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (140.473792ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (454.304333ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (409.76175ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (343.086459ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (679.474792ms)
    ✔ direct cancellation waits for SIGTERM cleanup (203.161084ms)
    ✔ shell cancellation waits for SIGTERM cleanup (379.708625ms)
    ✔ direct cancellation waits for SIGINT cleanup (212.477916ms)
    ✔ shell cancellation waits for SIGINT cleanup (366.584458ms)
    ✔ direct cancellation waits for SIGHUP cleanup (197.48925ms)
    ✔ shell cancellation waits for SIGHUP cleanup (284.726333ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (395.881083ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1241.392125ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1168.020375ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1315.773042ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (181.653ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (926.502292ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (116.293125ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (249.3535ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (142.234125ms)
  ✔ live-process (9270.101208ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3874.582542ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9945.30275ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (522.367584ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (918.747708ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3697.870667ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (728.24525ms)
    ✔ preserves arguments, output and nonzero exit status (129.241667ms)
    ✔ runs an entire shell chain and retains its failure (83.289791ms)
    ✔ reports a missing command as 127 (112.463625ms)
    ✔ requires a command (66.604083ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1280.441208ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (423.633ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (143.806667ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1409.791042ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1307.323959ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (59.28175ms)
    ✔ --hold-s and --grace-s need whole numbers (217.5595ms)
    ✔ holds a real macOS assertion only while the command runs (194.117125ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3125.689709ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4457.691583ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3962.299375ms)
  ✔ worker-pool (19596.850875ms)
  ✔ ships a command-scoped sleep prevention wrapper (73.0415ms)
✔ bkit-test-awake (19600.698958ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (189.61625ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (444.775625ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (398.761458ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (387.248459ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (705.962333ms)
    ✔ direct cancellation waits for SIGTERM cleanup (246.967584ms)
    ✔ shell cancellation waits for SIGTERM cleanup (369.530083ms)
    ✔ direct cancellation waits for SIGINT cleanup (215.690709ms)
    ✔ shell cancellation waits for SIGINT cleanup (342.371959ms)
    ✔ direct cancellation waits for SIGHUP cleanup (198.194875ms)
    ✔ shell cancellation waits for SIGHUP cleanup (293.224708ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (437.837417ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1175.797125ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1188.614167ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1220.575541ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (199.147959ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (825.534667ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (114.97225ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (221.48075ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (126.707ms)
  ✔ live-process (9115.61325ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (3895.970792ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (9905.963417ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (516.183084ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (916.44725ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (3744.100458ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (676.637167ms)
    ✔ preserves arguments, output and nonzero exit status (139.946208ms)
    ✔ runs an entire shell chain and retains its failure (75.551416ms)
    ✔ reports a missing command as 127 (78.733666ms)
    ✔ requires a command (69.782542ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1285.041583ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (422.255792ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (148.2915ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1408.867875ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1304.030708ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (56.385083ms)
    ✔ --hold-s and --grace-s need whole numbers (226.610833ms)
    ✔ holds a real macOS assertion only while the command runs (195.613583ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3106.182042ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (4497.324791ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (3898.311458ms)
  ✔ worker-pool (19498.942625ms)
  ✔ ships a command-scoped sleep prevention wrapper (50.785083ms)
✔ bkit-test-awake (19502.629875ms)
✔ format skips a changed symlink instead of failing on it (1650.65925ms)
✔ format still fails a changed regular file prettier would rewrite (1499.554917ms)
✔ passes the limit args to the node --test stage (1800.462167ms)
✔ a changed workflow or prompt file runs the text ceiling test (147785.309834ms)
✔ a deleted tracked prompt file runs the text ceiling test (74.9085ms)
✔ a missing ceiling test file fails the named stage when a text path changed (59.412791ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (74.610125ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (63.37975ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (25.337333ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1338.179875ms)
✔ prose stage passes on a clean changed covered .md file (982.469667ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (757.733292ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (814.084625ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3795.111875ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1997.541792ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1487.409875ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.276625ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (1.240209ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.672083ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.749333ms)
  ✔ modelFamily gives one name per model across hosts (0.483167ms)
  ✔ versionAt is null before the first recorded version (0.279625ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (28.146958ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (191.839625ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.451875ms)
  ✔ a stored chat row without the split across runs is read again (4.703667ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (3.615667ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (6.126458ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.292666ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.665292ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (6.440125ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (4.249167ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.324792ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (25.945667ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (25.64725ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (13.033459ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (8.593041ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.22925ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.381916ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.745459ms)
  ✔ splitRuns keeps a close step written after the end row in its run (4.325333ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.306667ms)
  ✔ derives held from a workflow-done row ending held (0.077542ms)
  ✔ keeps a normal done run as done (0.080042ms)
  ✔ counts held runs in the workflow report (2.749125ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (33.106459ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (86.8955ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.762709ms)
  ✔ the plan shape report reads a group plan (2.047291ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.453292ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (117.480542ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.305625ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (861.137125ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.126084ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.666375ms)
  ✔ plan marker and fence regexes are the TS parser's (0.525875ms)
  ✔ buildFacts keys verify rounds by group (0.734708ms)
  ✔ buildFacts still reads an old subPlan run (0.55675ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.080584ms)
  ✔ planShape reads groups (1.461709ms)
  ✔ planShape still reads an old sub-plan run (1.32725ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.496541ms)
  ✔ validateTotals accepts every row the scans wrote (0.594125ms)
  ✔ validateTotals refuses each kind of mismatched total (8.927083ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.909125ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.714375ms)
  ✔ a schema-2 chat row reads with context names (0.171166ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.614042ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.152083ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.13975ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.127458ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.311291ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.257208ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.536541ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.692084ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.194209ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.420958ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.18225ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.162917ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.591542ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.0655ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.249167ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.262583ms)
  ✔ run usage splits one chat by turn time (0.744583ms)
  ✔ agent instance records context at turn 10 (0.196834ms)
  ✔ plan reads count full and partial (0.656875ms)
  ✔ run row records owner waits and stops (2.332333ms)
  ✔ MARK_ROWS is the engine's (0.485333ms)
  ✔ report shows per-run tokens and owner waits (2.271083ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (22.862541ms)
  ✔ writableRows skips a chat or run row missing a summary (1.348167ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.853292ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.592792ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (30.668ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (50.65225ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (141.294167ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (173.223834ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (38.38175ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.671709ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.486792ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (2.129ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.535833ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (1.682708ms)
✔ bkit-harvest (2230.253166ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1657.706708ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (164.9845ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (827.73075ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (421.754583ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (360.456375ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (289.137292ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (486.208542ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (420.435792ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (453.535ms)
ℹ tests 198
ℹ suites 6
ℹ pass 198
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 164583.551

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797593387272-19923-7039b0cc1588-ON7fcF/reports/bats-gVuvA6 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..48
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 380 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 177 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 244 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 270 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 215 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 216 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 151 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 191 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 188 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 201 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 187 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 185 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 206 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 253 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 863 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 456 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 186 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 179 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 193 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 237 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 194 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 204 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 210 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 321 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 23 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 25 ms
ok 27 stub: the response selector is cleared before running its body # in 24 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 30 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 36 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 28 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 24 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 35 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 21 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 56 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 91 ms
ok 36 refresh builds the register from the staged files, not HEAD or unstaged edits # in 542 ms
ok 37 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 279 ms
ok 38 refresh drops a file deleted in the index from the build # in 235 ms
ok 39 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 288 ms
ok 40 a run replaces the text between the markers and leaves the text outside them unchanged # in 149 ms
ok 41 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 81 ms
ok 42 an absent doc is built from the starter # in 68 ms
ok 43 a doc with one marker stops the run and is not written # in 71 ms
ok 44 a doc with the markers out of order stops the run and is not written # in 72 ms
ok 45 a hand-written doc without markers stops the run and is not written # in 67 ms
ok 46 a marker named inside a sentence is not taken for a marker line # in 70 ms
ok 47 the sweep prints the summary line the lane greps for # in 372 ms
ok 48 the lane's grep pattern rejects output without the summary line # in 17 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/claude-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/codex-hook-commands.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-claude.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-antigravity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/readguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts .bkit/core/engine/audits/repo/rules-sync.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-corepack-cache.integration.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.integration.test.ts .bkit/core/engine/audits/repo/vitest-test-lock.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/context-templates.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/disk-prune.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templat … [bkit] line shortened, 11145 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bkit/agents … [bkit] line shortened, 38979 bytes dropped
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


[bkit:gate:changed] every stage passed
> [bkit] 4 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2042 of 4660 lines (174 KB of 482 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
