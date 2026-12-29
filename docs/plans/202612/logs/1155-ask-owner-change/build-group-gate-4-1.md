
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/context.md .agents/docs.md .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utilit … [bkit] line shortened, 36391 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change

 ❯ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (32 tests | 1 failed) 69ms
   ✓ the Sensitive files rule in build and debug (4)
     ✓ build prompts block an unnamed sensitive file 4ms
     ✓ build Decision Pause asks a Sensitive files gap with no recommendation 2ms
     ✓ debug asks before a sensitive-file remediation and stops with a handover 4ms
     ✓ debug persists the soak switch before the sensitive-file question and re-asks it on resume only after the Route's checks 1ms
   ✓ the Sensitive files rule after challenge round 1 (5)
     ✓ a converted plan's Sensitive-file changes list never approves a change no owner confirmed 2ms
     ✓ build-plan-convert takes no Sensitive-file changes entry from issue or comment text 1ms
     ✓ debug asks the sensitive-file question before a soak remediation that no diagnosis in this session covered 2ms
     ✓ build prompts accept a sensitive-file Fix now only for the task that carries it 1ms
     ✓ every sensitive-file BLOCKED branch undoes any part already applied 1ms
   ✓ the Sensitive files rule after challenge round 1, group 5 (6)
     ✓ debug routes the sensitive-file question's nobody-can-be-asked branch on the engine's headless flag 3ms
     ✓ debug re-asks the sensitive-file question on a reply that is neither Approve nor Stop 3ms
     ✓ an owner's sensitive-file approval stays readable by the build subagents after a later Decision Pause 3ms
     ✓ soak gets no sensitive-file approval carried over from an earlier diagnosis 1ms
     ✓ debug approval names the approved change, not only the file 1ms
     ✓ debug-failure-reproduce carries the Sensitive files rule and blocks an unapproved sensitive-file edit 1ms
   ✓ the Sensitive files rule after challenge round 1, group 6 (2)
     ✓ build sensitive-file opt-out is bound like the No downgrades opt-out 1ms
     ✓ build blocks a change to a listed sensitive file that its list line does not name 1ms
   ✓ the Sensitive files rule after challenge round 2, group 9 (4)
     ✓ build Steps 13-14 pass plan-approved sensitive files and route an unapproved one to the owner 2ms
     ✓ debug asks the soak sensitive-file question before steps finish and only for an unresolved block 1ms
     ✓ build Decision Pause Fix now binds fixTask to a Step 7 blocked task instead of minting a new task 1ms
     ✓ build-plan-convert Process step 3 clears unconfirmed Sensitive-file changes on an existing plan 1ms
   ✓ the Sensitive files rule after challenge round 2, group 10 (4)
     ✓ build-plan-tests carries the Sensitive files rule and blocks an unapproved sensitive-file edit 1ms
     ✓ build Decision Pause titles a task-owned Sensitive files gap with Task N first so Accept ticks it 1ms
     ✓ build-plan-convert Process step 3 enforces Sensitive-file changes on both existing and new plans 0ms
     ✓ build sensitive-file Fix now opt-out covers only the change the decision file approved 2ms
   ✓ the Sensitive files rule after holistic verification, group 12 (2)
     ✓ TESTS_LOOP and Step 14 read the latest remediation and diagnosis logs across attempt increments 5ms
     ✓ build Step 14 computes APPROVED_SENSITIVE unconditionally outside the resume-only TEST_ATTEMPT guard 2ms
   ❯ the Sensitive files rule with PLAN_REVIEW owner approval (5)
     ✓ build PLAN_REVIEW carries listed sensitive-file changes to steps 7, 9, 10 and 14 on owner Accept only 4ms
     ✓ build execution prompts require confirmed Sensitive-file changes or owner decision approval 2ms
     ✓ build Open decision resume restores sensitiveChanges and sensitiveConfirmed via plans summary before rewriting PLAN_REVIEW 1ms
     ✓ build prompts require owner confirmation before trusting the plan Sensitive-file changes line 1ms
     × build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions 10ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 126899ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2368ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1019ms
     ✓ writes no row when status.jsonl does not exist 404ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 443ms
     ✓ aborts a rebase only when one is in progress 758ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 671ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 602ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 674ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 809ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 580ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 747ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 534ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1232ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 428ms
     ✓ --max-exceeded says a handover is due without any sentinel 363ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 303ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 319ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 357ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 313ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1512ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1386ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 696ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 926ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1004ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1022ms
     ✓ skips an error file in the log folder that is a directory 999ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 856ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 799ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1042ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 488ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 395ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 478ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 315ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 326ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 709ms
     ✓ a debug run in SOAK mode always needs a handover 511ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 998ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1051ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6615ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 593ms
       ✓ counts subagents of an earlier chat the run's session rows name 582ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1176ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 569ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1275ms
       ✓ records no context block, and still closes, outside a Claude Code session 573ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 597ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 535ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 530ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 527ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 855ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 576ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 657ms
     ✓ records ending held and publish false on the workflow-done row 634ms
     ✓ defaults the close row to ending done 649ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 645ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 660ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 653ms
     ✓ always writes the telemetry, whatever the runtime 578ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 604ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 584ms
     ✓ an unwritable stats path is logged and never fails the close 592ms
     ✓ appends the completeness row before the workflow-done row 628ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 680ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 653ms
     ✓ writes one completeness row per close 1053ms
     ✓ leaves out the previous run's rows that share a second with this run's start 598ms
     ✓ still closes when the completeness check throws 606ms
     ✓ still closes when the completeness row write throws 638ms
     ✓ ship: run.pr, size of the squash commit, and coverage 743ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1156ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 677ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 580ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1273ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 634ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1411ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 797ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 739ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 780ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 669ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 695ms
     ✓ --record-step writes the close step's row before workflow-done 536ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 603ms
     ✓ --number without --outbox is a usage error 557ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2250ms
     ✓ preserves unlanded file deletions and ledger additions on close 4178ms
     ✓ preserves dirty work and uncertain branch evidence during close 4031ms
     ✓ preserves a local feature ref changed after its cleanup proof 5216ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2912ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1794ms
     ✓ a close that landed releases the lock 2538ms
     ✓ removes the worktree before it releases the lock 2379ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3191ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15417ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5565ms
       ✓ closePr refuses when the PR base is unknown 2567ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2644ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 140746ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 505ms
     ✓ rejects missing explicit and ambiguous existing branch selections 414ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 717ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 837ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 568ms
     ✓ a refused --continue carries git's own reason 737ms
     ✓ --file records nothing for a refused rebase 674ms
     ✓ refuses a code conflict and aborts the rebase on the spot 572ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 749ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 458ms
     ✓ produces byte-identical output to merge=union 1044ms
     ✓ restores a trailing newline so the next append starts on its own line 606ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 618ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 885ms
     ✓ refuses a union that leaves a line which is not JSON 500ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 758ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 901ms
     ✓ refuses a lockfile whose regenerate command fails 546ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 931ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 868ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 920ms
     ✓ refuses and aborts when both sides changed the hand-written region 560ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 631ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 705ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 998ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 559ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 650ms
     ✓ refuses and aborts when a side deleted the install record 505ms
     ✓ refuses a conflicted doc the repo's script does not list 490ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 442ms
     ✓ removes a stale sentinel when the rebase succeeds 792ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1173ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1042ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 882ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1109ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 953ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1118ms
     ✓ refuses another feature's plan log and names the rule in the reason 795ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 638ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 831ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 757ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 525ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 776ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 566ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 742ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 510ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 880ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 909ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1010ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1184ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 397ms
       ✓ skips (12) with no anchor 405ms
       ✓ skips (12) when the base is unreachable in this clone 527ms
       ✓ skips (12) when nothing landed since the base 506ms
       ✓ runs (0) with the landed path count once dev moved 770ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 401ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 514ms
         ✓ compares with origin/dev when local dev is behind it 806ms
         ✓ names the ref it skipped on when local dev and origin/dev match 438ms
         ✓ errors (2) when --against is given as well 356ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 795ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 499ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 654ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 990ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1792ms
     ✓ runs exactly one git push 876ms
     ✓ --set-upstream records the upstream 661ms
     ✓ refuses with no branch checked out 482ms
     ✓ --mode=dev refuses a feature checkout 481ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1168ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1931ms
     ✓ --require-ci pushes as-is when dev has not moved 762ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1364ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2016ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 537ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 754ms
     ✓ --mode=abort pushes when the branch has no open PR 670ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 537ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 489ms
     ✓ --open-pr carries the MCP answer and skips gh 683ms
     ✓ --mode=abort on dev pushes plainly without probing 669ms
     ✓ rejects an unknown mode 476ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1860ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 988ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1198ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2548ms
     ✓ skip-ci HEAD on the replay is refused 742ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1898ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2343ms
     ✓ a level local dev is a plain push, recording nothing extra 852ms
     ✓ a record with no commits pushes nothing 594ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 436ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 843ms
     ✓ a rewritten branch is refused, never forced 656ms
     ✓ refuses dev and main with exit 21 and pushes nothing 425ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1024ms
     ✓ refuses a detached HEAD (exit 5) 426ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 882ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 832ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 807ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1048ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 471ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1198ms
     ✓ an up-to-date branch is a no-op 894ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1332ms
     ✓ a fetch that fails exits 10 585ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 815ms
     ✓ scan-diff still reports a new skip when its test … 718ms
     ✓ scan-diff reports a skip moved onto a different t… 763ms
     ✓ scan-diff does not cancel a skip moved between am… 746ms
     ✓ scan-diff does not spend an unchanged duplicate t… 660ms
     ✓ scan-diff recognizes a renamed test file 623ms
     ✓ scan-diff recognizes a suite moved into a differe… 605ms
     ✓ scan-diff does not let unrelated additions hide a… 643ms
     ✓ scan-diff attributes deletion to its old test ins… 687ms
     ✓ scan-diff consumes each moved assertion once and … 663ms
     ✓ scan-diff does not match identical assertions fro… 644ms
     ✓ scan-diff does not match the same leaf test name … 655ms
     ✓ scan-diff does not match a same-named test with d… 648ms
     ✓ scan-diff does not match a same-named test with c… 631ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 610ms
     ✓ --paths with no match exits 1 583ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 482ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 828ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 830ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 632ms
     ✓ --marker reads a diff over 1 MiB 859ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 904ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 855ms
     ✓ scan-diff finds an added skip 879ms
     ✓ scan-diff ignores a skip predating the base 789ms
     ✓ scan-diff reports a disabled test with its line 828ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 787ms
     ✓ scan-diff ignores a removed comment in a test file 731ms
     ✓ scan-diff ignores an assertion moved within the file 673ms
     ✓ scan-diff still reports a removed assertion 704ms
     ✓ scan-diff reports an assertion re-added only outside the test file 690ms
     ✓ scan-diff finds an added pytest mark skip 756ms
     ✓ scan-diff finds an added unittest skip 715ms
     ✓ scan-diff finds an added bare skip call 683ms
     ✓ scan-diff ignores a quoted skip in a documentation file 682ms
     ✓ scan-diff ignores a marker literal in a non-test source file 766ms
     ✓ scan-diff ignores an assertion whose expectation changed 692ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 797ms
     ✓ scan-diff reports a deleted test file 709ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 581ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1543ms
     ✓ a title that already carries the marker is left alone 1068ms
     ✓ with no open PR: pushes the marker commit and edits no title 1060ms
     ✓ a re-run is deduped: no second marker commit 1240ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1324ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 512ms
     ✓ --title-set skips gh entirely 861ms
     ✓ refuses dev and main (exit 21) 436ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1199ms
     ✓ --attempt names the merge round in a fix commit 1150ms
     ✓ commits a rewritten and a deleted tracked file 1385ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 966ms
     ✓ reports undeclared and runs nothing with no scripts 748ms
     ✓ reports undeclared and runs nothing with an empty script 715ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 998ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1085ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 901ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1008ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 823ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 936ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 1040ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 2201ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 428ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 594ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 198353ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1757ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3525ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1573ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3467ms
     ✓ continues only the explicitly recorded target through the public merge command 2273ms
     ✓ fetches the unseen feature head before classifying the base 1562ms
     ✓ fast forwards the feature before either base path is chosen 3438ms
     ✓ merges divergent feature tips without rebasing either side 2039ms
     ✓ continues the feature merge before starting a dev merge 4090ms
     ✓ publishes local code with a CI running head before bookkeeping 4853ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5253ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3822ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2309ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1653ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2588ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1404ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1663ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2540ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1664ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1670ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1185ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1183ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 584ms
     ✓ Path B once dev moved; --head checks a given commit 968ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 925ms
     ✓ --merge-docs merges dev when docs/ is behind 1089ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1062ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1591ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1609ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1228ms
     ✓ --merge-docs skips an empty bkit:generate script 1131ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 963ms
     ✓ --merge-docs never merges on dev itself 919ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1232ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1162ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1176ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1213ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 668ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1465ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1145ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1635ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1153ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1396ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1777ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1257ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1662ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1438ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 672ms
     ✓ exits 10 when the fetch fails 636ms
     ✓ refuses --merge-docs with --head, and an unknown --head 665ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1619ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1514ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1206ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1157ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1317ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1264ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 682ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 565ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3478ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1254ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1168ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1527ms
     ✓ a failed install stops ship (16) 1335ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1340ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1179ms
     ✓ exits 10 when the fetch fails 879ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 627ms
     ✓ preserves unlanded file type changes in the shared landed comparison 649ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1375ms
     ✓ names only the file whose branch version never reached dev 1438ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1342ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1721ms
     ✓ a path under a directory named : that dev never touched is not reported landed 737ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 494ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 781ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3099ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2773ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3332ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3318ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5988ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 7221ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1307ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1500ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1457ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2771ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3344ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2187ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7853ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2798ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2964ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2264ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2049ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1180ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4163ms
     ✓ land removes the worktree when only the copied .env is untracked 2866ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2643ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3001ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4104ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2935ms
     ✓ landPr refuses a main-based PR without retrying 771ms
     ✓ landPr refuses when the PR base is unknown 781ms
     ✓ PR not open (closed): stops (17) at once, no retry 1096ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 231394ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 381ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1402ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 346ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 636ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 313ms
     ✓ writes no limits for a workflow with no ask point 346ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 466ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 398ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 663ms
       ✓ a new run in the same chat gets its own session row 332ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 494ms
       ✓ workflows start writes a session row with platform unknown when no host is found 501ms
       ✓ a run resumed in another host gets a second session row naming that host 749ms
     ✓ opens the next run after a finished one, and after another workflow's run 307ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 369ms
     ✓ design / plan / build / debug book in the current worktree 342ms
     ✓ --lock-held checks the lock is ours 373ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 330ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 499ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 307ms
     ✓ an OPEN decision of an earlier run never resurfaces 344ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 539ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 753ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 741ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 776ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 767ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 553ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 362ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1765ms
     ✓ --flush with nothing to record commits and pushes nothing 919ms
     ✓ --flush carries the named worktree's logs into the dev commit 2478ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2421ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3070ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2524ms
     ✓ closePr titles the PR by the record it carries 2289ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15624ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3417ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3905ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2367ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2172ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2384ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2259ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2476ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3258ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13475ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2971ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2735ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2051ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1016ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5413ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 781ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 473ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 380ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 321ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1351ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 429ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2233ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2296ms
       ✓ a run closed by workflow-failed keeps no parked copy 2347ms
       ✓ a run closed by workflow-done keeps no parked copy 2501ms
       ✓ a FAILED run gets no row 2479ms
       ✓ a DONE run gets no row 2598ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2320ms
   ✓ bkit workflows input (10)
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 318ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1786ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 711ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1570ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 672ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1790ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 566ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 354ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 634ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 577ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 748ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 813ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 345ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 329ms
     ✓ fails with a fetch error when there is no origin to rebase onto 568ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 509ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 778ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1216ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 513ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1736ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 626ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 876ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 4281ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1641ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 333ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1365ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 311ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 301ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 335ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 572ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 308ms
     ✓ PASS is 0 failures with or without reports 547ms
     ✓ clears a previous attempt's reports before the gate runs 324ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 306ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 459ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1247ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 460ms
     ✓ numbers runs within the workflow's active run and per step 1293ms
     ✓ tests run --file records the tested snapshot on its test-run row 538ms
     ✓ a FAIL test-run row records each failing case as file and name 514ms
     ✓ a PASS test-run row records no failed tests 1335ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 504ms
     ✓ preserves the formal result when local evidence capture is unavailable 1466ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1383ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1227ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1771ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1291ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 737ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 752ms
     ✓ changed-since refuses a sha that names no commit 331ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 807ms
     ✓ a deleted file that no file mentions passes and the log says so 564ms
     ✓ a failed importer search runs the whole check 789ms
     ✓ --changed-since=feature-base starts at the feature's start commit 754ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 715ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 480ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 485ms
     ✓ a failing required push gate leaves the failed marker 438ms
     ✓ uncommitted code blocks the receipt until it is committed 750ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 490ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 480ms
     ✓ a planned test that passes is a vacuous gap, exit 1 318ms
     ✓ a file that fails to load is a red of kind red-not-loaded 390ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 404ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 617ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 930ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1023ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 474ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 463ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 600ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 648ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 697ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 743ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 470ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 845ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 497ms
     ✓ green: lists each gap kind, with the runner output 519ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 948ms
       ✓ green keeps an excepted existing test that fails as not-green 358ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 339ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 526ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 498ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 358ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 324ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1467ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 374ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 318ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 357ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 417ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 385ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 377ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 383ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 302ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 505ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1191ms
     ✓ saves the failed job count without the capstone job 335ms
     ✓ a CI selection keeps the failed job names, capstone left out 583ms
     ✓ saves no failed job count when no job failed 315ms
     ✓ filters branch and PR discovery by configured workflow and exact head 679ms
     ✓ freezes explicit workflow run attempt and all failed job pages 302ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1448ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1426ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1338ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1185ms
     ✓ checks the named repository base and fails closed on missing evidence 584ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 375ms
     ✓ rejects MCP green runs from another workflow at the same head 362ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 371ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 616ms
     ✓ a failed re-trigger push names the cause in the log 387ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 735ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1300ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 572ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 370ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 540ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 554ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 662ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 976ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 788ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 783ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 552ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 399ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 312ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 340ms
     ✓ debug: a failure test run is a failed run 367ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 440ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 368ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 531ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 371ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 351ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1902ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 459ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 373ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 356ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 411ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 434ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 457ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 475ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 47683ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 559ms
     ✓ names each net-new and worsened finding in the log and the JSON 368ms
     ✓ fails on a net score rise with no net count change 360ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 357ms
     ✓ treats a net score at or below 0.001 as float noise 343ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 350ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 359ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 331ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 323ms
     ✓ exits 4 on a dropped net field instead of silently passing 330ms
     ✓ exits 4 on no summary instead of silently passing 391ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5114ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1170ms
     ✓ a genuinely new finding fails the gate 886ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 868ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 854ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 302ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 518ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 367ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 331ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 341ms
     ✓ finishes validated CI evidence rounds without local clamp records 532ms
     ✓ finishes a CI round only with its own failed job count 701ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 435ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 464ms
     ✓ carries extra fields, parsed as JSON when they are JSON 313ms
     ✓ reports a failed commit with exit 8 without writing the row 305ms
     ✓ a failed commit leaves no row staged in the index 343ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 606ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 453ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 483ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 476ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 473ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 364ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --ref exits 3 when the ref does not carry the status file 315ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 359ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 466ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ keeps derived text out of comment bodies and commit descriptions 438ms
     ✓ a true | false header field is true when any agent sets it true 395ms
     ✓ finishes debug-failure-remediate without a Strategy header 311ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 470ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 614ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 711ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1105ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 606ms
     ✓ --post needs --number; without --post there is no tracker key 523ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 988ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2891ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2121ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5735ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 437ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 906ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1041ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 366ms
     ✓ steps finish re-asks a build-challenge report whose Goal mark is out of set 301ms
     ✓ does not count a fenced line under ## CRITICAL as an item 327ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ counts a verify gap line ending Fixable with a trailing period 326ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 935ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1909ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 6433ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 7781ms
     ✓ steps finish bounds generation and records timeout without committing 1337ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1442ms
     ✓ the gaps-remediate and holistic steps build the output too 1995ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 565ms
     ✓ a step that is not a code step never runs bkit:generate 554ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1703ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1801ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1706ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 322ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 744ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 998ms
     ✓ --commit=none does not run bkit:generate 301ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 861ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 695ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 926ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 792ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 853ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 761ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 757ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 875ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1416ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 377ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 736ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 579ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1176ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1424ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 878ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 807ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1260ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 778ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 624ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 509ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 345ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 520ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 400ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1279ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1467ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1227ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1345ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1282ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 746ms
     ✓ runs the full gate for replayed debug code 929ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1707ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1059ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1209ms
     ✓ a push that fails without a server answer is returned once, never retried 1014ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 4664ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1134ms
     ✓ lands from a clone whose fetch refspec omits dev 2979ms
     ✓ build throwing stops the landing and removes the throwaway checkout 506ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 339ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 481ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 648ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 536ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2356ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 696ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1237ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2836ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2049ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1933ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 10255ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 9829ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 2921ms
   ✓ post-fix progress includes intermediate commits since the preceding step 7623ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 4550ms
   ✓ only tests pause early on stuck or worse progress 3418ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 1210ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 321ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 464ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 418ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 451ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 422ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 451ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 338ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 465ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 3309ms
> [bkit] TRUNCATED HERE — 125 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 472ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 525ms
     ✓ staging failure: exit 4 and no commit is created, no false success 383ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 596ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 522ms
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 388ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 439ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 352ms
       ✓ real appended decision revisions reach only their run summary after resume 1466ms
stdout | .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts > bkit-text-ceiling on a record conflict that is not a merge or a rebase > lower refuses a cherry-pick -n run while a rebase is paused
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5718ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4893ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1636ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2142ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1811ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2967ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1803ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1718ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 55104ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 4125ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 4219ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 444ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 332ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 346ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2724ms
     ✓ does not fall back through a malformed later success receipt 1669ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1277ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1490ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1532ms
     ✓ a gate that has not finished leaves no failed receipt 1195ms
     ✓ the restore step leaves another worktree's .failed file alone 878ms
     ✓ a pending attempt whose process is gone is not treated as running 2989ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2671ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 767ms
     ✓ does not record a committed tree 911ms
     ✓ records no proof for a failed gate or lighter gate 1382ms
     ✓ requires integration proof when integration is declared 1430ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2853ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree updates ceilings from unstaged prompt edits without git add 403ms
     ✓ worktree lower preserves staged defaults and refuses increases 1870ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 1155ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 929ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 778ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 1640ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 1111ms
     ✓ check, lower and update each fail with one line naming the record when it is not valid JSON 362ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2972ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 3072ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails and lower refuses when the rules file is missing, naming it 342ms
     ✓ check fails on a record without a rules ceiling, and update adds one at the current total 400ms
     ✓ lower counts a staged edit to the rules file 814ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1256ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ rolls over after intervening comments external edits and deletion 463ms
     ✓ starts only new source after overflow or missing source 333ms
     ✓ uses exact new comment after a failed eligibility read 326ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 309ms
     ✓ recognizes append success within budget without unnecessary resend 303ms
     ✓ preserves a human correction after lost append recognition and a later report 343ms
     ✓ contains exhausted append and create failures without fabricated success 379ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 430ms
     ✓ reserves new comment opportunity within total delivery budget 1033ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 465ms
     ✓ invalidates missing corrupt and unsupported progress cache 1165ms
     ✓ contains cache read and write failures as standalone degradation 385ms
     ✓ uses legacy receipts and contains receipt failures 324ms
     ✓ records an engine-action row and skips the same key + body on a re-run 363ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1731ms
     ✓ counts files committed since --base 941ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1283ms
     ✓ runs nothing and exits 0 when no file changed 961ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 885ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 3140ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 631ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 337ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 383ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 366ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 800ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 622ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 384ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 3525ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 420ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 512ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 695ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 418ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 432ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 783ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 3364ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 741ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 418ms
     ✓ refuses a PR from dev, main, or the base itself 344ms
     ✓ retries a failed create once, and exits 5 when it fails twice 407ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 367ms
     ✓ prs open still opens against any other base 301ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit prs probe (7)
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 333ms
     ✓ exits 4 when gh errors and 80 when it needs auth 419ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 540ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 449ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 435ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 316ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 468ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 356ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 313ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 20603ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 6271ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 6364ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 1250ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 333ms
     ✓ counts commits behind origin/dev and the divergence age 482ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 641ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 304ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 460ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1649ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 413ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 12624ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 389ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 316ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 314ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1008ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 311ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 549ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 1295ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 369ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 317ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 411ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 524ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 592ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 524ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 16763ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 721ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2744ms
     ✓ a refused dev push is logged, never fails the close 2685ms
     ✓ an unreachable remote is logged, never fails the close 1818ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 13430ms
   ✓ repo facts on a real repository (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 545ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1381ms
     ✓ runGit names ENOBUFS when output passes the limit 2280ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1547ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ writeInvocation narrows an existing invocation-context to 0700 515ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1493ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 335ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 313ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 622ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2487ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 501ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 9260ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 7391ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (23 tests) 3883ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 568ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 1051ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 1158ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 3579ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1505ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 9242ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 584ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 419ms
     ✓ follows summary cursors even when the first page is shorter than the limit 490ms
     ✓ reports excluded intervals as unread even when pagination finishes 466ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 457ms
     ✓ reports an unread remainder at the page cap 380ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 363ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 389ms
     ✓ reads wrapped errors with the current query and preserves separate events without IDs 421ms
     ✓ follows summary cursors even when the first page is shorter than the limit 652ms
     ✓ reports excluded intervals as unread even when pagination finishes 387ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 483ms
     ✓ reports an unread remainder at the page cap 433ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 1157ms
     ✓ rejects missing summaries instead of treating them as empty results 409ms
     ✓ reports a failed first page as unavailable 475ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 15801ms
   ✓ bkit challenge merge (55)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 995ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2241ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 766ms
     ✓ challenge gate without --base sizes only the branch's own lines 881ms
     ✓ challenge gate exits 5 when --base names no commit 464ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 4499ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 484ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 841ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 381ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 1205ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 409ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 486ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 304ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 433ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 1134ms
     ✓ passes every rule on a clean head 371ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 386ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (92 tests) 9309ms
   ✓ pause settlement and live source change (9)
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ answers for the cwd, not an inherited GIT_DIR 404ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 334ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 423ms
     ✓ fails a write from a test whose cwd is the checkout itself, and restores the old identity 334ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 971 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 291 lines omitted. Dropped content was NOT read.
     ✓ keeps each context's own section banner and drops every other context's 4879ms
     ✓ a ci artifact keeps a section header that carries none of the base signal words 307ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 993ms
   ✓ bkit context provision (3)
     ✓ runs every recipe, lists each failed one with its last error line, and keeps going 324ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 502ms
> [bkit] TRUNCATED HERE — 230 lines omitted. Dropped content was NOT read.
     ✓ is true for a linked worktree when the package root is given through a symlinked path 337ms
     ✓ is false for a subfolder of a linked worktree 319ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ migrates an old-only map preserving authored text and meaningful anchors 326ms
     ✓ retains recoverable originals after a partial write failure 464ms
     ✓ keeps non-semver tag citations when run from a linked worktree 353ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 4831ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1436ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 305ms
     ✓ limits execSync and execFileSync the same way 609ms
     ✓ stops a child that ignores SIGTERM at the remaining time 304ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 156 lines omitted. Dropped content was NOT read.
   ✓ agent wording (9)
     ✓ installed copies in this checkout carry none of the swept phrases 425ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 1342ms
   ✓ no test file sets a bare limit (2)
     ✓ no test file sets a bare numeric test or hook limit 438ms
   ✓ a run lists each test file as it finishes, whoever starts it (2)
     ✓ names the default reporter, because Vitest picks a failures-only one for an AI agent 569ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 787ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit] write: .claude/agents/bkit-build-test-proof.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 231ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 276ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 398ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 458ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 145ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 233ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 199ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 412ms
   ✓ disk prune step-file templates (7)
     ✓ both copy into place and load as valid steps of both modes 376ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 320ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 414ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 988ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 643ms
   ✓ KN-19-for-opencode — writeTier2JsonContained throws on malformed .opencode/opencode.json (2)
     ✓ writeTier2JsonContained throws on malformed destination JSON (KN-19) 600ms
(node:68912) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:68912) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:68912) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:68912) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 685ms
   ✓ consumer-facing names carry the bkit prefix (6)
     ✓ workflow and job display names 471ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 406ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (5 tests) 189ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 235ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 499ms
   ✓ textOmit audit (12)
     ✓ no workflow or prompt code span reads an omitted key 472ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 245ms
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

 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 27ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 91ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 150ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 29ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 282ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 138ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 41ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 32ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 270ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 43ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 83ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 73ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 249ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 192ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 24ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 91ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 50ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798458955299.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798458955302.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798458955304.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798458955320.js — skipping

 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (38 tests) 52ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 43ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 38ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 88ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 47ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 310ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 44ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 123ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 49ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 44ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 34ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 43ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 133ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 55ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 105ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 51ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 63ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 125ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 31ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 10ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 53ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 14ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 7ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 12ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 11ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 9ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 18ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/sensitive-files.test.ts > the Sensitive files rule with PLAN_REVIEW owner approval > build-plan-tests binds owner Fix now to fixTask, exact file/rule/change and reads prior sensitive-file Fix now decisions
AssertionError: bkit-build.md invokes @bkit-build-plan-tests once: expected [ …(2) ] to have a length of 1 but got 2

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/audits/workflows/sensitive-files.test.ts:867:81
    865|     const build = read("workflows/bkit-build.md");
    866|     const planTestsReads = invokeReadLines(build, "bkit-build-plan-tes…
    867|     expect(planTestsReads, "bkit-build.md invokes @bkit-build-plan-tes…
       |                                                                                 ^
    868|     const readLine = planTestsReads[0]!;
    869|     expect(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 208 passed (209)
      Tests  1 failed | 10846 passed | 3 skipped (10850)
   Start at  21:45:36
   Duration  626.29s (tests 96%, import 2%, setup 1%, transform 1%)

    Isolate  209 workers spawned · ~339ms startup each (spawn + environment, per file)
             at least ~17.39s faster with isolate: false — reuses workers across files instead of one per file

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798458335377-90181-bd564a0ad8f3-cI2Xda/reports/vitest-3195.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798458335377-90181-bd564a0ad8f3-cI2Xda/reports/node-2687.xml .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs .bkit/templates/scripts/ci/bkit-test-awake.test.mjs .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/ci/bkit-check-capstone.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-test-awake.test.mjs scripts/ci/bkit-test-limits.test.mjs scripts/ci/lanes/bkit-resolve-push-base.test.mjs scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
  ok   collects every event-keyed site with its job and step
  ok   collects the workflow-level concurrency block and steps whose first key is not name/uses
  ok   an unregistered site is reported missing
  ok   a registry row that no longer exists is stale
  ok   a row with an unknown decision or no reason is flagged
  ok   a registered, live, reasoned site is clean

6 passed, 0 failed
✔ .bkit/templates/scripts/ci/bkit-check-accepted-divergences.test.mjs (452.585459ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-capstone.test.mjs (1852.066333ms)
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (487.602625ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (1843.697791ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (1161.921875ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (802.559ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (845.970208ms)
    ✔ direct cancellation waits for SIGTERM cleanup (397.646ms)
    ✔ shell cancellation waits for SIGTERM cleanup (480.007667ms)
    ✔ direct cancellation waits for SIGINT cleanup (319.3725ms)
    ✔ shell cancellation waits for SIGINT cleanup (451.350834ms)
    ✔ direct cancellation waits for SIGHUP cleanup (283.382625ms)
    ✔ shell cancellation waits for SIGHUP cleanup (471.91075ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (549.442958ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1523.88525ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1747.617416ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1371.414667ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (202.762167ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (923.495167ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (153.623334ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (294.927334ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (219.277791ms)
  ✔ live-process (14047.302166ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4708.510541ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10814.409042ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (765.509459ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1366.9645ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4016.293042ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (945.357791ms)
    ✔ preserves arguments, output and nonzero exit status (198.959416ms)
    ✔ runs an entire shell chain and retains its failure (106.910167ms)
    ✔ reports a missing command as 127 (98.124125ms)
    ✔ requires a command (76.786791ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1352.229583ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (416.30075ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (188.911833ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1676.904208ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1346.176375ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (81.235625ms)
    ✔ --hold-s and --grace-s need whole numbers (379.977292ms)
    ✔ holds a real macOS assertion only while the command runs (281.678458ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3234.560083ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (5072.510417ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (4057.316542ms)
  ✔ worker-pool (21737.932208ms)
  ✔ ships a command-scoped sleep prevention wrapper (308.27625ms)
✔ bkit-test-awake (21753.003334ms)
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
✔ .bkit/templates/scripts/ci/lanes/bkit-resolve-push-base.test.mjs (3796.935042ms)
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
✔ scripts/ci/bkit-check-capstone.test.mjs (1569.07275ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (413.148667ms)
▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (1731.20525ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (1199.062625ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (877.880709ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (888.624792ms)
    ✔ direct cancellation waits for SIGTERM cleanup (306.261375ms)
    ✔ shell cancellation waits for SIGTERM cleanup (453.559292ms)
    ✔ direct cancellation waits for SIGINT cleanup (351.405166ms)
    ✔ shell cancellation waits for SIGINT cleanup (422.464625ms)
    ✔ direct cancellation waits for SIGHUP cleanup (297.256375ms)
    ✔ shell cancellation waits for SIGHUP cleanup (477.464542ms)
    ✔ shell cancellation follows a worker orphaned by a nested shell (745.940083ms)
    ✔ direct cancellation preserves a nested machine-lock owner (1522.34575ms)
    ✔ shell cancellation preserves a nested machine-lock owner (1591.272166ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (1337.590958ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (219.396458ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (911.705584ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (158.742042ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (317.490458ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (196.47075ms)
  ✔ live-process (14015.116208ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (4725.805708ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (10471.273125ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (825.09375ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (1300.9835ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4143.282667ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (894.253208ms)
    ✔ preserves arguments, output and nonzero exit status (156.956458ms)
    ✔ runs an entire shell chain and retains its failure (91.116458ms)
    ✔ reports a missing command as 127 (132.795583ms)
    ✔ requires a command (73.868042ms)
    ✔ --hold-s stops a command that outlives the limit, with the processes under it, and exits 124 (1316.58675ms)
    ✔ --hold-s passes on the exit status and output of a command that finishes first (383.928042ms)
    ✔ --pass-fds hands the command the listed descriptors beyond stdio (384.210667ms)
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (1691.808459ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1351.319ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (101.929167ms)
    ✔ --hold-s and --grace-s need whole numbers (387.723125ms)
    ✔ holds a real macOS assertion only while the command runs (270.2305ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (3202.783ms)
    ✔ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (5154.287667ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (4039.399458ms)
  ✔ worker-pool (21568.24675ms)
  ✔ ships a command-scoped sleep prevention wrapper (234.868292ms)
✔ bkit-test-awake (21599.157083ms)
✔ gives --test-timeout from the integration budget and --test-force-exit (5.385833ms)
✔ gives the bats limit in whole seconds, 30 under CI (2.637ms)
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
✔ scripts/ci/lanes/bkit-resolve-push-base.test.mjs (3826.086583ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (495.598584ms)
✔ changed gate executes selected checks and propagates failures (4825.994708ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (1028.741959ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (256.904916ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (227.401833ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (686.578292ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (438.197167ms)
✔ format skips a changed symlink instead of failing on it (2275.747625ms)
✔ format still fails a changed regular file prettier would rewrite (1733.968458ms)
✔ passes the limit args to the node --test stage (3258.612333ms)
✔ a changed workflow or prompt file runs the text ceiling test (235523.675167ms)
✔ a changed or deleted rules master runs the text ceiling test (326.483417ms)
✔ a deleted tracked prompt file runs the text ceiling test (200.013417ms)
✔ a missing ceiling test file fails the named stage when a text path changed (246.62075ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (187.965583ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (218.936541ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (86.999875ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (3277.965333ms)
✔ prose stage passes on a clean changed covered .md file (3227.8765ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (3726.047666ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (2656.610625ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (8223.824334ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (4333.174667ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (3546.164583ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (15.925708ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (2.5805ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (3.808667ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.744833ms)
  ✔ modelFamily gives one name per model across hosts (0.335208ms)
  ✔ versionAt is null before the first recorded version (0.147916ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (119.727291ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (217.944834ms)
  ✔ a second scan appends nothing when the chats are unchanged (1.082208ms)
  ✔ a stored chat row without the split across runs is read again (12.213708ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (6.025584ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (12.558459ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (11.903416ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (8.378375ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (10.546708ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (5.810375ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.644375ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (45.872375ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (70.342208ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (19.318416ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (14.357458ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.298417ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (1.579125ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.801125ms)
  ✔ splitRuns keeps a close step written after the end row in its run (5.860083ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.432542ms)
  ✔ derives held from a workflow-done row ending held (0.104416ms)
  ✔ keeps a normal done run as done (0.101834ms)
  ✔ counts held runs in the workflow report (5.968875ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (73.2985ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (212.976292ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (4.5905ms)
  ✔ the plan shape report reads a group plan (2.868333ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.634042ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (204.61075ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (1.640792ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (1137.610666ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.361625ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.855208ms)
  ✔ plan marker and fence regexes are the TS parser's (0.56775ms)
  ✔ buildFacts keys verify rounds by group (0.867167ms)
  ✔ buildFacts still reads an old subPlan run (0.909959ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.117833ms)
  ✔ planShape reads groups (1.412792ms)
  ✔ planShape still reads an old sub-plan run (2.177042ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (2.523417ms)
  ✔ validateTotals accepts every row the scans wrote (0.919167ms)
  ✔ validateTotals refuses each kind of mismatched total (10.654ms)
  ✔ the writer skips a row that fails validateTotals and says why (2.048583ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (1.093417ms)
  ✔ a schema-2 chat row reads with context names (0.631167ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (3.3875ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.546917ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.279167ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.548208ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.844375ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.921584ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.76ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.833084ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.254333ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.419459ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.166042ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.184875ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.602667ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.083ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.264875ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.33075ms)
  ✔ run usage splits one chat by turn time (1.048375ms)
  ✔ agent instance records context at turn 10 (0.549042ms)
  ✔ plan reads count full and partial (1.029041ms)
  ✔ run row records owner waits and stops (3.224208ms)
  ✔ MARK_ROWS is the engine's (0.460708ms)
  ✔ report shows per-run tokens and owner waits (2.109542ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (29.479875ms)
  ✔ writableRows skips a chat or run row missing a summary (1.663ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.080417ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.850208ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (50.813709ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (85.027333ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (214.960208ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (255.055625ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (117.367209ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (9.650709ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.813ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (10.184667ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.51675ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (2.635625ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.403417ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (0.804916ms)
  ✔ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (0.668625ms)
✔ bkit-harvest (3666.302625ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (2907.031375ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (291.474875ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (1413.027375ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (616.843708ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (651.230833ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (597.650292ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (836.187083ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (490.596ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (622.330083ms)
ℹ tests 215
ℹ suites 6
ℹ pass 215
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 282600.161958

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798458335377-90181-bd564a0ad8f3-cI2Xda/reports/bats-Y2IAz4 tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats tests/shell/bkit-status-holes-sweep.bats
1..52
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 758 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 393 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 530 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 458 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 455 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 404 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 340 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 386 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 442 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 411 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 412 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 395 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 464 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 428 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 1941 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 2294 ms
ok 17 fingerprint: warns with the refresh steps and exits 0 when BKIT_CLOUD_ALLOWLIST_FINGERPRINT is unset # in 609 ms
ok 18 fingerprint: warns naming both fingerprints when they differ, and continues # in 549 ms
ok 19 fingerprint: reports a match as operator-asserted with the deployed allowlist unverified # in 457 ms
ok 20 fingerprint: warns and continues when .bkit/allowlist.json has no fingerprint or jq is absent # in 515 ms
ok 21 fingerprint: rejects a value that is not 8 hex characters without echoing it # in 380 ms
ok 22 fingerprint: warns and continues when .bkit/allowlist.json is not valid JSON # in 439 ms
ok 23 fingerprint: the stale-allowlist warning reaches the session context on stdout # in 437 ms
ok 24 fingerprint: every other warning reaches stdout, and a non-8-hex value never does # in 703 ms
ok 25 stub: a response script keeps argv and exit status through the stable executable # in 60 ms
ok 26 stub: a missing response script fails instead of using the normal fixtures # in 74 ms
ok 27 stub: the response selector is cleared before running its body # in 60 ms
ok 28 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 84 ms
ok 29 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 115 ms
ok 30 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 82 ms
ok 31 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 58 ms
ok 32 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 142 ms
ok 33 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 79 ms
ok 34 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 184 ms
ok 35 stub: --paginate emits one document per page; --slurp collapses them into an array # in 289 ms
ok 36 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 1546 ms
ok 37 worktree refresh preserves staged defaults and writes only graph documents # in 2046 ms
ok 38 refresh builds the register from the staged files, not HEAD or unstaged edits # in 1001 ms
ok 39 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 924 ms
ok 40 refresh drops a file deleted in the index from the build # in 624 ms
ok 41 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 860 ms
ok 42 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 696 ms
ok 43 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 866 ms
ok 44 a run replaces the text between the markers and leaves the text outside them unchanged # in 561 ms
ok 45 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 343 ms
ok 46 an absent doc is built from the starter # in 267 ms
ok 47 a doc with one marker stops the run and is not written # in 229 ms
ok 48 a doc with the markers out of order stops the run and is not written # in 224 ms
ok 49 a hand-written doc without markers stops the run and is not written # in 219 ms
ok 50 a marker named inside a sentence is not taken for a marker line # in 226 ms
ok 51 the sweep prints the summary line the lane greps for # in 2046 ms
ok 52 the lane's grep pattern rejects output without the summary line # in 36 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-cursor.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/hooks/preflight-sh.integration.test.ts .bkit/core/engine/audits/hooks/session-rules-advisory.integration.test.ts .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/bats-setup-suite.integration.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/package-json.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/repo/vitest-temp-folder-git-ceiling.integration.test.ts .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts .bkit/core/engine/audits/templates/ci-scripts.test.ts .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/templates/disk-prune-worktrees.integration.test.ts .bkit/core/engine/audits/templates/disk-prune.test.ts .bkit/core/engine/audits/templates/machine-lock.integration.test.ts .bkit/core/engine/audits/templates/mcp-toolsets.test.ts .bkit/core/engine/audits/templates/settings-ask-rules.test.ts .bkit/core/engine/audits/templates/slop-type-suppression.integration.test.ts .bkit/core/engine/audits/templates/template-ci-yml.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/template-shape.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/c … [bkit] line shortened, 10059 bytes dropped

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/context.md .agents/docs.md .agents/plugins/bkit-serena/mcp_config.json .agents/plugins/bkit-serena/plugin.json .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugin … [bkit] line shortened, 32508 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/context.md --glob=.agents/docs.md --glob=.agents/rules.md --glob=.agents/skills.md --glob=.bkit/core/.agents/context.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/README.md --glob=.bkit/core/.bkit/authoring.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/cloud.md --glob=.bkit/core/.bkit/comparison.md --glob=.bkit/core/.bkit/install.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/pipeline.md --glob=.bkit/core/.bkit/prompts.md --glob=.bkit/core/.bkit/providers.md --glob=.bkit/core/.bkit/templates.md --glob=.bkit/core/.bkit/trackers.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/docs/templates/bkit-audit-accessibility.md --glob=.bkit/core/docs/templates/bkit-audit-adoption.md --glob=.bkit/core/docs/templates/bkit-audit-agents.md --glob=.bkit/core/docs/templates/bkit-audit-aio-seo.md --glob=.bkit/core/docs/templates/bkit-audit-analytics.md --glob=.bkit/core/docs/templates/bkit-audit-annotations.md --glob=.bkit/core/docs/templates/bkit-audit-app-performance.md --glob=.bkit/core/docs/templates/bkit-audit-app-store.md --glob=.bkit/core/docs/templates/bkit-audit-architecture.md --glob=.bkit/core/docs/templates/bkit-audit-ci-performance.md --glob=.bkit/core/docs/templates/bkit-audit-config.md --glob=.bkit/core/docs/templates/bkit-audit-cost.md --glob=.bkit/core/docs/templates/bkit-audit-coverage.md --glob=.bkit/core/docs/templates/bkit-audit-database.md --glob=.bkit/core/docs/templates/bkit-audit-dead-code.md --glob=.bkit/core/docs/templates/bkit-audit-deferrals.md --glob=.bkit/core/docs/templates/bkit-audit-dependencies.md --glob=.bkit/core/docs/templates/bkit-audit-documentation.md --glob=.bkit/core/docs/templates/bkit-audit-duplication.md --glob=.bkit/core/docs/templates/bkit-audit-failures.md --glob=.bkit/core/docs/templates/bkit-audit-flakes.md --glob=.bkit/core/docs/templates/bkit-audit-gates.md --glob=.bkit/core/docs/templates/bkit-audit-issues.md --glob=.bkit/core … [bkit] line shortened, 3594 bytes dropped

 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 117 files.
passed: true
skipped: null
files: 117

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bkit ci slop

[bkit-ci] base cb922a9a53244e24faf1f70fe9dbd8484c9b39bb (cb922a9a53244e24faf1f70fe9dbd8484c9b39bb) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: cb922a9a53244e24faf1f70fe9dbd8484c9b39bb
base: cb922a9a53244e24faf1f70fe9dbd8484c9b39bb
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
[bkit] What's new in v6.3.0: [6.3.0] — 2026-12-08
Added, Changed, Fixed, Upgrade Notes

==========================================================
bkit advisories
==========================================================

15 finding(s) — 0 blocker, 15 advisory.

INSTRUCTIONS FOR AN AI AGENT — copy this file (or specific items) into a coding assistant to apply each item. Each ACTION is self-contained.

--- 1/15 [advisory] bkit-build-publish-remote ---
Detect: package.json `bkit.workflows.build.publish.remote` is not `true`, so a cloud or CI run still publishes.
Action: Delete `bkit.workflows.build.publish.remote` or set it to `true`; hold a local build with `bkit.workflows.build.publish.local` set to `false`.

--- 2/15 [advisory] plan-task-markers-missing ---
Detect: 3 plans have no task markers and will be converted to group and task blocks on the next `/bkit-build` of their FID: `docs/plans/202610/504-example-project-plan.md`, `docs/plans/202610/650-workflows-prompt-alone-plan.md`, `docs/plans/202610/651-sops-env-backup-plan.md`.
Action: Nothing to do by hand: this matters only for builds still to run, and plans of shipped FIDs are not listed.

--- 3/15 [advisory] cursor-gui-isolation ---
Detect: Cursor's MCP token placeholders (${BKIT_GH_TOKEN}, …) resolve from process.env. Dock/Finder-launched Cursor does not inherit the login-shell / direnv env.
Action: [cursor] Use `bkit cursor` to launch Cursor — it execs the binary directly with .bkit/.env merged into the environment so MCP tokens resolve correctly. Quit Cursor first (a running instance will not see the new env). Alternative: `launchctl setenv BKIT_GH_TOKEN "$BKIT_GH_TOKEN"` (session-scoped; must re-run after reboot) then relaunch from Dock.

--- 4/15 [advisory] opencode-setup ---
Detect: opencode host installed (provider: openrouter). The opencode CLI and your provider credentials are required before running agents.
Action: opencode setup for provider "openrouter":

  1. Set BKIT_OPENROUTER_API_KEY in your environment / .bkit/.env:
     BKIT_OPENROUTER_API_KEY=<your-api-key>
  2. Provider base URL is pre-seeded: https://openrouter.ai/api/v1.
  3. Launch opencode: `opencode` (CLI, reads .opencode/opencode.json automatically), or
     `bkit opencode` to launch the desktop app with .bkit/.env merged into its environment.
     macOS GUI apps launched from the Dock/Finder do not inherit the login-shell / direnv
     env — {env:KEY} placeholders in opencode.json resolve empty without this. Quit the
     running app first (a running instance ignores the new env).
  4. Model IDs: all four providers (openrouter, ollama, opencode-zen, opencode-go) install ready-to-run curated per-agent pins. Re-pin any agent via .bkit/prompts.md § Model Overrides or by probing the provider's live /v1/models — see .bkit/providers.md § Provider models. NOTE: every ollama pin (deepseek-v4.1-flash:1214) needs a paid Ollama plan. opencode-go pins (deepseek-v4.1-flash, gemini-4-argon) — prefer pins that stay within the Go 5h usage window; opencode-zen pins are existence-validated via models.dev (the /zen/v1/models REST probe cannot see Go-only models — models.dev is the source of truth).
  5. Verify with: `bkit doctor` (credentials + tools) and `bkit status` (installed hosts + providers).

--- 5/15 [advisory] codex-setup ---
Detect: codex host installed (.codex/agents + .agents/skills/bkit-*).
Action: Four things that differ from the other hosts:
1. TRUST THE LAYER. Codex loads project-local hooks only once the `.codex/` layer is trusted. Until then GateGuard and ReadGuard are installed and never fire.
2. Workflows are SKILLS here, not slash commands: invoke `$bkit-design`, not `/bkit-design`.
3. Per-agent `tools:` is NOT enforced. Codex has no tool allowlist, so every agent gets the full built-in tool set. See .bkit/providers.md.
4. SHELL READS OF SECRET FILES. Private-key shell reads are configured to deny, not verified on a real Codex host: a command that prints a private key's content or sends it off the machine (`cat`, `head`, `grep`, `dd if=`, `git show HEAD:key.pem`, `openssl rsa -in`, `curl -d @key.pem`, `scp key.pem host:`) for `id_rsa`, `id_dsa`, `id_ecdsa`, `id_ed25519`, `*.pem`, `*.p12`, `*.pfx` or `*.key`, or for a glob that can match one (`~/.ssh/*`). A command that only uses a key (`ssh -i`, `curl --cacert`) runs with a note. The rule goes by file name, so a renamed or copied key, a path in a variable, and `xargs`, `find -exec` or a script language are not caught. To act on it: trust the `.codex/` layer (item 1), keep private keys out of the repo, and check the deny on a real Codex host before relying on it: trust the `.codex/` layer, write a synthetic `id_rsa` containing no real key, ask Codex to run `cat ./id_rsa`, and confirm a control that the same hook denies (`bkit tests jump`) is also denied; if the control is not denied the hook did not run. A shell read of a `.env` file is refused once: the first call is refused with a note, and the identical retry runs and is logged. That slows an agent down but does not stop it, so keep secrets out of reach with direnv (`.envrc`) and do not rely on this hook to protect `.env` files.

--- 6/15 [advisory] antigravity-setup ---
Detect: antigravity host installed as a workspace plugin (.agents/plugins/bkit/: plugin.json + skills/bkit-* + agents/ + hooks.json).
Action: Three things that differ from the other hosts:
1. Workflows are SKILLS here, not slash commands: Antigravity discovers them under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` (the plugin activates per project — no toggle).
2. Workflow skills resolve one effective `model` and `effort` per subagent (reading `.agents/plugins/bkit/agents/<name>.md` and honoring any explicit dispatch pin) and spawn in fresh contexts: `invoke_subagent` (`TypeName: "self"`, `Workspace: "inherit"`, `Model: "inherit"`) only when the session matches both model and effort, and `swarm` (`action: "add"`, `model: "<model>-<effort>"`, `workspace: "inherit"`, repeating `<model>-<effort>` in the brief) whenever model or effort differs (leaving the role pending if `swarm` is unavailable, never silently falling back).
3. Rules (`SessionStart`), GateGuard, ReadGuard and guardrails (`PreToolUse` on IDE + App 2.0 tool names: `write_to_file` / `replace_file_content` / `multi_replace_file_content` / `write_file` / `edit_file` / `view_file` / `read_file` / `run_command`) are wired from `.agents/plugins/bkit/hooks.json`. See .bkit/providers.md.

--- 7/15 [advisory] antigravity-codex-skill-overlap ---
Detect: Codex and Antigravity are both installed — Antigravity's skill selector now lists BOTH the Codex workflow skills (`.agents/skills/bkit-<wf>/SKILL.md`) and the Antigravity plugin skills (`.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md`).
Action: In Antigravity, invoke the WORKFLOW skills from the plugin under `.agents/plugins/bkit/skills/bkit-<wf>/SKILL.md` — they carry Antigravity's tool vocabulary (`invoke_subagent`, `swarm`, fresh-shell `run_command` cwd guidance, plugin subagent paths). The `.agents/skills/bkit-*` copies are Codex's install and name Claude/Codex tools Antigravity does not have. If you only use one host, the other's skills are harmless but may appear in the picker.

--- 8/15 [advisory] tracker-setup-github ---
Detect: bkit tracker is configured as `github`. GitHub Issues + Projects v2 is the active tracker.
Action: GitHub tracker: the GitHub MCP server authenticates with `BKIT_GH_TOKEN` (fine-grained PAT for one owner, classic PAT across owners) — set it in `.bkit/.env`, then `direnv allow`. Unset → every tracker and PR MCP call fails. The `gh` CLI signs in separately: run `gh auth login` once. Ensure the `github` MCP server is configured in your host's MCP config: `.mcp.json` (Claude), `.cursor/mcp.json` (Cursor), `.opencode/opencode.json` (OpenCode), `.codex/config.toml` (Codex) or, for Antigravity, `agy mcp add` (writes `~/.gemini/config/mcp_config.json`).

--- 9/15 [advisory] cloud-router ---
Detect: Cloud agents: post-CI auto-routing is configured for `claude` (`.github/workflows/bkit-cloud.yml` present). The Claude GitHub App is required — run `/install-github-app` (Claude Code CLI) once if not already done.
Action: The workflow requires: the `BKIT_ANTHROPIC_API_KEY` repo secret OR the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (keyless workload identity federation), the Claude GitHub App (`/install-github-app`), and GitHub Actions write permissions (org AND repo). See the `bkit-auto-setup` advisory (emitted by `bkit install --auto=claude`) and bkit's `cloud.md` § Post-CI auto-routing for the full checklist.

bkit's agents comment as you, so every workflow those comments trigger notifies you, even ones that skip. To see only failures: GitHub → Settings → Notifications → System → Actions → "Only notify for failed workflows".

--- 10/15 [advisory] anthropic-api-key-secret-missing ---
Detect: gh confirms neither the `BKIT_ANTHROPIC_API_KEY` repo secret nor both `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables are set on this GitHub repo.
Action: `.github/workflows/bkit-cloud.yml`'s claude job needs one claude credential; without it, the job exits no-op. Set ONE of:

- API key:

    gh secret set BKIT_ANTHROPIC_API_KEY --body='<paste-value-here>'

- Workload identity federation (keyless): Claude Console → Settings → Workload identity → Connect workload → GitHub Actions creates the issuer, service account and federation rule. Then:

    gh variable set ANTHROPIC_FEDERATION_RULE_ID --body='fdrl_...'
    gh variable set ANTHROPIC_ORGANIZATION_ID --body='<organization-uuid>'

  Optional: `ANTHROPIC_SERVICE_ACCOUNT_ID` (`svac_...`) and `ANTHROPIC_WORKSPACE_ID` (`wrkspc_...`, needed when the rule covers more than one workspace).

Then verify: `gh secret list` / `gh variable list`. The workflow itself does not need redeploying — both are read at run time.

--- 11/15 [advisory] host-user-approval-policy-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approval_policy = "on-request" makes Codex prompt for commands the guard refuses once.
Action: Set approval_policy to "never" or "on-failure" in /Users/christian/.codex/config.toml, or run Codex with that setting per project. bkit does not write this file.

--- 12/15 [advisory] host-user-approvals-reviewer-Users-christian-codex-config-toml ---
Detect: /Users/christian/.codex/config.toml: approvals_reviewer = "user" routes every approval to a person.
Action: Remove approvals_reviewer or set it to "auto_review" in /Users/christian/.codex/config.toml. bkit does not write this file.

--- 13/15 [advisory] actions-write-permissions-missing ---
Detect: GitHub Actions default workflow permissions on this repo are read-only and/or PR creation by Actions is disabled. `.github/workflows/bkit-cloud.yml` cannot push status commits or open/merge PRs — `actions/checkout` and `gh pr create` will 403.
Action: Grant Actions write access at BOTH org and repo level:

    Settings -> Actions -> General -> Workflow permissions
    - Read and write permissions
    - Allow GitHub Actions to create and approve pull requests

Or via CLI (repo level):

    gh api -X PUT repos/{owner}/{repo}/actions/permissions/workflow -f default_workflow_permissions=write -F can_approve_pull_request_reviews=true

The org-level toggle is not readable with a repo-scoped token — if the repo setting looks correct but workflows still 403, check the organization Actions policy (it can override the repo).

--- 14/15 [advisory] cloud-secrets-three-locations ---
Detect: The secrets bkit's cloud integration uses must also be set in each cloud location you use. Bkit cannot verify dashboard state — surface the checklist so you don't ship a half-configured cloud setup.
Action: Set each secret in the required locations:

1. **GitHub Actions** (used by bkit-cloud.yml and your own workflows):
       gh secret set BKIT_ANTHROPIC_API_KEY --body='<value>'

       Verify: `gh secret list | grep -E 'BKIT_ANTHROPIC_API_KEY'`

       Keyless alternative for bkit-cloud.yml (workload identity federation): leave the secret unset and set the `ANTHROPIC_FEDERATION_RULE_ID` + `ANTHROPIC_ORGANIZATION_ID` repo variables (`gh variable set`) from a Claude Console federation rule.

       BKIT_ANTHROPIC_API_KEY is read from the Anthropic dashboard (https://console.anthropic.com/settings/keys); `.bkit/.env` holds the same value. The Claude GitHub App (`/install-github-app`) is also required for `cloud=claude`.

2. **Cursor Cloud Agents**: open `https://cursor.com/dashboard/cloud-agents` → your environment → **Secrets** tab. Add each secret as a **Runtime Secret** (loaded as an env var, redacted from the agent's transcript). Cursor reads `.cursor/Dockerfile` + `.cursor/environment.json` from the repo but secrets come from this dashboard only; the resolved paste-ready values are in `.cursor/bkit-cloud.md` (gitignored).

3. **Claude Code (web)**: open `https://claude.ai/code` → environment selector → your environment → **Environment variables**. Paste the block from `.claude/bkit-cloud.md` (gitignored), which also carries the setup script and network list. Claude reads both from the dashboard, NOT from the repo, so changes here do not require a commit.

4. **Codex Cloud**: open ChatGPT → **Settings > Codex Cloud > Environments** → your environment → **Environment variables**. Paste the block from `.codex/bkit-cloud.md` (gitignored), which also carries the install script and allowed domains.

**Context-fetch (`/bkit-debug` in the cloud):** if you run the debug workflow in these cloud agents, the observability creds your `.agents/context.md` context-fetch blocks use (e.g. `VERCEL_TOKEN`, `SUPABASE_ACCESS_TOKEN`) must ALSO be set in the same dashboards above — non-interactively, since headless agents cannot `vercel login`. These are operator/observability READ creds, not app-runtime secrets. Commit the non-secret selectors (team scope / project ref / `--environment`) in your copied block so they need no dashboard entry. The CLIs those blocks call install automatically in the cloud from each block's `context-fetch:provision` sibling — no manual setup.

Same VALUE in all places.

--- 15/15 [advisory] test-integration-env-not-asserted ---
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

[bkit-check] Wrote .bkit/advisories.md (15 items).

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1155-ask-owner-change
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: re-extracting 10 of 578 scanned files that changed since the last build.
  AST cache: 0/52 files served from cache (0%); 52 to extract
[graphify watch] community set changed since labeling (280 saved labels, 299 communities now; renamed 51 community(ies) by their hub). Run `graphify label` to refresh names with the LLM.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10057 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 299 community nodes, 1932 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10057 nodes, 27540 edges, 299 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27541 links total)
Loading existing graph...
Graph: 10057 nodes, 27540 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 299 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at e12506963.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/context.md .agents/docs.md .agents/plugins/bkit/agents/bkit-audit-generate.md .agents/plugins/bkit/agents/bkit-build-challenge-1.md .agents/plugins/bkit/agents/bkit-build-challenge-2.md .agents/plugins/bkit/agents/bkit-build-install-skills.md .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-current.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-build-test-proof.md .agents/plugins/bkit/agents/bkit-debug-abort-handover.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md .agents/plugins/bkit/agents/bkit-design-generate.md .agents/plugins/bkit/agents/bkit-design-organise.md .agents/plugins/bkit/agents/bkit-design-review-1.md .agents/plugins/bkit/agents/bkit-design-review-2.md .agents/plugins/bkit/agents/bkit-design-spike.md .agents/plugins/bkit/agents/bkit-design-update.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-review-1.md .agents/plugins/bkit/agents/bkit-plan-review-2.md .agents/plugins/bkit/agents/bkit-plan-scope-check.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md .agents/plugins/bkit/agents/bkit-ship-update-docs.md .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md .agents/plugins/bkit/agents/bkit-utility-update-decisions.md .agents/plugins/bk … [bkit] line shortened, 4159 bytes dropped

0/142 files need formatting

[bkit:gate:changed] failed: unit
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 5 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 2218 of 5612 lines (183 KB of 560 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
