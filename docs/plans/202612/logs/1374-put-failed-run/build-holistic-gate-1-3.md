
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/manage/SKILL.md .bkit/cli.md .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/c … [bkit] line shortened, 3841 bytes dropped


[bkit:gate:changed] unit: vitest run -c vitest.unit.config.ts --exclude **/*.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 94920ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1633ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 378ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 465ms
     ✓ aborts a rebase only when one is in progress 523ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 557ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 456ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 520ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 580ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 411ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 581ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 419ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 940ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 327ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1121ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1154ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 541ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 502ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 489ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 491ms
     ✓ skips an error file in the log folder that is a directory 529ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 520ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 564ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 556ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 564ms
     ✓ a debug run in SOAK mode always needs a handover 405ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 827ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 885ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4796ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 765ms
       ✓ counts subagents of an earlier chat the run's session rows name 572ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1026ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 730ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1264ms
       ✓ records no context block, and still closes, outside a Claude Code session 583ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 744ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 564ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 524ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 531ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1015ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 549ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 521ms
     ✓ records ending held and publish false on the workflow-done row 498ms
     ✓ defaults the close row to ending done 525ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 502ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 516ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 510ms
     ✓ always writes the telemetry, whatever the runtime 502ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 396ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 475ms
     ✓ an unwritable stats path is logged and never fails the close 460ms
     ✓ appends the completeness row before the workflow-done row 528ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 498ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 527ms
     ✓ writes one completeness row per close 830ms
     ✓ leaves out the previous run's rows that share a second with this run's start 473ms
     ✓ still closes when the completeness check throws 524ms
     ✓ still closes when the completeness row write throws 501ms
     ✓ ship: run.pr, size of the squash commit, and coverage 581ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 830ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 479ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 458ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1076ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 622ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1103ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 607ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 584ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 674ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 616ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 589ms
     ✓ --record-step writes the close step's row before workflow-done 400ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 455ms
     ✓ --number without --outbox is a usage error 414ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1729ms
     ✓ preserves unlanded file deletions and ledger additions on close 3342ms
     ✓ preserves dirty work and uncertain branch evidence during close 3030ms
     ✓ preserves a local feature ref changed after its cleanup proof 3114ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1616ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1224ms
     ✓ a close that landed releases the lock 1649ms
     ✓ removes the worktree before it releases the lock 1607ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2098ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13335ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3312ms
       ✓ closePr refuses when the PR base is unknown 1519ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1283ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 95575ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 526ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 528ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 344ms
     ✓ a refused --continue carries git's own reason 427ms
     ✓ --file records nothing for a refused rebase 323ms
     ✓ refuses a code conflict and aborts the rebase on the spot 364ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 593ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 320ms
     ✓ produces byte-identical output to merge=union 837ms
     ✓ restores a trailing newline so the next append starts on its own line 467ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 441ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 650ms
     ✓ refuses a union that leaves a line which is not JSON 405ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 568ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 738ms
     ✓ refuses a lockfile whose regenerate command fails 440ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 717ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 700ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 697ms
     ✓ refuses and aborts when both sides changed the hand-written region 408ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 487ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 565ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 728ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 424ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 533ms
     ✓ refuses and aborts when a side deleted the install record 422ms
     ✓ refuses a conflicted doc the repo's script does not list 392ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 347ms
     ✓ removes a stale sentinel when the rebase succeeds 477ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 639ms
     ✓ resolves a conflict in each of two replayed commits across rounds 542ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 513ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 767ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 595ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 712ms
     ✓ refuses another feature's plan log and names the rule in the reason 439ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 414ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 617ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 592ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 435ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 595ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 508ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 583ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 436ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 593ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 542ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 700ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 884ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 316ms
       ✓ skips (12) with no anchor 362ms
       ✓ skips (12) when the base is unreachable in this clone 408ms
       ✓ skips (12) when nothing landed since the base 400ms
       ✓ runs (0) with the landed path count once dev moved 698ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 401ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 478ms
         ✓ compares with origin/dev when local dev is behind it 678ms
         ✓ names the ref it skipped on when local dev and origin/dev match 363ms
         ✓ errors (2) when --against is given as well 335ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 742ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 457ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 636ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 930ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1724ms
     ✓ runs exactly one git push 789ms
     ✓ --set-upstream records the upstream 545ms
     ✓ refuses with no branch checked out 382ms
     ✓ --mode=dev refuses a feature checkout 366ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 939ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1444ms
     ✓ --require-ci pushes as-is when dev has not moved 628ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1094ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1591ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 421ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 720ms
     ✓ --mode=abort pushes when the branch has no open PR 535ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 427ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 366ms
     ✓ --open-pr carries the MCP answer and skips gh 511ms
     ✓ --mode=abort on dev pushes plainly without probing 504ms
     ✓ rejects an unknown mode 365ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1481ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 870ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1020ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2145ms
     ✓ skip-ci HEAD on the replay is refused 693ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1501ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1860ms
     ✓ a level local dev is a plain push, recording nothing extra 695ms
     ✓ a record with no commits pushes nothing 515ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 362ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 775ms
     ✓ a rewritten branch is refused, never forced 501ms
     ✓ refuses dev and main with exit 21 and pushes nothing 310ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 751ms
     ✓ refuses a detached HEAD (exit 5) 320ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 625ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 616ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 622ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 777ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 336ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 745ms
     ✓ an up-to-date branch is a no-op 462ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 755ms
     ✓ a fetch that fails exits 10 318ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 395ms
     ✓ scan-diff still reports a new skip when its test … 413ms
     ✓ scan-diff reports a skip moved onto a different t… 403ms
     ✓ scan-diff does not cancel a skip moved between am… 411ms
     ✓ scan-diff does not spend an unchanged duplicate t… 402ms
     ✓ scan-diff recognizes a renamed test file 417ms
     ✓ scan-diff recognizes a suite moved into a differe… 415ms
     ✓ scan-diff does not let unrelated additions hide a… 400ms
     ✓ scan-diff attributes deletion to its old test ins… 423ms
     ✓ scan-diff consumes each moved assertion once and … 420ms
     ✓ scan-diff does not match identical assertions fro… 413ms
     ✓ scan-diff does not match the same leaf test name … 443ms
     ✓ scan-diff does not match a same-named test with d… 425ms
     ✓ scan-diff does not match a same-named test with c… 411ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 412ms
     ✓ --paths with no match exits 1 374ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 523ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 524ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 343ms
     ✓ --marker reads a diff over 1 MiB 454ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 549ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 499ms
     ✓ scan-diff finds an added skip 507ms
     ✓ scan-diff ignores a skip predating the base 454ms
     ✓ scan-diff reports a disabled test with its line 501ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 405ms
     ✓ scan-diff ignores a removed comment in a test file 397ms
     ✓ scan-diff ignores an assertion moved within the file 385ms
     ✓ scan-diff still reports a removed assertion 371ms
     ✓ scan-diff reports an assertion re-added only outside the test file 384ms
     ✓ scan-diff finds an added pytest mark skip 442ms
     ✓ scan-diff finds an added unittest skip 401ms
     ✓ scan-diff finds an added bare skip call 414ms
     ✓ scan-diff ignores a quoted skip in a documentation file 407ms
     ✓ scan-diff ignores a marker literal in a non-test source file 438ms
     ✓ scan-diff ignores an assertion whose expectation changed 404ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 420ms
     ✓ scan-diff reports a deleted test file 406ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 330ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 960ms
     ✓ a title that already carries the marker is left alone 537ms
     ✓ with no open PR: pushes the marker commit and edits no title 501ms
     ✓ a re-run is deduped: no second marker commit 595ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 658ms
     ✓ --title-set skips gh entirely 430ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 551ms
     ✓ --attempt names the merge round in a fix commit 539ms
     ✓ commits a rewritten and a deleted tracked file 643ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 543ms
     ✓ reports undeclared and runs nothing with no scripts 390ms
     ✓ reports undeclared and runs nothing with an empty script 385ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 423ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 445ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 320ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 505ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 409ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 470ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 493ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1008ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (359 tests) 119475ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 2639ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 412ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 449ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 403ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 372ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2420ms
     ✓ requires nonempty unfenced reviewer sections 344ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 330ms
     ✓ requires local evidence for the Build producer named by its clamp log 854ms
     ✓ finishes validated CI evidence rounds without local clamp records 301ms
     ✓ finishes a CI round only with its own failed job count 403ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 320ms
     ✓ reports a failed commit with exit 8 without writing the row 423ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 328ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 455ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 490ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 412ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 386ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 461ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 426ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 379ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 374ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 315ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 367ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 456ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 584ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 442ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 468ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 740ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 491ms
     ✓ --post needs --number; without --post there is no tracker key 346ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 394ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 554ms
     ✓ writeStepRow refuses when a recorded path changed 640ms
     ✓ writeStepRow appends its commit sha to the record 522ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 532ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (59)
     ✓ affected normal and takeover tests refresh exactly two graph outputs after existing locks 4103ms
     ✓ steps finish refuses a third output from a successful graph refresh 727ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2026ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1491ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 4347ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 662ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 515ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 661ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1618ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1510ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1320ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1317ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 943ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 754ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 539ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 441ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 585ms
     ✓ steps finish build-plan-tests allows planned tests/fixtures files named on group CREATE or UPDATE while rejecting unlisted edits 1391ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 316ms
     ✓ the tests step's finish passes its own group's and taken-over tests 489ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 516ms
     ✓ the same contradicted finish run again adds no second task or row 350ms
     ✓ a mixed refusal names both tests and words the problem for each kind 300ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 489ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 350ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 493ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 471ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 333ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 402ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 500ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 320ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 475ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 319ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 304ms
     ✓ commits a bkit.workflows change that only rewords comments 359ms
     ✓ commits a package.json change outside bkit.workflows 360ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 559ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 502ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 997ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
       ✓ null/no-workflows 539ms
       ✓ null/with-workflows 524ms
       ✓ array/no-workflows 481ms
       ✓ array/with-workflows 420ms
       ✓ string/no-workflows 411ms
       ✓ string/with-workflows 409ms
       ✓ deleted/no-workflows 422ms
       ✓ deleted/with-workflows 434ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes (10)
       ✓ deleted/no-workflows 442ms
       ✓ deleted/with-workflows 433ms
       ✓ null/no-workflows 449ms
       ✓ null/with-workflows 517ms
       ✓ array/no-workflows 527ms
       ✓ array/with-workflows 532ms
       ✓ string/no-workflows 523ms
       ✓ string/with-workflows 469ms
       ✓ number/no-workflows 425ms
       ✓ number/with-workflows 439ms
     ✓ steps finish bounds generation and records timeout without committing 1162ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 846ms
     ✓ the gaps-remediate and holistic steps build the output too 1193ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 384ms
     ✓ an empty bkit:generate script counts as undeclared 375ms
     ✓ a step that is not a code step never runs bkit:generate 355ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1028ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1028ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1031ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 480ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 846ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 502ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 809ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 576ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 602ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 868ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1550ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 540ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 526ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 438ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 567ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 489ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 544ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 502ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 487ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 458ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 778ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 330ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 336ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 311ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 751ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 633ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 788ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 613ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 476ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 620ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 405ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 362ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 319ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 128698ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1201ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2129ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1151ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2587ms
     ✓ continues only the explicitly recorded target through the public merge command 1780ms
     ✓ fetches the unseen feature head before classifying the base 1217ms
     ✓ fast forwards the feature before either base path is chosen 2653ms
     ✓ merges divergent feature tips without rebasing either side 1576ms
     ✓ continues the feature merge before starting a dev merge 2390ms
     ✓ publishes local code with a CI running head before bookkeeping 2978ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4087ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2751ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1912ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1454ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2289ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1347ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1578ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2320ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1325ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1350ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 842ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 942ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 478ms
     ✓ Path B once dev moved; --head checks a given commit 744ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 767ms
     ✓ --merge-docs merges dev when docs/ is behind 903ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 826ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1235ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1202ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 960ms
     ✓ --merge-docs skips an empty bkit:generate script 920ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 896ms
     ✓ --merge-docs never merges on dev itself 718ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 971ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1000ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1013ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 909ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 500ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1093ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 934ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1370ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 915ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1024ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1303ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 966ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1134ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 761ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 353ms
     ✓ exits 10 when the fetch fails 347ms
     ✓ refuses --merge-docs with --head, and an unknown --head 357ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 886ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 848ms
     ✓ sync writes --sentinel under a linked folder inside the repository 766ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 780ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 820ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 820ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 435ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 390ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2265ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 675ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 877ms
     ✓ a failed install stops ship (16) 784ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 809ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 648ms
     ✓ exits 10 when the fetch fails 504ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 346ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1333ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1323ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1231ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 720ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2352ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 616ms
     ✓ a CI selection keeps the failed job names, capstone left out 331ms
     ✓ filters branch and PR discovery by configured workflow and exact head 380ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 839ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 376ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 456ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 848ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 370ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 325ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 303ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 472ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 514ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 558ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 531ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 344ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1033ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 322ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1245ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 523ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1940ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 710ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 678ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 318ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 513ms
     ✓ numbers runs within the workflow's active run and per step 554ms
     ✓ a PASS test-run row records no failed tests 637ms
     ✓ preserves the formal result when local evidence capture is unavailable 768ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 624ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 556ms
     ✓ --since-pass-of skips failing runs and steps it does not name 826ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 585ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 369ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 355ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 417ms
     ✓ a failed importer search runs the whole check 409ms
     ✓ --changed-since=feature-base starts at the feature's start commit 406ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 351ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 333ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 433ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 657ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 677ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 313ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 317ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 420ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 491ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 483ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 581ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 340ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 546ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 355ms
     ✓ green: lists each gap kind, with the runner output 358ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 631ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 392ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 372ms
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 29875ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 356ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 460ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 400ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1828ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 529ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 832ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 1938ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1548ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1591ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 4334ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 3774ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1124ms
   ✓ post-fix progress includes intermediate commits since the preceding step 3506ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2020ms
   ✓ only tests pause early on stuck or worse progress 1736ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 575ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 935ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1078ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 809ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 840ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 816ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 453ms
     ✓ runs the full gate for replayed debug code 631ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 946ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 758ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 754ms
     ✓ a push that fails without a server answer is returned once, never retried 665ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1030ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 774ms
     ✓ lands from a clone whose fetch refspec omits dev 779ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 873ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 32568ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 465ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 491ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3233ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 796ms
     ✓ a genuinely new finding fails the gate 617ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 607ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 618ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 389ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 361ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 420ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 307ms
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 25132ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1558ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1534ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1472ms
     ✓ does not fall back through a malformed later success receipt 786ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 481ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 560ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 627ms
     ✓ a gate that has not finished leaves no failed receipt 437ms
     ✓ the restore step leaves another worktree's .failed file alone 391ms
     ✓ a pending attempt whose process is gone is not treated as running 1424ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1346ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 357ms
     ✓ does not record a committed tree 341ms
     ✓ records no proof for a failed gate or lighter gate 592ms
     ✓ requires integration proof when integration is declared 695ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1201ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
   ✓ bkit-text-ceiling lower on the staged text (14)
     ✓ worktree lower preserves staged defaults and refuses increases 565ms
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 467ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 371ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 358ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ lower --worktree refuses before counting while a prompt file is unmerged 635ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 411ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 1225ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ raises on one issue add up through lower and a merge 3033ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (154 tests) 36077ms
   ✓ tracker-workflow-labels and workflow-labels include bkit:question cleared at start and failure 466ms
   ✓ tracker-next-labels and workflow Labels clauses stay synced across rules, workflows, and update-tracker 437ms
   ✓ the corpus matches the instructions store (9)
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 357ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 971ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 321ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 510ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2092ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1102ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 336ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 515ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 343ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 932ms
     ✓ --flush with nothing to record commits and pushes nothing 598ms
     ✓ --flush carries the named worktree's logs into the dev commit 1153ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1531ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1697ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1561ms
     ✓ closePr titles the PR by the record it carries 1619ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13122ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2283ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2552ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1503ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1499ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1583ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1520ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1588ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2428ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12741ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1729ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1692ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1225ms
     ✓ --push commits in the named worktree, not the checkout it runs from 653ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3233ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 431ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 783ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 737ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1272ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1286ms
       ✓ a run closed by workflow-failed keeps no parked copy 1219ms
       ✓ a run closed by workflow-done keeps no parked copy 1315ms
       ✓ a FAILED run gets no row 1358ms
       ✓ a DONE run gets no row 1393ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1238ms
   ✓ bkit workflows input (29)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 360ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 341ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 540ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 1977ms
     ✓ the next input takes a ship handover that is only on origin/dev 397ms
     ✓ without a handover every input stays the same 1107ms
     ✓ a build started again after a failed build gets the handover start moved aside 1372ms
     ✓ a shallow clone leaves out a handover whose date was cut off 1272ms
     ✓ a shallow clone leaves out a handover only on origin/dev whose date was cut off 466ms
     ✓ a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off 1090ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 778ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 500ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 667ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 384ms
     ✓ the next input leaves out an earlier run's handover that only dev's copy dates late 431ms
     ✓ the next input takes the failed run's own handover from origin/dev 434ms
     ✓ the next input on dev leaves out an earlier run's handover that was copied there late 512ms
     ✓ the next input dates an uncommitted copy of dev's handover by its file time 559ms
     ✓ a full branch takes the failed run's handover when a depth-1 origin/dev holds a copy 737ms
     ✓ a cut on another ref dates a handover's text no later than that commit was made 1358ms
     ✓ a shallow clone takes a handover whose text another ref holds at a cut 891ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 876ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 367ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 686ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 322ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 915ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 327ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 352ms
(node:41324) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ every fence parses under zsh -n 2772ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 17949ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2451ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2474ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 461ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 346ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 3278ms
     ✓ counters progress raises on repeats during closing or unknown after round one 1977ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1191ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1453ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 697ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1831ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 355ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 408ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1828ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 347ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 358ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1497ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 308ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2608ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2057ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 741ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1227ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 717ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2095ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1004ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 984ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 763ms
     ✓ counts files committed since --base 393ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 515ms
     ✓ runs nothing and exits 0 when no file changed 302ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 320ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 7783ms
   ✓ waiting question labels (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 437ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 873ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 323ms
 ✓ .bkit/core/engine/install/cloud-env.test.ts (207 tests) 10922ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 968ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 948ms
     ✓ a refused dev push is logged, never fails the close 996ms
     ✓ an unreachable remote is logged, never fails the close 370ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
   ✓ bkit repo info (11)
     ✓ takes owner/repo from gh when it answers 366ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 482ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 340ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (32 tests) 2169ms
   ✓ runTestFile (2)
     ✓ terminates timed-out runTestFile process group and maps timeout and load-high waitMs cleanly 1387ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (75 tests) 753ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 5462ms
   ✓ repo facts on a real repository (6)
     ✓ a host-made linked worktree holds the run 301ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1321ms
     ✓ runGit names ENOBUFS when output passes the limit 587ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 554ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 992ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1127ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
> [bkit] TRUNCATED HERE — 1017 lines omitted. Dropped content was NOT read.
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
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1420ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 304ms
     ✓ limits execSync and execFileSync the same way 606ms
     ✓ stops a child that ignores SIGTERM at the remaining time 303ms
> [bkit] TRUNCATED HERE — 216 lines omitted. Dropped content was NOT read.
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 86 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
[test] antigravity: .agents/plugins/bkit/bkit-cloud.md (generated — gitignored; its keys are in .agents/plugins/bkit/.env.bkit-cloud)

 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 372ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes the cloud guide and keys file at 0600, and its own sweeps leave them there
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (14 tests) 624ms
stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-KDDgB7/.agents/plugins/bkit/hooks.json: would remove "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-KDDgB7/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > does not let hooks.__proto__ wipe security hooks in writeTier2JsonContained
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-G5w4ot/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.Stop, a hook bkit now runs under SessionStart.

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
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-t6QmZQ/.agents/plugins/bkit/hooks.json: removed "node .agents/plugins/bkit/hooks/bkit-rules.cjs" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > does not promote dormant hooks.__proto__.PreToolUse or retain prototype event names in mergeManagedJson
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-sDOJAc/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.toString, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-sDOJAc/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.constructor, a hook bkit now runs under SessionStart.
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-sDOJAc/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.__proto__, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > preserves consumer hooks whose filenames contain a hyphenated or suffixed bkit hook name
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-MDtrPl/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > mergeManagedJson > keeps consumer security hooks whose names embed a bkit hook filename when pruning moved hooks
[bkit] ../../../../../../../var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tiers-test-peA86Y/.agents/plugins/bkit/hooks.json: removed "f=hooks/bkit-rules.cjs; test -f "$f" || f=.agents/plugins/bkit/$f; test -f "$f" && node "$f" || true" from hooks.PreToolUse, a hook bkit now runs under SessionStart.

stdout | .bkit/core/engine/install/write.test.ts > pruneRetiredSettingsEntries — retired shell permission rows > prunes retired bkit-shipped shell rows from .claude/settings.json while keeping consumer rules
[bkit] .claude/settings.json: removed "Bash(rm -rf ~/*)" from permissions.deny, an entry bkit retired.
[bkit] .claude/settings.json: removed "Bash(git push --force-with-lease:*)" from permissions.allow, an entry bkit retired.
[bkit] .claude/settings.json: to keep a removed grant for yourself, add it to your personal .claude/settings.local.json.

 ✓ .bkit/core/engine/install/write.test.ts (162 tests) 651ms
 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 573ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 201ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (13 tests) 508ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 133ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 426ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 399ms
 ✓ .bkit/core/engine/render/parts.test.ts (11 tests) 1111ms
   ✓ shipped hook templates (7)
     ✓ every generated hook parses: node --check for JS, bash -n for shell 876ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (17 tests) 356ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 160ms
 ✓ .bkit/core/engine/audits/repo/no-node-modules-symlink.test.ts (4 tests) 181ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 365ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 432ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 354ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (15 tests) 326ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 309ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 303ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 164ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 285ms
 ✓ .bkit/core/engine/checks/after/github.test.ts (79 tests) 148ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 62ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 134ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 74ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 252ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (14 tests) 144ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (21 tests) 262ms
stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/before/context-fetch.test.ts (109 tests) 128ms
 ✓ .bkit/core/engine/checks/before/files.test.ts (31 tests) 109ms
 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 223ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 68ms
 ✓ .bkit/core/engine/checks/after/ci-yml.test.ts (77 tests) 134ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 94ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 19ms
 ✓ .bkit/core/engine/checks/tips/detect.test.ts (71 tests) 183ms
 ✓ .bkit/core/engine/install/template-copies.test.ts (17 tests) 218ms
(node:87805) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:87805) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:87805) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:87805) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 42ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 194ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (39 tests) 184ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 127ms
 ✓ .bkit/core/engine/commands/launch.test.ts (48 tests) 54ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 48ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 54ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-rmjAtj/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 87ms
 ✓ .bkit/core/engine/install/placeholders.test.ts (15 tests) 94ms
(node:89336) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:89336) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 78ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 206ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 79ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 82ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (6 tests) 1427ms
   ✓ blobText (2)
     ✓ blobText returns null when git output is cut and git still exits 0 1288ms
 ✓ .bkit/core/engine/shared/bkit-latest.test.ts (20 tests) 88ms
 ✓ .bkit/core/engine/shared/settings.test.ts (51 tests) 102ms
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

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 80ms
 ✓ .bkit/core/engine/checks/after/auth.test.ts (52 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (6 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 76ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (56 tests) 69ms
 ✓ .bkit/core/engine/tools/instructions-sources.test.ts (28 tests) 65ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 57ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (14 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 61ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (81 tests) 67ms
 ✓ .bkit/core/engine/render/models.test.ts (47 tests) 170ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 70ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 60ms
 ✓ .bkit/core/engine/commands/workflow/plan-blocks.test.ts (47 tests) 25ms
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

 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 66ms
 ✓ .bkit/core/engine/render/hosts.test.ts (159 tests) 141ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 50ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 50ms
 ✓ .bkit/core/engine/install/version-file.test.ts (43 tests) 35ms
 ✓ .bkit/core/engine/cli.test.ts (154 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/sensitive-files.test.ts (39 tests) 47ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 43ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 49ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 7ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 40ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 31ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (28 tests) 22ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 16ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/block-locality-audit.test.ts (64 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (28 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (26 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 20ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 22ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 22ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 11ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 22ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 25ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 24ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 27ms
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

 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 25ms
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

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (10 tests) 22ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798649935942.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798649935944.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798649935945.md — skipping (expected exactly one of each)

 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 10ms
stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798649935951.js — skipping

 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (4 tests) 10ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 19ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 20ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 20ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 21ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/language-server-switch.test.ts (4 tests) 15ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 11879ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 355ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 1558ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 313ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 326ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 437ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 327ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 2991ms
     ✓ an edit guard fix gives FAIL when a line of its test went 703ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 1054ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 430ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 908ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 832ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 308ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 8ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 4ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 14ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 8ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 8ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (9 tests) 10ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 8ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/loop-defs.test.ts (1 test) 5ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 8ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 4ms
 ✓ .bkit/core/engine/shared/decision-order.test.ts (4 tests) 4ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 5ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms

 Test Files  211 passed (211)
      Tests  11367 passed | 3 skipped (11370)
   Start at  02:53:00
   Duration  356.59s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798649579841-25404-c4867afdb2fb-ZbQgfF/reports/vitest-27008.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798649579841-25404-c4867afdb2fb-ZbQgfF/reports/node-26872.xml .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs scripts/ci/bkit-check-dependency-audit.test.mjs scripts/gate/bkit-gate-changed.test.mjs tests/experiments/hooks/bkit-hook-probe.test.mjs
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
✔ .bkit/templates/scripts/ci/bkit-check-dependency-audit.test.mjs (77.953209ms)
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
✔ scripts/ci/bkit-check-dependency-audit.test.mjs (75.41975ms)
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (94.2725ms)
✔ changed gate executes selected checks and propagates failures (1287.236625ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (307.840042ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (82.929417ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (67.054ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (217.684333ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (126.292875ms)
✔ format skips a changed symlink instead of failing on it (1188.063ms)
✔ format still fails a changed regular file prettier would rewrite (763.122083ms)
✔ passes the limit args to the node --test stage (1025.637333ms)
✔ a changed workflow or prompt file runs the text ceiling test (78042.283917ms)
✔ a changed or deleted rules master runs the text ceiling test (61.944041ms)
✔ a deleted tracked prompt file runs the text ceiling test (39.931833ms)
✔ a missing ceiling test file fails the named stage when a text path changed (33.192209ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (42.850083ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (43.654833ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (26.715708ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (911.542334ms)
✔ prose stage passes on a clean changed covered .md file (710.295542ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (489.819416ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (570.547167ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (2102.585ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1318.983458ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1164.10725ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (5.615916ms)
✔ the gate ends with an error when git's list of tracked files is cut (409.587291ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (378.958333ms)
✔ the gate fails its named stage when git grep's list of tests is cut (430.709916ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (187.958125ms)
✔ generates isolated workspaces for five hosts and refuses an existing destination (680.382209ms)
✔ reports an edited sentinel with no hook as unverified, never as before-edit delivery (91.665208ms)
✔ distinguishes acknowledgements before and after editing using fresh challenge tokens (425.56ms)
✔ missing and incorrect tokens cannot prove full visibility; report does not disclose tokens (213.405625ms)
✔ read tools and unrelated writes cannot trigger the armed edit challenge (216.512375ms)
✔ post-execution control stays after-execution even if acknowledgement is observed (182.3245ms)
✔ Antigravity accepts its camelCase payload and denies only the first default invocation (261.362959ms)
✔ Cursor tests the legacy edit envelope separately from its shell envelope (217.929166ms)
✔ an after-execution acknowledgement with an unchanged sentinel never proves before-edit delivery (216.981125ms)
ℹ tests 40
ℹ suites 0
ℹ pass 40
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 92280.961

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798649579841-25404-c4867afdb2fb-ZbQgfF/reports/bats-t46ato tests/shell/bkit-cloud-bootstrap-preflight.bats tests/shell/bkit-gh-stub.bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..44
ok 1 prefers a WORKING sanctioned GH_TOKEN over --with-token login (does not invoke gh auth login) # in 337 ms
ok 2 prefers a WORKING sanctioned GITHUB_TOKEN over --with-token login # in 125 ms
ok 3 falls back to --with-token login from BKIT_GH_TOKEN when neither GH_TOKEN nor GITHUB_TOKEN is set # in 130 ms
ok 4 a PRESENT but non-authenticating GH_TOKEN is diagnosed, not silently trusted (regression) # in 126 ms
ok 5 the placeholder diagnosis does not pretend a --with-token login would help (regression) # in 126 ms
ok 6 the placeholder path still records RUNTIME_GITHUBCLI=false and never hard-stops the session # in 125 ms
ok 7 gh absent from PATH is stated plainly rather than falling through silently # in 84 ms
ok 8 records RUNTIME_GITHUBCLI=true loudly when gh is authed # in 126 ms
ok 9 records RUNTIME_GITHUBCLI=false loudly when gh is not authed # in 124 ms
ok 10 emits the dual-lane WARNING (non-blocking) when RUNTIME_GITHUBCLI=false and no credential env is set at all # in 123 ms
ok 11 does NOT emit the dual-lane WARNING when RUNTIME_GITHUBCLI=false but BKIT_GH_TOKEN is set (MCP lane still viable) # in 126 ms
ok 12 the hook never hard-stops the session (always exits 0) even on the dual-lane warning path # in 128 ms
ok 13 without bkit installed, gh still logs in from BKIT_GH_TOKEN and provisioning is skipped loudly # in 138 ms
ok 14 without jq, gh still logs in from BKIT_GH_TOKEN # in 140 ms
ok 15 runs each context-fetch:provision recipe below bkit:end through bkit context provision # in 612 ms
ok 16 a failing provision recipe is named on stdout for the agent and listed in .bkit/.unavailable # in 335 ms
ok 17 says nothing about the network list # in 126 ms
ok 18 stub: a response script keeps argv and exit status through the stable executable # in 14 ms
ok 19 stub: a missing response script fails instead of using the normal fixtures # in 14 ms
ok 20 stub: the response selector is cleared before running its body # in 13 ms
ok 21 stub: gh api runs?head_sha=green-capstone returns the captured workflow_runs list # in 19 ms
ok 22 stub: gh api runs/<id>/jobs returns the captured jobs list, --paginate is accepted # in 22 ms
ok 23 stub: gh api runs?head_sha=<unknown> returns total_count 0 (CONFLICTING / no-run shape) # in 17 ms
ok 24 stub: BKIT_FAKE_GH_API_ERROR=1 — every api call exits 1 with stderr (code-20 path) # in 13 ms
ok 25 stub: gh api rate_limit returns the requested fixture state (BKIT_FAKE_RATELIMIT_STATE) # in 19 ms
ok 26 stub: non-api argv exits 1 (loud on unmocked boundary, per FAKE_BIN/gh precedent) # in 12 ms
ok 27 stub: BKIT_FAKE_RATELIMITED=1 — run-list query fails with rate-limit stderr BUT rate_limit still answers # in 30 ms
ok 28 stub: --paginate emits one document per page; --slurp collapses them into an array # in 49 ms
ok 29 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 293 ms
ok 30 worktree refresh preserves staged defaults and writes only graph documents # in 469 ms
ok 31 refresh builds the register from the staged files, not HEAD or unstaged edits # in 246 ms
ok 32 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 252 ms
ok 33 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 250 ms
ok 34 refresh drops a file deleted in the index from the build # in 196 ms
ok 35 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 261 ms
ok 36 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 161 ms
ok 37 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 203 ms
ok 38 a run replaces the text between the markers and leaves the text outside them unchanged # in 116 ms
ok 39 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 80 ms
ok 40 an absent doc is built from the starter # in 61 ms
ok 41 a doc with one marker stops the run and is not written # in 62 ms
ok 42 a doc with the markers out of order stops the run and is not written # in 61 ms
ok 43 a hand-written doc without markers stops the run and is not written # in 59 ms
ok 44 a marker named inside a sentence is not taken for a marker line # in 58 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/cloud-env.test.ts .bkit/core/engine/ledgers/status.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/plugins/bkit/skills/bkit-build/SKILL.md .agents/plugins/bkit/skills/bkit-debug/SKILL.md .agents/plugins/bkit/skills/manage/SKILL.md .agents/rules.md .agents/skills/bkit-build/SKILL.md .agents/skills/bkit-debug/SKILL.md .agents/skills/manage/SKILL.md .bkit/cli.md .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/core/engine/audits/repo/agent-text-ceiling.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/lint-staged.integration.test.ts .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/audits/workflows/sensitive-files.test.ts .bkit/core/engine/audits/workflows/workflow-shape.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/install/cloud-env.test.ts  … [bkit] line shortened, 3084 bytes dropped
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=.agents/rules.md --glob=.bkit/core/.agents/rules.md --glob=.bkit/core/.bkit/cli.md --glob=.bkit/core/.bkit/jsonl.md --glob=.bkit/core/.bkit/workflows.md --glob=.bkit/core/prompts/bkit-build-plan-convert.md --glob=.bkit/core/prompts/bkit-build-plan-gaps-remediate.md --glob=.bkit/core/prompts/bkit-build-plan-tasks.md --glob=.bkit/core/prompts/bkit-build-plan-tests.md --glob=.bkit/core/prompts/bkit-build-plan-verify.md --glob=.bkit/core/prompts/bkit-debug-failure-diagnose.md --glob=.bkit/core/prompts/bkit-debug-failure-remediate.md --glob=.bkit/core/prompts/bkit-debug-failure-reproduce.md --glob=.bkit/core/prompts/bkit-debug-failure-soak.md --glob=.bkit/core/prompts/bkit-plan-generate.md --glob=.bkit/core/prompts/bkit-plan-update.md --glob=.bkit/core/workflows/bkit-build.md --glob=.bkit/core/workflows/bkit-debug.md --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/data-schema.md --glob=docs/deployments.md --glob=docs/security.md --glob=docs/testing.md

 .agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 35:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 2 warnings and 0 suggestions in 24 files.
passed: true
skipped: null
files: 24

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> bkit ci slop

[bkit-ci] base bd8c9be7996fcab59f9761a0a9138986b163d36e (bd8c9be7996fcab59f9761a0a9138986b163d36e) vs working tree
[bkit-ci] added 3, resolved 3, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: bd8c9be7996fcab59f9761a0a9138986b163d36e
base: bd8c9be7996fcab59f9761a0a9138986b163d36e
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

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 586 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-31/
Graph has 10418 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 277 community nodes, 1856 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10418 nodes, 28695 edges, 277 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (28696 links total)
Loading existing graph...
Graph: 10418 nodes, 28695 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-31/
Done - 277 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 62d07d6c5.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check .agents/plugins/bkit/agents/bkit-build-plan-convert.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate-raised.md .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md .agents/plugins/bkit/agents/bkit-build-plan-tasks.md .agents/plugins/bkit/agents/bkit-build-plan-tests.md .agents/plugins/bkit/agents/bkit-build-plan-verify.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose-raised.md .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md .agents/plugins/bkit/agents/bkit-debug-failure-soak.md .agents/plugins/bkit/agents/bkit-plan-generate.md .agents/plugins/bkit/agents/bkit-plan-update.md .agents/rules.md .bkit/core/.agents/rules.md .bkit/core/.bkit/cli.md .bkit/core/.bkit/jsonl.md .bkit/core/.bkit/workflows.md .bkit/instructions.md docs/capabilities.md docs/data-schema.md docs/deployments.md docs/security.md docs/testing.md

0/24 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 2 over-long lines were shortened; each says so inline.
> [bkit] TRUNCATED — kept 1954 of 5153 lines (162 KB of 447 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
