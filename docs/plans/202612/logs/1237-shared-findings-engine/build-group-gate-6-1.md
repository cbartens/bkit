
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 146289ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1846ms
     ✓ isolates two overlapping executed gates sharing requested output paths 3145ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2712ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3443ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5989ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2740ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1265ms
     ✓ uses tested on a local formal row with no source discriminator 3115ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 6564ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4694ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6496ms
     ✓ diagnostic comparison runs each unchanged failed file once 2081ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1697ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 847ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1463ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1622ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3453ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1814ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5737ms
     ✓ does not attribute a later report generation to the original suite 2493ms
     ✓ compares distinct classes in one file with one runner invocation 2516ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5583ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1494ms
     ✓ keeps gate generations separate across resume and reused log retries 3589ms
     ✓ recognizes passing reports and custom logs by captured provenance 2005ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4478ms
     ✓ rejects source edits and unsafe generated output claims 8478ms
     ✓ invalidates passing observations when source or capture changes during comparison 5290ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 3359ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 866ms
     ✓ a failing file absent at the base commit is the branch's 499ms
     ✓ an undeclared bkit:test:file reads unknown 403ms
     ✓ a failed base install reads unknown and removes the worktree 439ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 649ms
     ✓ copies the worktreeCopy entries into the base checkout 681ms
     ✓ a base file run that writes no report reads unknown 666ms
     ✓ a passing CI run at the exact base sha settles none without a local run 389ms
     ✓ a CI run that cannot settle the base falls back to the local run 3757ms
     ✓ a pull_request-event CI run at the base sha does not settle none 741ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 676ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 658ms
     ✓ the base test run does not inherit the hooks-off git config 658ms
     ✓ adopt follows the run's runtimeWorktrees 1281ms
     ✓ worktreeInstall off reads unknown 308ms
     ✓ preserves pinned plain base numbers and nested-report case order 2915ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 3566ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 11589ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 5975ms
     ✓ refuses to overwrite a symlink target at --out 2932ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1722ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 4258ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (298 tests) 110828ms
   ✓ reviewer repair paths (11)
     ✓ keeps redirected reviewer files and parents ineligible for repair 342ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 435ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3151ms
     ✓ requires nonempty unfenced reviewer sections 709ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 530ms
     ✓ requires local evidence for the Build producer named by its clamp log 950ms
     ✓ finishes validated CI evidence rounds without local clamp records 406ms
     ✓ finishes a CI round only with its own failed job count 384ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 388ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 351ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 321ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 301ms
   ✓ bkit steps gate (8)
     ✓ fails on a missing artifact 424ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 425ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 307ms
     ✓ fails a run-tests row missing its scope, and an empty scope 503ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 454ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 652ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 396ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 553ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 361ms
       ✓ keeps derived text out of comment bodies and commit descriptions 461ms
       ✓ rejects filesystem aliases across authored and derived roles 338ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 428ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 549ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 817ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 547ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 670ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1172ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 658ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 410ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 326ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 565ms
     ✓ writeStepRow refuses when a recorded path changed 656ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 329ms
     ✓ writeStepRow appends its commit sha to the record 584ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 632ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 824ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 674ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1078ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 555ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1150ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 959ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 711ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 469ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1120ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 535ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 583ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 646ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 581ms
     ✓ the tests step's finish passes its own group's and taken-over tests 840ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 536ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 463ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 451ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 591ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 502ms
     ✓ the refusal names the recorded baseline to restore 458ms
     ✓ refuses a later code step that changes a BLOCKED change again 668ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 576ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1001ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 501ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 549ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 579ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 536ms
     ✓ the same contradicted finish run again adds no second task or row 618ms
     ✓ exit 11 adds a takeover while the owning task is open 538ms
     ✓ a mixed refusal names both tests and words the problem for each kind 697ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 584ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 513ms
     ✓ preserves the baseline blob in a legacy additive change record 549ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 970ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 780ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 920ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 840ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 534ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 502ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 668ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 788ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1024ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 699ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 893ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 348ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 331ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 600ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 817ms
     ✓ the gaps-remediate and holistic steps build the output too 1330ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 364ms
     ✓ an empty bkit:generate script counts as undeclared 361ms
     ✓ a step that is not a code step never runs bkit:generate 372ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 870ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 909ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1769ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 758ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1715ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1898ms
     ✓ --commit=none does not run bkit:generate 313ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1613ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1816ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1278ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1466ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2127ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 3183ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1205ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1679ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1220ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1306ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1078ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 672ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 638ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 814ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 477ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 826ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 330ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 331ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 330ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 299361ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 496ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1406ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 317ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 624ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 323ms
     ✓ writes no limits for a workflow with no ask point 309ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 330ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 574ms
       ✓ a new run in the same chat gets its own session row 313ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 496ms
       ✓ workflows start writes a session row with platform unknown when no host is found 497ms
       ✓ a run resumed in another host gets a second session row naming that host 783ms
     ✓ opens the next run after a finished one, and after another workflow's run 390ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 372ms
     ✓ design / plan / build / debug book in the current worktree 332ms
     ✓ --lock-held checks the lock is ours 327ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 311ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 498ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 585ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1405ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 398ms
     ✓ writes no row when status.jsonl does not exist 302ms
     ✓ aborts a rebase only when one is in progress 670ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 510ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 530ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 408ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1053ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 775ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 769ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 370ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 390ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 397ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 468ms
     ✓ skips an error file in the log folder that is a directory 392ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 395ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 370ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 367ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 323ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 351ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 307ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 327ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 431ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 303ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 605ms
       ✓ counts subagents of an earlier chat the run's session rows name 597ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 623ms
       ✓ records no context block, and still closes, outside a Claude Code session 542ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 531ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 613ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 938ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 628ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 712ms
     ✓ records ending held and publish false on the workflow-done row 683ms
     ✓ defaults the close row to ending done 614ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 622ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 615ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 601ms
     ✓ always writes the telemetry, whatever the runtime 551ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 478ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 552ms
     ✓ an unwritable stats path is logged and never fails the close 544ms
     ✓ appends the completeness row before the workflow-done row 672ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 607ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 668ms
     ✓ writes one completeness row per close 1084ms
     ✓ leaves out the previous run's rows that share a second with this run's start 558ms
     ✓ still closes when the completeness check throws 590ms
     ✓ still closes when the completeness row write throws 680ms
     ✓ ship: run.pr, size of the squash commit, and coverage 651ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 961ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 629ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 618ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 865ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 889ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1017ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 850ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 766ms
     ✓ --record-step writes the close step's row before workflow-done 578ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 548ms
     ✓ --number without --outbox is a usage error 529ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 719ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 695ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 734ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 730ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 547ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1676ms
     ✓ --flush with nothing to record commits and pushes nothing 920ms
     ✓ --flush carries the named worktree's logs into the dev commit 1652ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1828ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2155ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2167ms
     ✓ closePr titles the PR by the record it carries 2012ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14539ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3195ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3537ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2120ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2043ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2322ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2105ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2309ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3320ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13569ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3164ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3300ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4386ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3304ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2287ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2396ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2356ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3456ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3238ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3404ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3482ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3320ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3574ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4752ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3551ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3305ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4805ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2415ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2111ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 643ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 501ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 866ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 905ms
       ✓ --ref, no push → route stop, no message 577ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 851ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2675ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3102ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2519ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3018ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2661ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2518ms
     ✓ --push on dev never carries a row whose references name another feature 2553ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2438ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4491ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1999ms
     ✓ --push commits in the named worktree, not the checkout it runs from 779ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2093ms
     ✓ preserves unlanded file deletions and ledger additions on close 4171ms
     ✓ preserves dirty work and uncertain branch evidence during close 3699ms
     ✓ preserves a local feature ref changed after its cleanup proof 5423ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3178ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2537ms
     ✓ a close that landed releases the lock 3257ms
     ✓ removes the worktree before it releases the lock 3203ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3862ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14998ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4211ms
       ✓ closePr refuses when the PR base is unknown 2117ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1691ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 589ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 328ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 594ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 307ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 891ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 329ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 357ms
     ✓ a second run's record does not let this FID's close commit 432ms
     ✓ record is present after workflows close and before the push 910ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1836ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1865ms
       ✓ a run closed by workflow-failed keeps no parked copy 1876ms
       ✓ a run closed by workflow-done keeps no parked copy 1869ms
       ✓ a FAILED run gets no row 1801ms
       ✓ a DONE run gets no row 1964ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1616ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 373ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 388ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 764ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 652ms
     ✓ puts each --line after the summary, in flag order 545ms
     ✓ --summary prints the file and keeps a copy in --outbox 573ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 576ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 386ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 299534ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2583ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 71740ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1147ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 882ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 774ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1043ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1145ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1801ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 881ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 609ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 378ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 641ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 596ms
     ✓ design installs dependencies like build and debug 674ms
     ✓ plan installs dependencies like build and debug 643ms
     ✓ design stops on a failed install (5) 657ms
     ✓ plan stops on a failed install (5) 621ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 663ms
     ✓ tracks origin/feat/{fid} when only the remote has it 812ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 661ms
     ✓ reports a package manager that could not run (127) apart from a failed install 815ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1816ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3128ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3168ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2411ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2216ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2306ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3051ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2484ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1382ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1626ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1389ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1363ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3218ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3387ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3296ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3537ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3406ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3219ms
     ✓ build: a leftover in a path with a space is set aside 2321ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1932ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1838ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3235ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3372ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3214ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 3393ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2584ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1776ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1740ms
     ✓ build: restoring a file over a fully saved directory succeeds 1753ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2230ms
     ✓ build: saves an ignored submodule commit alone 4455ms
     ✓ build: saves an ignored submodule commit beside a source edit 4248ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 5507ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2680ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2545ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1848ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2281ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2707ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2318ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3151ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2999ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2800ms
     ✓ build: honors a stable excludes file with different case in the config 2766ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1976ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2995ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2967ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2538ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1672ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1862ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2614ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1624ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1665ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1524ms
     ✓ build: a submodule with a changed commit survives resume 4187ms
     ✓ build: a submodule with an inner edit survives resume 3730ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2746ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3616ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3429ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2847ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3539ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 711ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1764ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1665ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1585ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2297ms
     ✓ commits leftovers when a copy entry points outside the checkout 1780ms
     ✓ never commits the entries setup copies in from the main checkout 1740ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2002ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 971ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 954ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1005ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1092ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 961ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1053ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1179ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 465ms
     ✓ refuses a code conflict and aborts the rebase on the spot 467ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 512ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 471ms
     ✓ produces byte-identical output to merge=union 1073ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 716ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 699ms
     ✓ refuses a lockfile whose regenerate command fails 585ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 926ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 947ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 553ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 694ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 773ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1027ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 552ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 408ms
       ✓ runs (0) with the landed path count once dev moved 803ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 427ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 577ms
         ✓ compares with origin/dev when local dev is behind it 960ms
         ✓ names the ref it skipped on when local dev and origin/dev match 447ms
         ✓ errors (2) when --against is given as well 390ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 812ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1298ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1893ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 579ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 556ms
     ✓ --mode=abort pushes when the branch has no open PR 741ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 553ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 562ms
     ✓ --open-pr carries the MCP answer and skips gh 716ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 992ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1127ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2392ms
     ✓ skip-ci HEAD on the replay is refused 799ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1854ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 630ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 931ms
     ✓ a fetch that fails exits 10 420ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 541ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 505ms
     ✓ scan-diff attributes deletion to its old test ins… 554ms
     ✓ scan-diff consumes each moved assertion once and … 541ms
     ✓ scan-diff does not match identical assertions fro… 515ms
     ✓ scan-diff does not match the same leaf test name … 510ms
     ✓ scan-diff does not match a same-named test with d… 540ms
     ✓ scan-diff does not match a same-named test with c… 503ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 611ms
     ✓ --paths with no match exits 1 475ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 442ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 772ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 728ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 579ms
     ✓ scan-diff ignores a removed comment in a test file 570ms
     ✓ scan-diff ignores an assertion moved within the file 568ms
     ✓ scan-diff still reports a removed assertion 570ms
     ✓ scan-diff reports an assertion re-added only outside the test file 600ms
     ✓ scan-diff finds an added pytest mark skip 658ms
     ✓ scan-diff finds an added unittest skip 562ms
     ✓ scan-diff finds an added bare skip call 724ms
     ✓ scan-diff ignores a quoted skip in a documentation file 636ms
     ✓ scan-diff ignores a marker literal in a non-test source file 535ms
     ✓ scan-diff ignores an assertion whose expectation changed 597ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 576ms
     ✓ scan-diff reports a deleted test file 554ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 440ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4178ms
     ✓ publishes local code with a CI running head before bookkeeping 3998ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4344ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3719ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2947ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3861ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1806ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1727ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2453ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1461ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1539ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1437ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1470ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 718ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1999ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1968ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1646ms
     ✓ --merge-docs skips an empty bkit:generate script 1579ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 936ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1920ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2585ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1735ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2015ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2664ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1569ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 660ms
     ✓ exits 10 when the fetch fails 704ms
     ✓ refuses --merge-docs with --head, and an unknown --head 778ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1765ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1675ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1522ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1599ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1426ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1071ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ fast-forwards local dev without checking it out 914ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1024ms
     ✓ a failed install stops ship (16) 869ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 862ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 899ms
     ✓ exits 10 when the fetch fails 679ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 493ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1948ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1673ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1582ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 921ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3069ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 490ms
     ✓ reports undeclared and runs nothing with an empty script 522ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 636ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 762ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 501ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2625ms
     ✓ vitest — with no report path the test file is left as it was 1273ms
     ✓ a run naming files of two kinds is refused as a usage error 622ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 839ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 944ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 532ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 778ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30808ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 53052ms
   ✓ closed workflow runs do not supply a slop base to the full gate 607ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 654ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2808ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1143ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1076ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 380ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 341ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 948ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 398ms
     ✓ numbers runs within the workflow's active run and per step 1039ms
     ✓ tests run --file records the tested snapshot on its test-run row 385ms
     ✓ a FAIL test-run row records each failing case as file and name 358ms
     ✓ a PASS test-run row records no failed tests 755ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 303ms
     ✓ preserves the formal result when local evidence capture is unavailable 925ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 843ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 722ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1058ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 737ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 493ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 495ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 548ms
     ✓ a deleted file that no file mentions passes and the log says so 373ms
     ✓ a failed importer search runs the whole check 523ms
     ✓ --changed-since=feature-base starts at the feature's start commit 699ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 451ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 508ms
   ✓ bkit tests red / green (52)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 318ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 426ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 372ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 409ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 517ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 668ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1100ms
     ✓ a CI selection keeps the failed job names, capstone left out 476ms
     ✓ filters branch and PR discovery by configured workflow and exact head 488ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1097ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1047ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 973ms
     ✓ checks the named repository base and fails closed on missing evidence 376ms
     ✓ rejects MCP capstone jobs belonging to another run 384ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 387ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 346ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 505ms
     ✓ a failed re-trigger push names the cause in the log 333ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 735ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1195ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 512ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 356ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 466ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 531ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 618ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 681ms
> [bkit] TRUNCATED HERE — 116 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 827ms
     ✓ runs an audit template's project-section change through bkit:gate:min 952ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 752ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 883ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 826ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 454ms
     ✓ runs the full gate for replayed debug code 568ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 898ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 673ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 741ms
     ✓ a push that fails without a server answer is returned once, never retried 598ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 924ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 717ms
     ✓ lands from a clone whose fetch refspec omits dev 799ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 29260ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2874ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 788ms
     ✓ a genuinely new finding fails the gate 562ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 561ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 533ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 344ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 318ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 360ms
     ✓ --target=main refuses a change to an audit template's project section only 308ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 671ms
     ✓ counts files committed since --base 320ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 371ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 431ms
     ✓ runs the --fallback gate even when no file changed, as it did before 420ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (5 tests) 6427ms
   ✓ bkit review CLI integration (5)
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2810ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2027ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 809ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 462ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1118ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 372ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 5712ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4817ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1328ms
     ✓ runGit names ENOBUFS when output passes the limit 590ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 589ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1023ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (85 tests) 3599ms
   ✓ runLines (5)
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 338ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 584ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 528ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 117ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 360ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 469ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 746ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 334ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (91 tests) 4292ms
> [bkit] TRUNCATED HERE — 976 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 133 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > leaves .claude/bkit-cloud.md untouched when claude is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > deletes .cursor/bkit-cloud.md when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.cursor/hooks.json                               | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/cli.json                                 | skip-absent            | file not found — nothing to do
.cursor/rules/bkit-rules.mdc                     | skip-absent            | file not found — nothing to do
.cursor/mcp.json                                 | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > leaves .bkit/templates/ and the payload links in a linked worktree of the package root
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > still deletes .bkit/templates/ and the payload links in an ordinary consumer folder
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > install and uninstall agree on a linked worktree: neither changes .bkit/templates/
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
AGENTS.md                                        | skip-absent            | file not found — nothing to do
.gitignore                                       | skip-absent            | file not found — nothing to do
.gitattributes                                   | skip-absent            | file not found — nothing to do
.bkit/.env.example                               | skip-absent            | file not found — nothing to do
.bkit/version                                    | skip-absent            | file not found — nothing to do
.bkit/allowlist.json                             | skip-absent            | file not found — nothing to do
.bkit/authoring.md                               | skip-absent            | file not found — nothing to do
.bkit/cloud.md                                   | skip-absent            | file not found — nothing to do
.bkit/cli.md                                     | skip-absent            | file not found — nothing to do
.bkit/comparison.md                              | skip-absent            | file not found — nothing to do
.bkit/install.md                                 | skip-absent            | file not found — nothing to do
.bkit/jsonl.md                                   | skip-absent            | file not found — nothing to do
.bkit/LICENSE.md                                 | skip-absent            | file not found — nothing to do
.bkit/pipeline.md                                | skip-absent            | file not found — nothing to do
.bkit/providers.md                               | skip-absent            | file not found — nothing to do
.bkit/prompts.md                                 | skip-absent            | file not found — nothing to do
.bkit/router.md                                  | skip-absent            | file not found — nothing to do
.bkit/templates.md                               | skip-absent            | file not found — nothing to do
.bkit/trackers.md                                | skip-absent            | file not found — nothing to do
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1145ms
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a UI catalogue titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a doc with only some of bkit's headings titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > treats an edited docs/areas.md beside the legacy map as before
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Repository purpose" (#repository-purpose). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Constraints" (#constraints). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Primary workflows" (#primary-workflows). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Delivery and ownership" (#delivery-and-ownership). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Main journeys" (#main-journeys). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Shared foundations" (#shared-foundations). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Scope" (#scope). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Related views" (#related-views). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1007ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 878ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (18 tests) 466ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 284ms
(node:43774) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 388ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 94ms
(node:46317) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:46317) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 84ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 14ms
stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 130944ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 316ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 351ms
     ✓ .husky/pre-push: empty stdin → gates still run 325ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 322ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 300ms
     ✓ tag delete alongside that tag → still skipped 308ms
     ✓ tag on a commit no origin branch holds → gates run 562ms
     ✓ tag pushed with a branch → gates run 548ms
     ✓ branch with files no origin dev / main tip has → gates run 595ms
     ✓ dev push with the files origin/dev already has → gates run 538ms
     ✓ main push with the files origin/main already has → gates run 553ms
     ✓ no origin dev / main ref fetched → a branch push gates 559ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 505ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 481ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 783ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 558ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 742ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 599ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 931ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 868ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 599ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 604ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 631ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 638ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 612ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 655ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1005ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 929ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 649ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 651ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 377ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 316ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 380ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 404ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 348ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 408ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 324ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 310ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 305ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 347ms
     ✓ .husky/pre-push: a gate fails → no disk prune 340ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 337ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 340ms
     ✓ the dependency audit runs before any gate, when its script is present 365ms
     ✓ no dependency-audit script → skipped, the gates still run 317ms
     ✓ no register script → skipped, the gates still run 300ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 435ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 379ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 444ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 388ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 465ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 413ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 484ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 453ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 331ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 343ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 430ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 470ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 604ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2003ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 2115ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1284ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2185ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1219ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1131ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1229ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1192ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1449ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1479ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1488ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1072ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1240ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1343ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1169ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1098ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1137ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1074ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1164ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2113ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2077ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1295ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2720ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1531ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1817ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1865ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1778ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2103ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1630ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1684ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1312ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1455ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1508ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1353ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1283ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1354ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1534ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1724ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1256ms
     ✓ .husky/pre-push: a code push still runs them 1261ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1610ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1326ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 711ms
     ✓ no .envrc → no direnv call 439ms
     ✓ direnv not on PATH → gates run, no warning 1071ms
     ✓ CI set → no direnv call 473ms
     ✓ delete-only push through direnv exec → exit 0, no gate 361ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 701ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 725ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 969ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1262ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1433ms
     ✓ open PR that merges cleanly → gates run, no message 1647ms
     ✓ no open PR → no fetch, gates run 1481ms
     ✓ gh not on PATH → warns, gates run 1245ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1232ms
     ✓ base fetch fails → warns, gates run 1465ms
     ✓ dev push → no PR lookup 1114ms
     ✓ min push of a conflicting PR → blocked 2049ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1893ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2769ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 2204ms
     ✓ fork PR with the same head branch name → ignored, gates run 1837ms
     ✓ shallow clone → no base fetch, warns, gates run 1829ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1393ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1481ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1566ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 162271ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 558ms
     ✓ install --claude does not write Serena or graphify examples 833ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 656ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 620ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 638ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 569ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1991ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1963ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1749ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3045ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3156ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3147ms
     ✓ malformed .mcp.json fails install instead of being overwritten 593ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2649ms
     ✓ an adopted copy of every template survives upgrade and check 2534ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2478ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2418ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 877ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3339ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2166ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1508ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1955ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3090ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1915ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1953ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 3287ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2687ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1943ms
     ✓ a dry-run hook and CI token migration writes nothing 943ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2357ms
     ✓ a second check-name migration writes nothing 2466ms
     ✓ a dry-run check-name migration writes and moves nothing 1234ms
     ✓ a second Vale migration and a dry run write nothing 2847ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2601ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2789ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3438ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2435ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1707ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1511ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1500ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1476ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1424ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1405ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1795ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2113ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2862ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1308ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 308ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 331ms
     ✓ passes -w when the consumer is a pnpm workspace root 343ms
     ✓ starts the package runner for the install and the re-exec 592ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 318ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2454ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2704ms
     ✓ migrates legacy ownership without changing project text or core ownership 3281ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2259ms
     ✓ previews project document migration without mutating the checkout 1311ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2800ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1909ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1691ms
     ✓ install names the missing root lint-staged config under its own log prefix 1968ms
     ✓ check names the missing root lint-staged config under its own log prefix 3108ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 2320ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 3076ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2322ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1856ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1635ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3075ms
     ✓ upgrade names each retired entry it removed 1512ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1451ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2654ms
     ✓ upgrade over a contained settings file changes only the retired line 1368ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1368ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2399ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 3804ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1390ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1382ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1334ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1259ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 4846ms
     ✓ area migration runs with no tracker and with adoption declined 2568ms
     ✓ customised local guides forms and project rules survive upgrade 1122ms
     ✓ resolved migration repeats with identical repository bytes 1568ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 180716ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 462ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 476ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 374ms
     ✓ a refused --continue carries git's own reason 452ms
     ✓ --file records nothing for a refused rebase 343ms
     ✓ refuses a code conflict and aborts the rebase on the spot 369ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 574ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 315ms
     ✓ produces byte-identical output to merge=union 743ms
     ✓ restores a trailing newline so the next append starts on its own line 456ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 446ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 636ms
     ✓ refuses a union that leaves a line which is not JSON 379ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 500ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 467ms
     ✓ refuses a lockfile whose regenerate command fails 397ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 578ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 562ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 543ms
     ✓ refuses and aborts when both sides changed the hand-written region 339ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 382ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 485ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 603ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 371ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 448ms
     ✓ refuses and aborts when a side deleted the install record 352ms
     ✓ refuses a conflicted doc the repo's script does not list 315ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 307ms
     ✓ removes a stale sentinel when the rebase succeeds 419ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 602ms
     ✓ resolves a conflict in each of two replayed commits across rounds 489ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 449ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 637ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 508ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 548ms
     ✓ refuses another feature's plan log and names the rule in the reason 320ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 322ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 500ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 443ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 325ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 476ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 350ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 459ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 319ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 395ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 395ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 540ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 544ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 461ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 468ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 479ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 375ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 696ms
     ✓ runs exactly one git push 565ms
     ✓ --set-upstream records the upstream 326ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 652ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 973ms
     ✓ --require-ci pushes as-is when dev has not moved 395ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 763ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1086ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 528ms
     ✓ --mode=abort pushes when the branch has no open PR 371ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 321ms
     ✓ --open-pr carries the MCP answer and skips gh 369ms
     ✓ --mode=abort on dev pushes plainly without probing 361ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1163ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 630ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 655ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1704ms
     ✓ skip-ci HEAD on the replay is refused 450ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1201ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1501ms
     ✓ a level local dev is a plain push, recording nothing extra 505ms
     ✓ a record with no commits pushes nothing 375ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 615ms
     ✓ a rewritten branch is refused, never forced 399ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 640ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 574ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 508ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 547ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 673ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 579ms
     ✓ an up-to-date branch is a no-op 373ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 547ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 320ms
     ✓ scan-diff still reports a new skip when its test … 302ms
     ✓ scan-diff does not cancel a skip moved between am… 319ms
     ✓ scan-diff does not spend an unchanged duplicate t… 323ms
     ✓ scan-diff recognizes a suite moved into a differe… 301ms
     ✓ scan-diff does not let unrelated additions hide a… 316ms
     ✓ scan-diff attributes deletion to its old test ins… 317ms
     ✓ scan-diff consumes each moved assertion once and … 314ms
     ✓ scan-diff does not match the same leaf test name … 320ms
     ✓ scan-diff does not match a same-named test with d… 319ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 380ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 390ms
     ✓ --marker reads a diff over 1 MiB 321ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 363ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 351ms
     ✓ scan-diff finds an added skip 349ms
     ✓ scan-diff reports a disabled test with its line 356ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 343ms
     ✓ scan-diff ignores a removed comment in a test file 322ms
     ✓ scan-diff ignores an assertion moved within the file 353ms
     ✓ scan-diff still reports a removed assertion 392ms
     ✓ scan-diff reports an assertion re-added only outside the test file 386ms
     ✓ scan-diff finds an added pytest mark skip 412ms
     ✓ scan-diff finds an added unittest skip 368ms
     ✓ scan-diff finds an added bare skip call 335ms
     ✓ scan-diff ignores a quoted skip in a documentation file 372ms
     ✓ scan-diff ignores a marker literal in a non-test source file 387ms
     ✓ scan-diff ignores an assertion whose expectation changed 374ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 373ms
     ✓ scan-diff reports a deleted test file 351ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 935ms
     ✓ a title that already carries the marker is left alone 698ms
     ✓ with no open PR: pushes the marker commit and edits no title 635ms
     ✓ a re-run is deduped: no second marker commit 778ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 892ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 462ms
     ✓ --title-set skips gh entirely 715ms
     ✓ refuses dev and main (exit 21) 344ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1463ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2516ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1413ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2528ms
     ✓ continues only the explicitly recorded target through the public merge command 1400ms
     ✓ fetches the unseen feature head before classifying the base 958ms
     ✓ fast forwards the feature before either base path is chosen 2029ms
     ✓ merges divergent feature tips without rebasing either side 1145ms
     ✓ continues the feature merge before starting a dev merge 1785ms
     ✓ publishes local code with a CI running head before bookkeeping 2154ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3299ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2235ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1396ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1051ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1876ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 987ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1118ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1814ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 997ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1038ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 643ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 737ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 380ms
     ✓ Path B once dev moved; --head checks a given commit 542ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 496ms
     ✓ --merge-docs merges dev when docs/ is behind 636ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 670ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1254ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1084ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 962ms
     ✓ --merge-docs skips an empty bkit:generate script 878ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 658ms
     ✓ --merge-docs never merges on dev itself 547ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 802ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 773ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1110ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1453ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 729ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1777ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1624ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2208ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1507ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1365ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1501ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 932ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1130ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 744ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 362ms
     ✓ exits 10 when the fetch fails 327ms
     ✓ refuses --merge-docs with --head, and an unknown --head 369ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 856ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 769ms
     ✓ sync writes --sentinel under a linked folder inside the repository 712ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 698ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 787ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 741ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 419ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 367ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1841ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 524ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 665ms
     ✓ a failed install stops ship (16) 651ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 772ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 720ms
     ✓ exits 10 when the fetch fails 524ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 354ms
     ✓ preserves unlanded file type changes in the shared landed comparison 425ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 805ms
     ✓ names only the file whose branch version never reached dev 780ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 804ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 787ms
     ✓ a path under a directory named : that dev never touched is not reported landed 306ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1239ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1246ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1256ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1178ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2479ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3156ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 425ms
     ✓ local: names unpushed dev as the cause when the branch carries it 468ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 567ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1053ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 978ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 757ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3253ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 735ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 787ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 752ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 523ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1082ms
     ✓ land removes the worktree when only the copied .env is untracked 861ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 733ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 851ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1447ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1183ms
     ✓ landPr refuses a main-based PR without retrying 474ms
     ✓ landPr refuses when the PR base is unknown 450ms
     ✓ PR not open (closed): stops (17) at once, no retry 593ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 530ms
     ✓ --attempt names the merge round in a fix commit 481ms
     ✓ commits a rewritten and a deleted tracked file 494ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 409ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 375ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 375ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 321ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 314ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 323ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 662ms

 Test Files  15 passed (15)
      Tests  1538 passed (1538)
   Start at  23:51:36
   Duration  181.08s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797342270237-35648-a5ba9b1b9367-NtoIFi/reports/vitest-80713.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797342270237-35648-a5ba9b1b9367-NtoIFi/reports/bats-qrVU9y tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 445 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 257 ms
ok 3 refresh drops a file deleted in the index from the build # in 206 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 283 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 141 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 103 ms
ok 7 an absent doc is built from the starter # in 79 ms
ok 8 a doc with one marker stops the run and is not written # in 94 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 85 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 82 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 82 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts DETAILS.md dist/commands/workflow/challenge.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1798 of 3588 lines (153 KB of 295 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
