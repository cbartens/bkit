
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.ts DETAILS.md dist/commands/workflow/worktrees.js docs/capabilities.md docs/testing.md package.json


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 79400ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1271ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 348ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 345ms
     ✓ aborts a rebase only when one is in progress 392ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 348ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 300ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 330ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 396ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 309ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 408ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 665ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 795ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 768ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 405ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 349ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 359ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 377ms
     ✓ skips an error file in the log folder that is a directory 374ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 373ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 414ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 432ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 385ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 584ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 664ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3363ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 405ms
       ✓ counts subagents of an earlier chat the run's session rows name 393ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 804ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 388ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1004ms
       ✓ records no context block, and still closes, outside a Claude Code session 431ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 413ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 423ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 412ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 414ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 605ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 429ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 429ms
     ✓ records ending held and publish false on the workflow-done row 413ms
     ✓ defaults the close row to ending done 397ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 410ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 382ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 403ms
     ✓ always writes the telemetry, whatever the runtime 448ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 399ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 378ms
     ✓ an unwritable stats path is logged and never fails the close 369ms
     ✓ appends the completeness row before the workflow-done row 417ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 396ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 394ms
     ✓ writes one completeness row per close 593ms
     ✓ leaves out the previous run's rows that share a second with this run's start 442ms
     ✓ still closes when the completeness check throws 448ms
     ✓ still closes when the completeness row write throws 382ms
     ✓ ship: run.pr, size of the squash commit, and coverage 437ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 604ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 366ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 361ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 760ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 467ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 862ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 441ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 394ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 369ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 359ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 353ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 329ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1331ms
     ✓ preserves unlanded file deletions and ledger additions on close 2640ms
     ✓ preserves dirty work and uncertain branch evidence during close 2643ms
     ✓ preserves a local feature ref changed after its cleanup proof 3668ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1752ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1403ms
     ✓ a close that landed releases the lock 1714ms
     ✓ removes the worktree before it releases the lock 1414ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2019ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13078ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3428ms
       ✓ closePr refuses when the PR base is unknown 2000ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1506ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 109515ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 1996ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 308ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 347ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1740ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 694ms
     ✓ finishes a CI round only with its own failed job count 309ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 400ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 399ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 408ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 320ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 367ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 303ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 321ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 397ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 311ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 359ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 559ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 341ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 305ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 410ms
     ✓ writeStepRow refuses when a recorded path changed 461ms
     ✓ writeStepRow appends its commit sha to the record 406ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 431ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 3512ms
     ✓ steps finish refuses a third output from a successful graph refresh 567ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1537ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1254ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 3393ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 416ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 318ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 410ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1115ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1003ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1022ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1084ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 780ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 571ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 397ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 344ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 475ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 1312ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 375ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 350ms
     ✓ the tests step's finish passes its own group's and taken-over tests 559ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 346ms
     ✓ refuses a later code step that changes a BLOCKED change again 316ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 329ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 603ms
     ✓ the same contradicted finish run again adds no second task or row 432ms
     ✓ exit 11 adds a takeover while the owning task is open 321ms
     ✓ a mixed refusal names both tests and words the problem for each kind 375ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 384ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 497ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 349ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 447ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 412ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 312ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 355ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 465ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 334ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 434ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 356ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 324ms
     ✓ commits a bkit.workflows change that only rewords comments 364ms
     ✓ commits a package.json change outside bkit.workflows 405ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 593ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 453ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 877ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 431ms
       ✓ null/with-workflows 459ms
       ✓ array/no-workflows 456ms
       ✓ array/with-workflows 424ms
       ✓ string/no-workflows 424ms
       ✓ string/with-workflows 468ms
       ✓ deleted/no-workflows 499ms
       ✓ deleted/with-workflows 567ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 618ms
       ✓ deleted/with-workflows 582ms
       ✓ null/no-workflows 575ms
       ✓ null/with-workflows 568ms
       ✓ array/no-workflows 714ms
       ✓ array/with-workflows 609ms
       ✓ string/no-workflows 627ms
       ✓ string/with-workflows 599ms
       ✓ number/no-workflows 569ms
       ✓ number/with-workflows 539ms
     ✓ steps finish bounds generation and records timeout without committing 1181ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 908ms
     ✓ the gaps-remediate and holistic steps build the output too 1212ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 422ms
     ✓ an empty bkit:generate script counts as undeclared 405ms
     ✓ a step that is not a code step never runs bkit:generate 446ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1513ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1367ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1111ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 474ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 960ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 495ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 826ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 632ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 668ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1089ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1702ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 603ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 634ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 478ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 647ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 496ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 542ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 482ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 528ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 548ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 917ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 314ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 327ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 312ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 771ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 642ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 799ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 578ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 427ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 578ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 431ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 345ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 116426ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 967ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1519ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 812ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1733ms
     ✓ continues only the explicitly recorded target through the public merge command 1249ms
     ✓ fetches the unseen feature head before classifying the base 875ms
     ✓ fast forwards the feature before either base path is chosen 2049ms
     ✓ merges divergent feature tips without rebasing either side 1086ms
     ✓ continues the feature merge before starting a dev merge 1682ms
     ✓ publishes local code with a CI running head before bookkeeping 2129ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2944ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1972ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1352ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1008ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1704ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 986ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1181ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1730ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1035ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1015ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 739ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 825ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 384ms
     ✓ Path B once dev moved; --head checks a given commit 587ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 556ms
     ✓ --merge-docs merges dev when docs/ is behind 607ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 774ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 902ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 885ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 757ms
     ✓ --merge-docs skips an empty bkit:generate script 646ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 680ms
     ✓ --merge-docs never merges on dev itself 533ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 685ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 582ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 562ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 633ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 341ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 852ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 929ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1074ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 728ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 825ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1048ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 864ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1234ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 874ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 496ms
     ✓ exits 10 when the fetch fails 383ms
     ✓ refuses --merge-docs with --head, and an unknown --head 405ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1048ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 942ms
     ✓ sync writes --sentinel under a linked folder inside the repository 790ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 902ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 924ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 819ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 401ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 361ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2039ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 665ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 706ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 764ms
     ✓ a failed install stops ship (16) 797ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 813ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 812ms
     ✓ exits 10 when the fetch fails 634ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 428ms
     ✓ preserves unlanded file type changes in the shared landed comparison 419ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 874ms
     ✓ names only the file whose branch version never reached dev 982ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 907ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1197ms
     ✓ a path under a directory named : that dev never touched is not reported landed 385ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 329ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1410ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1369ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1581ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1856ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3899ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3886ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 704ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1033ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 969ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1758ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1540ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1105ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5856ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1597ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1435ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1506ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1199ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 706ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2199ms
     ✓ land removes the worktree when only the copied .env is untracked 1826ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1552ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1634ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2543ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1759ms
     ✓ landPr refuses a main-based PR without retrying 592ms
     ✓ landPr refuses when the PR base is unknown 575ms
     ✓ PR not open (closed): stops (17) at once, no retry 740ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (212 tests) 159214ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 810ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 319ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 420ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 366ms
       ✓ workflows start writes a session row with platform unknown when no host is found 363ms
       ✓ a run resumed in another host gets a second session row naming that host 608ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 341ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 338ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 875ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 304ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 445ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1845ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1005ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 326ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 663ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1619ms
     ✓ waiting locates the feature build from main for ship and debug 731ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 487ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 443ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 737ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 317ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 345ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 606ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 320ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 462ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 397ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 388ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 487ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 489ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 503ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 526ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 355ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1123ms
     ✓ --flush with nothing to record commits and pushes nothing 584ms
     ✓ --flush carries the named worktree's logs into the dev commit 1062ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1578ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1732ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1603ms
     ✓ closePr titles the PR by the record it carries 1439ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13013ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2746ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2804ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1711ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1444ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1495ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1628ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1781ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2707ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12829ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1727ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1428ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2075ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1720ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1998ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1938ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1662ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1662ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1723ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1793ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1740ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2414ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2690ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2510ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1657ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1623ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2370ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1619ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1538ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 494ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 376ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 558ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 495ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 386ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1188ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1631ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1488ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1438ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1172ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1124ms
     ✓ --push on dev never carries a row whose references name another feature 1291ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1316ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2146ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1067ms
     ✓ --push commits in the named worktree, not the checkout it runs from 605ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3328ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 430ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 742ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 709ms
     ✓ a second run's record does not let this FID's close commit 330ms
     ✓ record is present after workflows close and before the push 655ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1306ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1385ms
       ✓ a run closed by workflow-failed keeps no parked copy 1317ms
       ✓ a run closed by workflow-done keeps no parked copy 1326ms
       ✓ a FAILED run gets no row 1352ms
       ✓ a DONE run gets no row 1340ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1251ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 312ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 318ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 568ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 425ms
     ✓ puts each --line after the summary, in flag order 437ms
     ✓ --summary prints the file and keeps a copy in --outbox 432ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 441ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 812ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 345ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 676ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 879ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 327ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 320ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 394ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 86744ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 322ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 403ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 301ms
     ✓ a refused --continue carries git's own reason 386ms
     ✓ refuses a code conflict and aborts the rebase on the spot 338ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 533ms
     ✓ produces byte-identical output to merge=union 778ms
     ✓ restores a trailing newline so the next append starts on its own line 488ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 587ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 748ms
     ✓ refuses a union that leaves a line which is not JSON 376ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 531ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 592ms
     ✓ refuses a lockfile whose regenerate command fails 387ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 608ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 535ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 541ms
     ✓ refuses and aborts when both sides changed the hand-written region 344ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 330ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 390ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 602ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 332ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 949ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1353ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 326ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 524ms
     ✓ --mode=abort pushes when the branch has no open PR 430ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 362ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 313ms
     ✓ --open-pr carries the MCP answer and skips gh 499ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 668ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 712ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1797ms
     ✓ skip-ci HEAD on the replay is refused 493ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1330ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 464ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 707ms
     ✓ a fetch that fails exits 10 339ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 398ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 397ms
     ✓ scan-diff attributes deletion to its old test ins… 364ms
     ✓ scan-diff consumes each moved assertion once and … 398ms
     ✓ scan-diff does not match identical assertions fro… 394ms
     ✓ scan-diff does not match the same leaf test name … 445ms
     ✓ scan-diff does not match a same-named test with d… 431ms
     ✓ scan-diff does not match a same-named test with c… 435ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 399ms
     ✓ --paths with no match exits 1 352ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 308ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 526ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 525ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 424ms
     ✓ scan-diff ignores a removed comment in a test file 424ms
     ✓ scan-diff ignores an assertion moved within the file 386ms
     ✓ scan-diff still reports a removed assertion 381ms
     ✓ scan-diff reports an assertion re-added only outside the test file 387ms
     ✓ scan-diff finds an added pytest mark skip 456ms
     ✓ scan-diff finds an added unittest skip 375ms
     ✓ scan-diff finds an added bare skip call 387ms
     ✓ scan-diff ignores a quoted skip in a documentation file 399ms
     ✓ scan-diff ignores a marker literal in a non-test source file 383ms
     ✓ scan-diff ignores an assertion whose expectation changed 381ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 383ms
     ✓ scan-diff reports a deleted test file 393ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 308ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 357ms
     ✓ reports undeclared and runs nothing with an empty script 347ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 446ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 545ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 440ms
> [bkit] TRUNCATED HERE — 199 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 31282ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 487ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 500ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2866ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 733ms
     ✓ a genuinely new finding fails the gate 543ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 565ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 546ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 669ms
     ✓ a CI selection keeps the failed job names, capstone left out 404ms
     ✓ filters branch and PR discovery by configured workflow and exact head 409ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 996ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 357ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 530ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 886ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 364ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 323ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 339ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 437ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 456ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 504ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 476ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 324ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 960ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 371ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 367ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 789ms
     ✓ runs an audit template's project-section change through bkit:gate:min 870ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 669ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 792ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 798ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 676ms
     ✓ runs the full gate for replayed debug code 945ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 949ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 620ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 587ms
     ✓ a push that fails without a server answer is returned once, never retried 584ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 904ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 733ms
     ✓ lands from a clone whose fetch refspec omits dev 722ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 860ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 430ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2472ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1063ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 917ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 332ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 304ms
     ✓ a log under the outbox is named main-checkout relative in the record 340ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 715ms
     ✓ numbers runs within the workflow's active run and per step 771ms
     ✓ a FAIL test-run row records each failing case as file and name 305ms
     ✓ a PASS test-run row records no failed tests 742ms
     ✓ preserves the formal result when local evidence capture is unavailable 749ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 604ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 517ms
     ✓ --since-pass-of skips failing runs and steps it does not name 890ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 735ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 636ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 565ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 401ms
     ✓ a failed importer search runs the whole check 333ms
     ✓ --changed-since=feature-base starts at the feature's start commit 374ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 321ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 312ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 408ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 519ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 468ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 469ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 570ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 521ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 360ms
     ✓ green: lists each gap kind, with the runner output 363ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 583ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 326ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 326ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 315ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 304ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 319ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
> [bkit] TRUNCATED HERE — 88 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 98 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 316ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1330ms
     ✓ runGit names ENOBUFS when output passes the limit 574ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 494ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 992ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 968 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 517 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 34013ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 445ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 401ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 24087ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1505ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1453ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1359ms
     ✓ does not fall back through a malformed later success receipt 710ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 419ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 513ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 602ms
     ✓ a gate that has not finished leaves no failed receipt 429ms
     ✓ the restore step leaves another worktree's .failed file alone 365ms
     ✓ a pending attempt whose process is gone is not treated as running 1357ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1203ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 336ms
     ✓ does not record a committed tree 333ms
     ✓ records no proof for a failed gate or lighter gate 578ms
     ✓ requires integration proof when integration is declared 638ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1078ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 26765ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 353ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 430ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 375ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1573ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 509ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 806ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 1709ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1341ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1529ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 3801ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 2974ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1000ms
   ✓ post-fix progress includes intermediate commits since the preceding step 3293ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 1769ms
   ✓ only tests pause early on stuck or worse progress 1724ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 622ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 594ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 470ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 356ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 320ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 607ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 409ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1049ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1470ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 334ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1595ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 304ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1296ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 1992ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 862ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 15176ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2434ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2430ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 383ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 2660ms
     ✓ counters progress raises on repeats during closing or unknown after round one 1647ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 788ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1029ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 525ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (27 tests) 21727ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2536ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1771ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 643ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 976ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 580ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1904ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 871ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 823ms
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 549ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 840ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 382ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 4726ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2145ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1372ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 367ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 4280ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 884ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 878ms
     ✓ a refused dev push is logged, never fails the close 900ms
     ✓ an unreachable remote is logged, never fails the close 327ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 10548ms
   ✓ best effort comment friction (4)
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 682ms
     ✓ counts files committed since --base 342ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 479ms
     ✓ runs nothing and exits 0 when no file changed 308ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 458ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > a dry run writes no secrets
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] [dry-run] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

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
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored, holds resolved secrets)

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 485ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 208ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 229ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1005ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 772ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 321ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 108ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-iCIjRw/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 89ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 213ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 123ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 60ms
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

 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 121ms
 ✓ .bkit/core/engine/commands/launch.test.ts (48 tests) 44ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 46ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 46ms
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

 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 37ms
 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 42ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 41ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 16ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 509ms
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (38 tests) 808ms
   ✓ the repo (8)
     ✓ has no coverage findings 647ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 30ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 303ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798557041237.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798557041238.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798557041239.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798557041244.js — skipping

 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 15ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 45ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 209ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (53 tests) 3479ms
   ✓ bkit runtime detect — the table (20)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 303ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 537ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1358ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 540ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 145ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 299ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 41ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 44ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 59ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 33ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 49ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 539ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/repo.test.ts (46 tests) 6157ms
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 425ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 301ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 19ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 162ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 50ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 299ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 54ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 9ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 82ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 5ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1121ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 14ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-IWMqRm/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-oazcHa/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uVMSn1/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ki8Ow9/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ym2w7X/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-U6viaD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 282ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 637ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 370ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 2283ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 879ms
     ✓ emits complete receipts only after all selected job logs succeed 870ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 532ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 17ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 591ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 113ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 68ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 21ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 81ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 10ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 64ms
(node:69178) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:69178) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:69178) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:69178) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 30ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 28ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 105ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 5ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 18ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 53ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 12ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 37ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 3727ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 387ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 15ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 17ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 41ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (12 tests) 252ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 165ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 992ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 8ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 17ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 2087ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 2081ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 5779ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 3000ms
     ✓ every fence parses under zsh -n 2745ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 835ms
   ✓ documented read-only ledger helper (11)
     ✓ keeps numeric winners, later ties and implicit ACTIVE rows before filtering 395ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 4ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 39ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 4ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 558ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 45ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 3ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 3ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1421ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 3ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 3ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 3ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 3ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 7ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 3ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 3ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:47318) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/ci-scripts.test.ts (30 tests) 22825ms
   ✓ CI without a lock uses the documented fallback and honours an override 411ms
   ✓ shipped copy-and-own test files (6)
     ✓ ci/bkit-test-awake.test.mjs passes when run on its own 18189ms
     ✓ ci/lanes/bkit-resolve-push-base.test.mjs passes when run on its own 2599ms

 Test Files  211 passed (211)
      Tests  11220 passed | 3 skipped (11223)
   Start at  01:05:36
   Duration  320.53s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798556735779-79496-f5205aa76fdb-Gtrvlb/reports/vitest-79948.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798556735779-79496-f5205aa76fdb-Gtrvlb/reports/node-79908.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (73.1805ms)
✔ changed gate executes selected checks and propagates failures (883.13375ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (207.777875ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (58.293916ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (43.322292ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (137.200417ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (74.370667ms)
✔ format skips a changed symlink instead of failing on it (479.540958ms)
✔ format still fails a changed regular file prettier would rewrite (555.053959ms)
✔ passes the limit args to the node --test stage (956.797208ms)
✔ a changed workflow or prompt file runs the text ceiling test (75612.457833ms)
✔ a changed or deleted rules master runs the text ceiling test (68.069709ms)
✔ a deleted tracked prompt file runs the text ceiling test (44.810959ms)
✔ a missing ceiling test file fails the named stage when a text path changed (35.05575ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (40.168417ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (44.153416ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (23.6795ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1037.82225ms)
✔ prose stage passes on a clean changed covered .md file (705.575584ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (500.732917ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (581.140458ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (2315.83875ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1342.585959ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1217.517542ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (5.973291ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 87155.792

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798556735779-79496-f5205aa76fdb-Gtrvlb/reports/bats-syybMX tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..16
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 563 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 491 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 258 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 259 ms
ok 5 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 257 ms
ok 6 refresh drops a file deleted in the index from the build # in 213 ms
ok 7 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 292 ms
ok 8 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 183 ms
ok 9 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 247 ms
ok 10 a run replaces the text between the markers and leaves the text outside them unchanged # in 149 ms
ok 11 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 95 ms
ok 12 an absent doc is built from the starter # in 73 ms
ok 13 a doc with one marker stops the run and is not written # in 73 ms
ok 14 a doc with the markers out of order stops the run and is not written # in 69 ms
ok 15 a hand-written doc without markers stops the run and is not written # in 66 ms
ok 16 a marker named inside a sentence is not taken for a marker line # in 66 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.ts DETAILS.md dist/commands/workflow/worktrees.js docs/capabilities.md docs/testing.md package.json
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 3 files.
passed: true
skipped: null
files: 3

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> bkit ci slop

[bkit-ci] base 703c1a6c38e861fd87c0e4dc33b0fb27f070c994 (703c1a6c38e861fd87c0e4dc33b0fb27f070c994) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
base: 703c1a6c38e861fd87c0e4dc33b0fb27f070c994
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 581 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-30/
Graph has 10275 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 283 community nodes, 1898 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10275 nodes, 28342 edges, 283 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (28343 links total)
Loading existing graph...
Graph: 10275 nodes, 28342 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-30/
Done - 283 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at c88b43eb1.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md docs/testing.md

0/2 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1856 of 4413 lines (148 KB of 366 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
