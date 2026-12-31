
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/README.md .bkit/cli.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test.ts .bkit/core/engine/commands/workflow/local-dev.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/en … [bkit] line shortened, 2334 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (238 tests) 124361ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 336ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 538ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 545ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 388ms
     ✓ a refused --continue carries git's own reason 478ms
     ✓ --file records nothing for a refused rebase 371ms
     ✓ refuses a code conflict and aborts the rebase on the spot 380ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 607ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 367ms
     ✓ produces byte-identical output to merge=union 930ms
     ✓ restores a trailing newline so the next append starts on its own line 552ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 584ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 825ms
     ✓ refuses a union that leaves a line which is not JSON 478ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 678ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 825ms
     ✓ refuses a lockfile whose regenerate command fails 519ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 819ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 790ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 876ms
     ✓ refuses and aborts when both sides changed the hand-written region 489ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 569ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 675ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 867ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 489ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 613ms
     ✓ refuses and aborts when a side deleted the install record 501ms
     ✓ refuses a conflicted doc the repo's script does not list 404ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 378ms
     ✓ removes a stale sentinel when the rebase succeeds 536ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 674ms
     ✓ resolves a conflict in each of two replayed commits across rounds 581ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 550ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 763ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 616ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 670ms
     ✓ refuses another feature's plan log and names the rule in the reason 424ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 388ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 617ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 583ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 389ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 612ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 454ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 637ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 413ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 573ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 556ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 665ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 792ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 383ms
       ✓ skips (12) with no anchor 385ms
       ✓ skips (12) when the base is unreachable in this clone 409ms
       ✓ skips (12) when nothing landed since the base 404ms
       ✓ runs (0) with the landed path count once dev moved 789ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 504ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 642ms
         ✓ compares with origin/dev when local dev is behind it 873ms
         ✓ names the ref it skipped on when local dev and origin/dev match 465ms
         ✓ errors (2) when --against is given as well 413ms
   ✓ branches push (27)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 844ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 532ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 813ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 939ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1953ms
     ✓ runs exactly one git push 836ms
     ✓ --set-upstream records the upstream 607ms
     ✓ refuses with no branch checked out 431ms
     ✓ --mode=dev refuses a feature checkout 396ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1023ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1546ms
     ✓ --require-ci pushes as-is when dev has not moved 641ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1116ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1565ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 399ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 625ms
     ✓ --mode=abort pushes when the branch has no open PR 561ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 416ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 367ms
     ✓ --open-pr carries the MCP answer and skips gh 534ms
     ✓ --mode=abort on dev pushes plainly without probing 612ms
     ✓ rejects an unknown mode 378ms
     ✓ the own-commit replay log names a manual step, not git pull --rebase 1586ms
     ✓ --mode=dev replay emits localDev with the routine debug wording 1846ms
     ✓ --mode=dev plain push emits localDev equal 869ms
     ✓ --mode=dev with nothing to push still emits localDev 1431ms
     ✓ a feature-branch push emits localDev null and fetches no dev 926ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1640ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 764ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 917ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2059ms
     ✓ skip-ci HEAD on the replay is refused 544ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1472ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2178ms
     ✓ a level local dev is a plain push, recording nothing extra 875ms
     ✓ a record with no commits pushes nothing 641ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 376ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 786ms
     ✓ a rewritten branch is refused, never forced 659ms
     ✓ refuses dev and main with exit 21 and pushes nothing 399ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1037ms
     ✓ refuses a detached HEAD (exit 5) 457ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1029ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 926ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 908ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1073ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 442ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1080ms
     ✓ an up-to-date branch is a no-op 698ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1093ms
     ✓ a fetch that fails exits 10 434ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 572ms
     ✓ scan-diff still reports a new skip when its test … 582ms
     ✓ scan-diff reports a skip moved onto a different t… 606ms
     ✓ scan-diff does not cancel a skip moved between am… 577ms
     ✓ scan-diff does not spend an unchanged duplicate t… 604ms
     ✓ scan-diff recognizes a renamed test file 648ms
     ✓ scan-diff recognizes a suite moved into a differe… 577ms
     ✓ scan-diff does not let unrelated additions hide a… 564ms
     ✓ scan-diff attributes deletion to its old test ins… 588ms
     ✓ scan-diff consumes each moved assertion once and … 590ms
     ✓ scan-diff does not match identical assertions fro… 583ms
     ✓ scan-diff does not match the same leaf test name … 582ms
     ✓ scan-diff does not match a same-named test with d… 583ms
     ✓ scan-diff does not match a same-named test with c… 560ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 605ms
     ✓ --paths with no match exits 1 519ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 431ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 901ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 917ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 710ms
     ✓ --marker reads a diff over 1 MiB 809ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 865ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 825ms
     ✓ scan-diff finds an added skip 797ms
     ✓ scan-diff ignores a skip predating the base 597ms
     ✓ scan-diff reports a disabled test with its line 546ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 510ms
     ✓ scan-diff ignores a removed comment in a test file 517ms
     ✓ scan-diff ignores an assertion moved within the file 496ms
     ✓ scan-diff still reports a removed assertion 487ms
     ✓ scan-diff reports an assertion re-added only outside the test file 484ms
     ✓ scan-diff finds an added pytest mark skip 601ms
     ✓ scan-diff finds an added unittest skip 555ms
     ✓ scan-diff finds an added bare skip call 498ms
     ✓ scan-diff ignores a quoted skip in a documentation file 515ms
     ✓ scan-diff ignores a marker literal in a non-test source file 553ms
     ✓ scan-diff ignores an assertion whose expectation changed 548ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 532ms
     ✓ scan-diff reports a deleted test file 566ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 501ms
   ✓ branches force-build (9)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1133ms
     ✓ a title that already carries the marker is left alone 762ms
     ✓ with no open PR: pushes the marker commit and edits no title 840ms
     ✓ a re-run is deduped: no second marker commit 1060ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1184ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 440ms
     ✓ --title-set skips gh entirely 719ms
     ✓ emits localDev null on a feature branch 733ms
     ✓ refuses dev and main (exit 21) 341ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 924ms
     ✓ --attempt names the merge round in a fix commit 850ms
     ✓ commits a rewritten and a deleted tracked file 848ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 783ms
     ✓ reports undeclared and runs nothing with no scripts 516ms
     ✓ reports undeclared and runs nothing with an empty script 599ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 717ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 794ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 567ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 801ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 711ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 782ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 790ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1537ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 319ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 381ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (130 tests) 143444ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1739ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 390ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 555ms
     ✓ aborts a rebase only when one is in progress 619ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 601ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 509ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 619ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 732ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 527ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 719ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 489ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1166ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 364ms
     ✓ --max-exceeded says a handover is due without any sentinel 305ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 308ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1399ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1299ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 583ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 563ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 527ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 571ms
     ✓ skips an error file in the log folder that is a directory 569ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 572ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 566ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 563ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 583ms
     ✓ a debug run in SOAK mode always needs a handover 411ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 789ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 918ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4929ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 721ms
       ✓ counts subagents of an earlier chat the run's session rows name 891ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1520ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 774ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1586ms
       ✓ records no context block, and still closes, outside a Claude Code session 640ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 600ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 665ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 604ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 613ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 965ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 655ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 603ms
     ✓ records ending held and publish false on the workflow-done row 563ms
     ✓ defaults the close row to ending done 616ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 623ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 609ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 598ms
     ✓ always writes the telemetry, whatever the runtime 498ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 447ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 569ms
     ✓ an unwritable stats path is logged and never fails the close 525ms
     ✓ appends the completeness row before the workflow-done row 580ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 506ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 539ms
     ✓ writes one completeness row per close 983ms
     ✓ leaves out the previous run's rows that share a second with this run's start 518ms
     ✓ still closes when the completeness check throws 598ms
     ✓ still closes when the completeness row write throws 544ms
     ✓ ship: run.pr, size of the squash commit, and coverage 563ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 843ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 558ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 493ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1152ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 580ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1111ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 644ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 586ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 652ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 643ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 653ms
     ✓ --record-step writes the close step's row before workflow-done 402ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 460ms
     ✓ --number without --outbox is a usage error 384ms
   ✓ bkit workflows close --flush (ship) (23)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 1956ms
     ✓ a blocked local dev sync still exits 0 1938ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 2327ms
     ✓ the ship close posts its comment before the local dev install runs 2743ms
     ✓ the ship close removes the worktree and releases the lock after the local dev install 2867ms
     ✓ a ship close whose comment step fails still removes the worktree and the lock after the sync 3078ms
     ✓ the ship close's comment file outlives the worktree 2715ms
     ✓ starts the detached min disk clean-up after the close 2568ms
     ✓ preserves newer feature work when closing an already merged PR 2708ms
     ✓ preserves unlanded file deletions and ledger additions on close 5174ms
     ✓ preserves dirty work and uncertain branch evidence during close 5999ms
     ✓ preserves a local feature ref changed after its cleanup proof 4659ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2494ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1648ms
     ✓ a close that landed releases the lock 2461ms
     ✓ removes the worktree before it releases the lock 2568ms
     ✓ close PR (dev refused the push) (6)
       ✓ closePr with base dev still merges 2857ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14226ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4668ms
       ✓ an unmerged close PR reports localDev pending and fetches nothing 3219ms
       ✓ a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch 3496ms
       ✓ closePr refuses when the PR base is unknown 2828ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2610ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (110 tests) 183783ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1295ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2251ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1331ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3077ms
     ✓ continues only the explicitly recorded target through the public merge command 2074ms
     ✓ fetches the unseen feature head before classifying the base 1357ms
     ✓ fast forwards the feature before either base path is chosen 3243ms
     ✓ merges divergent feature tips without rebasing either side 1835ms
     ✓ continues the feature merge before starting a dev merge 2552ms
     ✓ publishes local code with a CI running head before bookkeeping 3031ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3981ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2617ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2052ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1705ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2953ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1533ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1620ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2407ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1468ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1426ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 920ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 982ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 479ms
     ✓ Path B once dev moved; --head checks a given commit 776ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 761ms
     ✓ --merge-docs merges dev when docs/ is behind 866ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 826ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1228ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1256ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 998ms
     ✓ --merge-docs skips an empty bkit:generate script 916ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 790ms
     ✓ --merge-docs never merges on dev itself 667ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1012ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 961ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 877ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 887ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 535ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1245ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 930ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1287ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 880ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1128ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1432ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1137ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1353ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 851ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 403ms
     ✓ exits 10 when the fetch fails 389ms
     ✓ refuses --merge-docs with --head, and an unknown --head 480ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1201ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1244ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1205ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1149ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1122ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1157ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 641ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 587ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3255ms
   ✓ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 976ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 984ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1177ms
     ✓ a failed install stops ship (16) 1040ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 1003ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 955ms
     ✓ exits 10 when the fetch fails 714ms
     ✓ emits localDev and keeps exit 16 when the install fails 1019ms
     ✓ ahead: reports the counts and no git pull --rebase advice 627ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 630ms
     ✓ preserves unlanded file type changes in the shared landed comparison 604ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1432ms
     ✓ names only the file whose branch version never reached dev 1428ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1415ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1301ms
     ✓ a path under a directory named : that dev never touched is not reported landed 493ms
   ✓ branches land (35)
     ✓ refuses a workflow other than design or plan 324ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 508ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2362ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 2525ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 3471ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 1532ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 2717ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 3384ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2703ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2505ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2534ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4592ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5787ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1237ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1476ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 1412ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1394ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2674ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2546ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1767ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7795ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2419ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2459ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1991ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1900ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 974ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3451ms
     ✓ land removes the worktree when only the copied .env is untracked 2869ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2529ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2974ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 3625ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2585ms
     ✓ landPr refuses a main-based PR without retrying 685ms
     ✓ landPr refuses when the PR base is unknown 646ms
     ✓ PR not open (closed): stops (17) at once, no retry 1004ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (139 tests) 106861ms
   ✓ the engine skips a target that excludes activate_project and explains the worktree search fallback 351ms
   ✓ serena-check refuses local overrides and ambiguous eligibility while allowing comment-only local files 317ms
   ✓ serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd 506ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1368ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 350ms
     ✓ the adopted linked worktree holds the log directory 323ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 434ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1688ms
     ✓ says so when the adopted worktree has no hooks directory 918ms
     ✓ does not report a ~ hooks directory that exists 641ms
     ✓ names no package install for a missing hooks directory outside the checkout 640ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 630ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 865ms
     ✓ may debug in place on dev 404ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 825ms
     ✓ debug in place on dev from a linked worktree records its own checkout 946ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 773ms
     ✓ a new run of the same FID rewrites startSha 1303ms
     ✓ a resume of the same FID reuses the record 1446ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1519ms
       ✓ drops a commit id that is not on the branch 1488ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1485ms
       ✓ writes an empty commit list when the run has no run-commits row 1513ms
       ✓ ignores a row from before the open run started 1472ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1864ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2306ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1873ms
       ✓ ignores the row on origin/dev when the run there is closed 1904ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1579ms
         ✓ wins over the row on origin/dev, which is then not needed 1828ms
         ✓ wins over the row in the checkout's own log while the run is open 1588ms
         ✓ still drops a commit id that is not on the branch 1661ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1810ms
         ✓ is ignored when it was parked for another workflow 1881ms
         ✓ is removed once the record is rebuilt 1893ms
         ✓ is removed when the live record already stands for the open run 1780ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1062ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1175ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1304ms
     ✓ a stale record without a lock is replaced 1289ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 919ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3407ms
     ✓ names inherited commits and ship recovery in the refusal 759ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1132ms
     ✓ ship names a missing feat branch 348ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1112ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 396ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 341ms
     ✓ fails with a fetch error when there is no origin to rebase onto 585ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 565ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 551ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 519ms
   ✓ addAllButCopied (3)
     ✓ never commits an entry only the main checkout's copy list names 377ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 442ms
     ✓ tells a caller inside the removed worktree where to cd 352ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1127ms
       ✓ preserves staged-only mode during landed cleanup 1113ms
       ✓ preserves staged-only type during landed cleanup 1135ms
       ✓ preserves staged-only deletion during landed cleanup 1089ms
       ✓ removes landed staged content when both index and working contents are on dev 1223ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 818ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1221ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 478ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1685ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 802ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 517ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 901ms
   ✓ assertShipEligible (1)
     ✓ advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 389ms
   ✓ worktrees setup (1)
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 492ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 339ms
     ✓ fail --post drops bkit:question when adding bkit:failed 390ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1440ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 538ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 751ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2985ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1318ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 435ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 2201ms
     ✓ waiting locates the feature build from main for ship and debug 974ms
     ✓ waiting exits 0 for a completed or failed run 400ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 701ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 577ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 711ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 529ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 1950ms
     ✓ --flush with nothing to record commits and pushes nothing 775ms
     ✓ --flush carries the named worktree's logs into the dev commit 1785ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1834ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2289ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1955ms
     ✓ closePr titles the PR by the record it carries 1963ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13778ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2872ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3424ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2341ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2089ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2246ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2165ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2313ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3423ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13446ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2045ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2134ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2136ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 3573ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 1965ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 1896ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 3923ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 2681ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 2237ms
     ✓ abort-mode --push on a feature branch emits localDev null 1053ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2194ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1120ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6970ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 323ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 400ms
     ✓ names the branch, not the remote-tracking ref, in each URL 345ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 944ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 468ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 420ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 371ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1643ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 475ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2866ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2751ms
       ✓ a run closed by workflow-failed keeps no parked copy 2653ms
       ✓ a run closed by workflow-done keeps no parked copy 2471ms
       ✓ a FAILED run gets no row 2609ms
       ✓ a DONE run gets no row 2470ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2229ms
   ✓ bkit workflows input (17)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 604ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1329ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 491ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 901ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 372ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1164ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 391ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 335ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 527ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 372ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 461ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 559ms
(node:9132) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1280ms
     ✓ finishes validated CI evidence rounds without local clamp records 434ms
     ✓ finishes a CI round only with its own failed job count 566ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 316ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 460ms
     ✓ reports a failed commit with exit 8 without writing the row 476ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 413ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 309ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 530ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 525ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 301ms
     ✓ fails on a missing artifact 311ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 381ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 464ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 580ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 908ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 540ms
     ✓ --post needs --number; without --post there is no tracker key 409ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 819ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2401ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1676ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5171ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 335ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 741ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 986ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 2143ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 2184ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 2441ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 801ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 374ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 335ms
     ✓ counts numbered items under ## CRITICAL 302ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 813ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1469ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 688ms
       ✓ number/with-workflows 652ms
     ✓ steps finish bounds generation and records timeout without committing 1258ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1122ms
     ✓ the gaps-remediate and holistic steps build the output too 1755ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 566ms
     ✓ a step that is not a code step never runs bkit:generate 541ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1436ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1575ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1650ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 501ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 698ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1095ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 602ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 745ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 655ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 856ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 753ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 715ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 640ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 594ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 638ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1383ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 391ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 498ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 500ms
   ✓ bkit steps finish — compaction advice (9)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 992ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1328ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 901ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 627ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 975ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 689ms
     ✓ steps finish fails before posting tracker comments or appending compaction-advice when installed raised pin is missing 383ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 370ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 818ms
     ✓ a CI selection keeps the failed job names, capstone left out 447ms
     ✓ filters branch and PR discovery by configured workflow and exact head 480ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1135ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1101ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1075ms
     ✓ checks the named repository base and fails closed on missing evidence 454ms
     ✓ rejects MCP capstone jobs belonging to another run 465ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 454ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 340ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 544ms
     ✓ a failed re-trigger push names the cause in the log 376ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 907ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1351ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 624ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 384ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 489ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 529ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 730ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 857ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 873ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 855ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 525ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 360ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 318ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 317ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 301ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 349ms
     ✓ debug: a failure test run is a failed run 308ms
     ✓ debug: a timed_out test run is a failed run 325ms
     ✓ debug: a startup_failure test run is a failed run 347ms
     ✓ debug: a test run still in progress or cancelled is not returned 336ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 344ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 640ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 365ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 553ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 412ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 404ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2050ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 473ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 401ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 434ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 488ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 539ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 595ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 504ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 396ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 546ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 523ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 596ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 475ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 512ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 333ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 358ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 475ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 481ms
> [bkit] TRUNCATED HERE — 144 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1241ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1449ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1166ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1220ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1318ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 727ms
     ✓ runs the full gate for replayed debug code 978ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1344ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 830ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 890ms
     ✓ a push that fails without a server answer is returned once, never retried 823ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1400ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 888ms
     ✓ lands from a clone whose fetch refspec omits dev 1041ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1185ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ ahead: reports the count and a manual step, keeps local commits 565ms
     ✓ divergent: reports both counts and never moves 869ms
     ✓ a failed fetch reports unavailable: fetch-failed 460ms
     ✓ an open close PR reports pending and fetches nothing 722ms
     ✓ not-applicable for a runtime that cannot push dev and for a clone without local dev 1115ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ an edit to an unrelated file still fast-forwards and keeps the edit 763ms
     ✓ a staged change to an unrelated file still fast-forwards and keeps the index 748ms
     ✓ a failed frozen install keeps fast-forwarded and names the re-run 1150ms
     ✓ an exception inside the sync reports unavailable: internal and does not throw 640ms
     ✓ the routine debug-on-dev wording counts the run's replayed commits 878ms
     ✓ the routine failure-handover wording for edited-files 827ms
     ✓ two concurrent syncs in one clone end level and never move dev backwards 1949ms
     ✓ an index lock in the main checkout logs git's own error text and reports blocked: git-refused 2653ms
     ✓ an edit in the way logs git's error text with the file name and reports blocked: edited-files 1151ms
     ✓ an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted 2330ms
     ✓ a folder replaced by a link keeps the link when the update changes a file of that folder 2019ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 57997ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 559ms
     ✓ names each net-new and worsened finding in the log and the JSON 344ms
     ✓ fails on a net score rise with no net count change 361ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 341ms
     ✓ treats a net score at or below 0.001 as float noise 334ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 358ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 400ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 352ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 366ms
     ✓ exits 4 on a dropped net field instead of silently passing 363ms
     ✓ exits 4 on no summary instead of silently passing 346ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6855ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1824ms
     ✓ a genuinely new finding fails the gate 1430ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1266ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 998ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 331ms
     ✓ exits 1 naming the files outside, whatever the commit message says 308ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 567ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 379ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 398ms
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 55333ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 3441ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3188ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 427ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 366ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 368ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3510ms
     ✓ does not fall back through a malformed later success receipt 1636ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1121ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1278ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1271ms
     ✓ a gate that has not finished leaves no failed receipt 836ms
     ✓ the restore step leaves another worktree's .failed file alone 684ms
     ✓ a pending attempt whose process is gone is not treated as running 3236ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3075ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 750ms
     ✓ does not record a committed tree 749ms
     ✓ records no proof for a failed gate or lighter gate 1515ms
     ✓ requires integration proof when integration is declared 1561ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2761ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ passes opts.env only to the gate child process without mutating process.env 1950ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 118831ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 615ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 588ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 11352ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 6524ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 3309ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 3129ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1757ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3428ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 2195ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 2134ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 1851ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (131 tests) 57785ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 10922ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 8194ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 1512ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 1392ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 8812ms
     ✓ counters progress raises on repeats during closing or unknown after round one 5140ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 3987ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 3830ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 1591ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1092ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 6072ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1954ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 309ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 309ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 920ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 386ms
     ✓ PASS is 0 failures with or without reports 414ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 462ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 309ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1061ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 361ms
     ✓ numbers runs within the workflow's active run and per step 1087ms
     ✓ tests run --file records the tested snapshot on its test-run row 533ms
     ✓ a FAIL test-run row records each failing case as file and name 494ms
     ✓ a PASS test-run row records no failed tests 1438ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 513ms
     ✓ preserves the formal result when local evidence capture is unavailable 1519ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1802ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1305ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1964ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1454ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 862ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 774ms
     ✓ changed-since refuses a sha that names no commit 385ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 932ms
     ✓ a deleted file that no file mentions passes and the log says so 652ms
     ✓ a failed importer search runs the whole check 1039ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1000ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 720ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 617ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 643ms
     ✓ a failing required push gate leaves the failed marker 551ms
     ✓ uncommitted code blocks the receipt until it is committed 920ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 504ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 918ms
     ✓ a planned test absent from a loaded report is a missing gap 705ms
     ✓ a file that fails to load is a red of kind red-not-loaded 922ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 653ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 492ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 874ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 506ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 935ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 1213ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 1875ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 2159ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1257ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1179ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1421ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1515ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1764ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1602ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 814ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1843ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1014ms
     ✓ green: lists each gap kind, with the runner output 782ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1357ms
       ✓ green accepts an honoured exception for a never-written test file 518ms
       ✓ green keeps a missing test file with no exception as not-green 303ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 496ms
       ✓ green keeps an excepted existing test that fails as not-green 669ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 619ms
       ✓ green clears an exception-only task from a human commit 458ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 763ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1028ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 501ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 549ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 2388ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 1174ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 672ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 542ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 652ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 807ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 492ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 640ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 527ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 507ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 884ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 656ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 525ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 310ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1533ms
     ✓ counts files committed since --base 785ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1138ms
     ✓ runs nothing and exits 0 when no file changed 767ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 712ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 4501ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 1248ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 742ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 567ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 418ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 475ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 920ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 368ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 792ms
     ✓ refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 347ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 395ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 4500ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 627ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 944ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 1374ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 877ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 947ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 1373ms
     ✓ sanitizes newline-split fence markers in single-line fields and table cells in sealEvidencePacket 434ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 5368ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 750ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 546ms
     ✓ retries a failed create once, and exits 5 when it fails twice 647ms
     ✓ exits 5 when the open-PR probe errors 308ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 599ms
     ✓ prs open refuses --base=refs/remotes/origin/main, the same branch as main 308ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 426ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 691ms
     ✓ exits 4 when gh errors and 80 when it needs auth 506ms
     ✓ refuses a bad --state or --number 365ms
   ✓ bkit prs scan-body (10)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ flags [actions skip] in the landed commit body (exit 1) 320ms
     ✓ exits 2 on an empty or option-like sha, 3 on an unreadable one 319ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 451ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 408ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ appends the auto-route marker on an exact bkit:auto label only 675ms
     ✓ drops the force-build marker from the title subject 369ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 439ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ ignores dev rulesets that require no checks 301ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 421ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 319ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 440ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 913ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 1455ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 1017ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 4559ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 1176ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1806ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 5240ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 3748ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 4220ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 11670ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 13592ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 3491ms
   ✓ post-fix progress includes intermediate commits since the preceding step 11893ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 6931ms
   ✓ only tests pause early on stuck or worse progress 4589ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 1485ms
> [bkit] TRUNCATED HERE — 67 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/install/cloud-env.test.ts (207 tests) 16701ms
   ✓ toolchain install folder (3)
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 506ms
     ✓ worktree lower preserves staged defaults and refuses increases 2166ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1298ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 1047ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 900ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ lower counts this root's index when the caller's GIT_DIR names another repo 1745ms
     ✓ update leaves out an unstaged edit and names it as not counted 1010ms
     ✓ check inside a git repo counts the files on disk and fails below on an unstaged shrink 408ms
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 839ms
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 1480ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 954ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 373ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 3564ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 3146ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 300ms
     ✓ lower counts a staged edit to the rules file 694ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1181ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 449ms
     ✓ invalidates missing corrupt and unsupported progress cache 1062ms
     ✓ contains cache read and write failures as standalone degradation 351ms
     ✓ records an engine-action row and skips the same key + body on a re-run 337ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 381ms
     ✓ counts commits behind origin/dev and the divergence age 555ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 793ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 345ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 443ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1510ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 468ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (138 tests) 16334ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 540ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 366ms
     ✓ follows summary cursors even when the first page is shorter than the limit 442ms
     ✓ reports excluded intervals as unread even when pagination finishes 335ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 424ms
     ✓ reports an unread remainder at the page cap 324ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 331ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 315ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 315ms
     ✓ follows summary cursors even when the first page is shorter than the limit 436ms
     ✓ reports excluded intervals as unread even when pagination finishes 321ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 364ms
     ✓ reports an unread remainder at the page cap 327ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 21693ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 698ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 3268ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 606ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 601ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 576ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 690ms
     ✓ an earlier manager answer whose reason alone names a guard file does not fail the next summary 391ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 513ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 5197ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 560ms
     ✓ an edit guard fix gives FAIL when a line of its test went 1248ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 1830ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 839ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 1686ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 1595ms
     ✓ the summary takes the guard files from the answer's row and not from the question's words 372ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 524ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 468ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1364ms
     ✓ runGit names ENOBUFS when output passes the limit 1045ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 930ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 345ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1059ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 9145ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 478ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1904ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 341ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 4386ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 11638ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 738ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1194ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 436ms
     ✓ challenge gate without --base sizes only the branch's own lines 521ms
   ✓ bkit challenge merge — shared findings integration (18)
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 730ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2120ms
     ✓ a refused dev push is logged, never fails the close 1833ms
     ✓ an unreachable remote is logged, never fails the close 607ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (25 tests) 2247ms
   ✓ retains dotted skill rows from current install bullets and linked Markdown reads 425ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (33 tests) 2743ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1446ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (155 tests) 3432ms
   ✓ cursor cloud agent environment (.bkit/templates/.cursor/environment.json) (1)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 2158ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 337ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 383ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 621ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 380ms
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 2150ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 440ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 372ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 582ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ answers for the cwd, not an inherited GIT_DIR 419ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 316ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 351ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 309ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 2029ms
   ✓ bkit setup protect-main — apply (5)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1427ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 979 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 692 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 681ms
     ✓ passes every rule on a clean head 317ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 343ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > leaves .agents/plugins/bkit/.env.bkit-cloud untouched when antigravity is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 261 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 145 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 1178ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 2528ms
   ✓ tipsBase (4)
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 398ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 398ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 931ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1782ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 1414ms
     ✓ unrendered CJS guardrails templates exit non-zero and emit no allow JSON when run directly 303ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 881ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (20 tests) 942ms
 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 1427ms
   ✓ shared/chats: the only reader (1)
     ✓ no engine or harvest file outside shared/chats.ts names a host's chat-file location 314ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (107 tests) 2279ms
   ✓ SETUP_TIPS — detection (91)
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 316ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-uiq4bD/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-A7MSmg/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-Ni7p9j/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-RU89MV/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-csOmoe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (334 tests) 983ms
stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-eNBIuM/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 851ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1257ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 384ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 518ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (17 tests) 578ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 708ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 308ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 1062ms
   ✓ the unit starter applies both worker limits only when budgeted 310ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 480ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (454 tests) 1696ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 287ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 462ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (14 tests) 1003ms
   ✓ package.json manifest invariants (BAR-138) (14)
     ✓ bkit:generate formats before upgrade and keeps running upgrade when instructions:sync exits non-zero 321ms
     ✓ generate retains lock settings and skips missing Graphify with a notice 363ms
     ✓ bkit:generate runs build after prettier formats .bkit/core so dist stays fresh for bkit:check:dist 303ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 561ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 405ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (39 tests) 560ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 310ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 898ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 355ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 457ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 295ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 410ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 798ms
   ✓ starter section citations (1)
     ✓ every shipped docs/{topic}.md § citation resolves to a starter heading 443ms
 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (109 tests) 268ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 629ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 326ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 327ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 226ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 240ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 638ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 946ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 806ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 264ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 222ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 484ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (31 tests) 192ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 382ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (15 tests) 705ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 155ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 218ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 188ms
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

 ✓ .bkit/core/engine/audits/templates/templates.test.ts (254 tests) 253ms
 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 146ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 199ms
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

 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 110ms
 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 226ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 102ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 381ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 145ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 148ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 107ms
 ✓ .bkit/core/engine/commands/launch.test.ts (48 tests) 129ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 168ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (82 tests) 130ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 130ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 105ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 175ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 352ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 200ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-KnIhUj/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 224ms
(node:87658) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:87658) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 199ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (39 tests) 152ms
(node:88074) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:88074) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:88074) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:88074) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 164ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 144ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 64ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 70ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 172ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 82ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 81ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 67ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 141ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 137ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 91ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

 ✓ .bkit/core/engine/cli.test.ts (154 tests) 146ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (29 tests) 94ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (47 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 36ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 101ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 154ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 63ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 51ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 41ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 51ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798728677704.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798728677708.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798728677710.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798728677721.js — skipping

 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 36ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 36ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 93ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 33ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 126ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 40ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 44ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 35ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 25ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 21ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (26 tests) 39ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 27ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 34ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 34ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 43ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 12ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 10ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 13ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 9ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 10ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 46ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 16ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 8ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 16ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

 Test Files  213 passed (213)
      Tests  11531 passed | 3 skipped (11534)
   Start at  00:39:55
   Duration  686.45s (tests 98%, import 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798727994133-25879-1aeb7fbe257a-mAHVCZ/reports/vitest-30758.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798727994133-25879-1aeb7fbe257a-mAHVCZ/reports/node-30357.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (152.689708ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (149.752667ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (223.562667ms)
✔ changed gate executes selected checks and propagates failures (3410.711167ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (764.886291ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (251.69025ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (181.259125ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (475.725833ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (318.252458ms)
✔ format skips a changed symlink instead of failing on it (1967.941334ms)
✔ format still fails a changed regular file prettier would rewrite (1469.090167ms)
✔ passes the limit args to the node --test stage (1863.371417ms)
✔ a changed workflow or prompt file runs the text ceiling test (199674.918041ms)
✔ a changed or deleted rules master runs the text ceiling test (227.962875ms)
✔ a deleted tracked prompt file runs the text ceiling test (168.398333ms)
✔ a missing ceiling test file fails the named stage when a text path changed (145.821833ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (155.974833ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (160.533583ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (115.133ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2385.06075ms)
✔ prose stage passes on a clean changed covered .md file (2166.971209ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1404.9675ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1711.347541ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (6965.353ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3567.70325ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (4097.508625ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (14.728542ms)
✔ every failing stage writes a JUnit case (6359.60575ms)
✔ the template gate writes a JUnit case for a failing stage without a report (1776.139916ms)
✔ both gates stay green with a folder named like a report in the report folder (948.782167ms)
✔ the gate ends with an error when git's list of tracked files is cut (669.935459ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (624.37825ms)
✔ the gate fails its named stage when git grep's list of tests is cut (939.576125ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (416.441333ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (1365.725959ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (188.646584ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (838.869416ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (402.654958ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (403.050167ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (381.7945ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (504.742292ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (419.150084ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (458.611042ms)
ℹ tests 43
ℹ suites 0
ℹ pass 43
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 245950.2555

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798727994133-25879-1aeb7fbe257a-mAHVCZ/reports/bats-BAusyG tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..46
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 592 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 368 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 378 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 381 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 364 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 365 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 305 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 394 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 400 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 390 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 415 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 372 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 452 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 451 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1423 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 1082 ms
ok 17 says nothing about the network list # in 417 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 49 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 63 ms
ok 20 stub: the response selector is cleared before running its body # in 46 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 59 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 81 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 66 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 44 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 63 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 42 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 105 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 176 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 1195 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 1676 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1035 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 928 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 847 ms
ok 34 refresh drops a file deleted in the index from the build # in 643 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 895 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 534 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 693 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 459 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 308 ms
ok 40 an absent doc is built from the starter # in 239 ms
ok 41 a doc with one marker stops the run and is not written # in 225 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 225 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 227 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 225 ms
ok 45 the sweep prints the summary line the lane greps for # in 853 ms
ok 46 the lane's grep pattern rejects output without the summary line # in 38 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test.ts .bkit/core/engine/commands/workflow/local-dev.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/roadmap.ts .bkit/core/engine/commands/workflow/runs.test.ts .bkit/core/engine/commands/workflow/runs.ts .bkit/core/engine/commands/workflow/step-table.test.ts .bkit/core/engine/commands/workflow/step-table.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/commands/workflow/worktrees.integration.test.ts .bkit/core/engine/commands/workflow/worktrees.test.ts .bkit/core/engine/commands/workflow/worktrees.ts … [bkit] line shortened, 37 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/bkit-design/SKILL.md .agents/plugins/bkit/skills/bkit-plan/SKILL.md .agents/plugins/bkit/skills/bkit-ship/SKILL.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/bkit-design/SKILL.md .agents/skills/bkit-plan/SKILL.md .agents/skills/bkit-ship/SKILL.md .bkit/README.md .bkit/cli.md .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/local-dev-reachability.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/vitest-child-deadline.integration.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/close-squash.integration.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/checks/status-holes.test.ts .bkit/core/engine/checks/status-holes.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/branches-sync.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/gate-rerun.integration.test.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/ledgers.ts .bkit/core/engine/commands/workflow/local-dev.test.ts .bkit/core/engine/commands/workflow/local-dev.ts .bkit/core/engine/commands/workflow/loops.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/roadmap.test.ts .bkit/core/engine/commands/workflow/roadmap.ts .bk … [bkit] line shortened, 1941 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=.bkit/core/workflows/bkit-design.md --glob=.bkit/core/workflows/bkit-plan.md --glob=.bkit/core/workflows/bkit-ship.md --glob=.bkit/templates/docs/testing.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/deployments.md --glob=docs/observability.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 16 files.
passed: true
skipped: null
files: 16

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> bkit ci slop

[bkit-ci] base cbde27b05bb235ffe3a353cdac971dfd338262c2 (cbde27b05bb235ffe3a353cdac971dfd338262c2) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: cbde27b05bb235ffe3a353cdac971dfd338262c2
base: cbde27b05bb235ffe3a353cdac971dfd338262c2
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

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1316-build-takeover-gaps
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 589 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2027-01-01/
Graph has 10567 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 296 community nodes, 1889 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10567 nodes, 29163 edges, 296 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (29164 links total)
Loading existing graph...
Graph: 10567 nodes, 29163 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2027-01-01/
Done - 296 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at ce0a414f4.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .bkit/core/.bkit/README.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/pipeline.md .bkit/core/.bkit/templates.md .bkit/core/.bkit/workflows.md .bkit/instructions.md docs/capabilities.md docs/deployments.md docs/observability.md docs/testing.md

0/10 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 3 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2278 of 6012 lines (195 KB of 519 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
