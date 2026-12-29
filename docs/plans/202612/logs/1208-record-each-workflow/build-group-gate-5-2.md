
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/workflows.js dist/shared/chats.js docs/capabilities.md docs/observability.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/workflows.js dist/shared/chats.js docs/capabilities.md docs/observability.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 192504ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 579ms
     ✓ produces byte-identical output to merge=union 482ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 383ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 318ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 628ms
     ✓ refuses a lockfile whose regenerate command fails 396ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 457ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 435ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 398ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 311ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 335ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 424ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 381ms
     ✓ resolves a conflict in each of two replayed commits across rounds 347ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 349ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 486ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 391ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 357ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 339ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 326ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 320ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 358ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 314ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 379ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 448ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 358ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1575ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1894ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 685ms
     ✓ runs exactly one git push 639ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 594ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 5807ms
     ✓ --require-ci pushes as-is when dev has not moved 309ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 630ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 957ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 585ms
     ✓ --mode=abort pushes when the branch has no open PR 488ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 370ms
     ✓ --open-pr carries the MCP answer and skips gh 336ms
     ✓ --mode=abort on dev pushes plainly without probing 368ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1033ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 501ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 587ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2354ms
     ✓ skip-ci HEAD on the replay is refused 879ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1063ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1493ms
     ✓ a level local dev is a plain push, recording nothing extra 513ms
     ✓ a record with no commits pushes nothing 372ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 774ms
     ✓ a rewritten branch is refused, never forced 355ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 576ms
     ✓ refuses a detached HEAD (exit 5) 388ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 507ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 506ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 486ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 648ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 545ms
     ✓ an up-to-date branch is a no-op 354ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 561ms
   ✓ branches scan-diff (41)
     ✓ scan-diff reports a skip moved onto a different t… 424ms
     ✓ scan-diff does not cancel a skip moved between am… 2049ms
     ✓ scan-diff does not match the same leaf test name … 323ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 300ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 359ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 402ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 353ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 303ms
     ✓ scan-diff finds an added skip 302ms
     ✓ scan-diff ignores a skip predating the base 301ms
     ✓ scan-diff reports a disabled test with its line 356ms
     ✓ scan-diff reports an assertion re-added only outside the test file 302ms
     ✓ scan-diff finds an added pytest mark skip 328ms
     ✓ scan-diff finds an added unittest skip 313ms
     ✓ scan-diff finds an added bare skip call 412ms
     ✓ scan-diff ignores a quoted skip in a documentation file 321ms
     ✓ scan-diff reports a deleted test file 304ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1128ms
     ✓ a title that already carries the marker is left alone 539ms
     ✓ with no open PR: pushes the marker commit and edits no title 576ms
     ✓ a re-run is deduped: no second marker commit 721ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 3689ms
     ✓ --title-set skips gh entirely 311ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 620ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2025ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 687ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1478ms
     ✓ continues only the explicitly recorded target through the public merge command 1051ms
     ✓ fetches the unseen feature head before classifying the base 781ms
     ✓ fast forwards the feature before either base path is chosen 1621ms
     ✓ merges divergent feature tips without rebasing either side 907ms
     ✓ continues the feature merge before starting a dev merge 3767ms
     ✓ publishes local code with a CI running head before bookkeeping 1701ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7224ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1366ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 952ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 738ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1471ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 766ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1012ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1600ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 835ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 5454ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 494ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 570ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 306ms
     ✓ Path B once dev moved; --head checks a given commit 453ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 434ms
     ✓ --merge-docs merges dev when docs/ is behind 605ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 554ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 780ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 868ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 798ms
     ✓ --merge-docs skips an empty bkit:generate script 728ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 641ms
     ✓ --merge-docs never merges on dev itself 532ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 758ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 710ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 681ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 709ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 380ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 909ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 879ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1143ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 894ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 904ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1136ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 840ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 943ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 608ms
     ✓ refuses --merge-docs with --head, and an unknown --head 304ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 786ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 856ms
     ✓ sync writes --sentinel under a linked folder inside the repository 653ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 663ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 700ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 821ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 376ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 330ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2100ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 602ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1127ms
     ✓ a failed install stops ship (16) 752ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 658ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 610ms
     ✓ exits 10 when the fetch fails 469ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 335ms
     ✓ preserves unlanded file type changes in the shared landed comparison 342ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 741ms
     ✓ names only the file whose branch version never reached dev 750ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 733ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 848ms
     ✓ a path under a directory named : that dev never touched is not reported landed 355ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1256ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1360ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1483ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1519ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3371ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3718ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 651ms
     ✓ local: names unpushed dev as the cause when the branch carries it 782ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 819ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1729ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1602ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1305ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5718ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1452ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1401ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1205ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 852ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1888ms
     ✓ land removes the worktree when only the copied .env is untracked 1523ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1203ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1279ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2450ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1577ms
     ✓ landPr refuses a main-based PR without retrying 672ms
     ✓ landPr refuses when the PR base is unknown 627ms
     ✓ PR not open (closed): stops (17) at once, no retry 799ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 528ms
     ✓ --attempt names the merge round in a fix commit 530ms
     ✓ commits a rewritten and a deleted tracked file 530ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 453ms
     ✓ reports undeclared and runs nothing with no scripts 328ms
     ✓ reports undeclared and runs nothing with an empty script 324ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 471ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 648ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 381ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 492ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 481ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 487ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 765ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 197666ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 54332ms
     ✓ a foreign commit made mid-run never reaches the remote 25553ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 31282ms
     ✓ push from a level local dev is a plain push 1130ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 17699ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 16170ms
     ✓ two records on dev: each push selects its own FID's commits 17965ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 981ms
     ✓ close commit tree excludes foreign files 15789ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 16763ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (264 tests) 205920ms
   ✓ bkit workflows start (21)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 502ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 439ms
       ✓ names the host with no session field when the host sets no chat-id variable 527ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 444ms
       ✓ workflows start writes a session row with platform unknown when no host is found 435ms
       ✓ a run resumed in another host gets a second session row naming that host 762ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 692ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 550ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 474ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 477ms
   ✓ bkit workflows close (30)
     ✓ context peaks (5)
       ✓ records each agent type's peak from the closing Claude Code session 304ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 415ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1622ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 2202ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 445ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 328ms
     ✓ defaults the close row to ending done 342ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 321ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 346ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 318ms
     ✓ always writes the telemetry, whatever the runtime 2237ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 3259ms
     ✓ appends the completeness row before the workflow-done row 310ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 328ms
     ✓ writes one completeness row per close 508ms
     ✓ still closes when the completeness check throws 324ms
     ✓ still closes when the completeness row write throws 317ms
     ✓ ship: run.pr, size of the squash commit, and coverage 391ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 524ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 329ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 304ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 419ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 392ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 356ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 339ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 379ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 300ms
     ✓ --number without --outbox is a usage error 312ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 362ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 322ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 321ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 891ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 326ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 346ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 312ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1084ms
     ✓ --flush with nothing to record commits and pushes nothing 427ms
     ✓ --flush carries the named worktree's logs into the dev commit 788ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1132ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2031ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1514ms
     ✓ closePr titles the PR by the record it carries 1454ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13703ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1988ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2437ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4305ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1266ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2018ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1379ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1182ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1980ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 18634ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1343ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1461ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1722ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 5886ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1275ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1512ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1532ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1784ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1660ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1662ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1523ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2417ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2484ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2566ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1559ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1593ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2348ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1590ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1572ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 440ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 324ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 830ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 404ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 453ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1208ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1418ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1167ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1379ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1088ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 951ms
     ✓ --push on dev never carries a row whose references name another feature 1016ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1037ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2131ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1255ms
     ✓ --push commits in the named worktree, not the checkout it runs from 522ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1456ms
     ✓ preserves unlanded file deletions and ledger additions on close 2629ms
     ✓ preserves dirty work and uncertain branch evidence during close 2861ms
     ✓ preserves a local feature ref changed after its cleanup proof 2995ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1426ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1084ms
     ✓ a close that landed releases the lock 1466ms
     ✓ removes the worktree before it releases the lock 1450ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2129ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13042ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3420ms
       ✓ closePr refuses when the PR base is unknown 1832ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1133ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 473ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 509ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 718ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 421ms
     ✓ a second run's record does not let this FID's close commit 401ms
     ✓ record is present after workflows close and before the push 663ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1344ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1179ms
       ✓ a run closed by workflow-failed keeps no parked copy 1263ms
       ✓ a run closed by workflow-done keeps no parked copy 1409ms
       ✓ a FAILED run gets no row 1247ms
       ✓ a DONE run gets no row 1102ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1029ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 459ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 397ms
     ✓ puts each --line after the summary, in flag order 320ms
     ✓ --summary prints the file and keeps a copy in --outbox 329ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 321ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (276 tests) 50689ms
   ✓ closed workflow runs do not supply a slop base to the full gate 717ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 472ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1838ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 954ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 876ms
   ✓ bkit tests run (14)
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 441ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 597ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 305ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 522ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 367ms
     ✓ a log under the outbox is named main-checkout relative in the record 350ms
     ✓ a log small enough is copied whole: not clamped, raw null 324ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 308ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1226ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 361ms
     ✓ numbers runs within the workflow's active run and per step 711ms
     ✓ tests run --file records the tested snapshot on its test-run row 488ms
     ✓ a FAIL test-run row records each failing case as file and name 342ms
     ✓ a PASS test-run row records no failed tests 705ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 615ms
     ✓ preserves the formal result when local evidence capture is unavailable 773ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 551ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 466ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 683ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 541ms
     ✓ --since-pass-of skips failing runs and steps it does not name 757ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 663ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 409ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 494ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 433ms
     ✓ a failed importer search runs the whole check 416ms
     ✓ --changed-since=feature-base starts at the feature's start commit 521ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 502ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 613ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 649ms
     ✓ uncommitted code blocks the receipt until it is committed 447ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 469ms
     ✓ only the required push gate records a receipt 368ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 445ms
   ✓ bkit tests red / green (48)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 413ms
     ✓ a planned test absent from a loaded report is a missing gap 402ms
     ✓ a file that fails to load is a red of kind red-not-loaded 357ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 466ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 480ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 311ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 822ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 386ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 517ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 639ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 386ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 377ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 400ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 387ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 354ms
       ✓ a resumed tests red skips a taken-over entry 652ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 358ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 489ms
     ✓ green: a passed-accepted test is already landed, not a gap 586ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 318ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 380ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 391ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 318ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 413ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 361ms
     ✓ green: lists each gap kind, with the runner output 315ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 520ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 384ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 325ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 432ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 630ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 649ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 75376ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1020ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1598ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1521ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2045ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2930ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1670ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 708ms
     ✓ uses tested on a local formal row with no source discriminator 1687ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3291ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2449ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3110ms
     ✓ diagnostic comparison runs each unchanged failed file once 1000ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 913ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 719ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 967ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1034ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1825ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 911ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3420ms
     ✓ does not attribute a later report generation to the original suite 1329ms
     ✓ compares distinct classes in one file with one runner invocation 1291ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2939ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 881ms
     ✓ keeps gate generations separate across resume and reused log retries 1700ms
     ✓ recognizes passing reports and custom logs by captured provenance 1085ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2605ms
     ✓ rejects source edits and unsafe generated output claims 5661ms
     ✓ invalidates passing observations when source or capture changes during comparison 3119ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1559ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 448ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 352ms
     ✓ copies the worktreeCopy entries into the base checkout 362ms
     ✓ a base file run that writes no report reads unknown 327ms
     ✓ a CI run that cannot settle the base falls back to the local run 1900ms
     ✓ a pull_request-event CI run at the base sha does not settle none 380ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 329ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 343ms
     ✓ the base test run does not inherit the hooks-off git config 402ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1438ms
     ✓ vitest — with no report path the test file is left as it was 763ms
     ✓ a run naming files of two kinds is refused as a usage error 335ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 443ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 556ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 328ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 381ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30498ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 32061ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 555ms
     ✓ names each net-new and worsened finding in the log and the JSON 455ms
     ✓ fails on a net score rise with no net count change 354ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 387ms
     ✓ treats a net score at or below 0.001 as float noise 396ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 394ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 354ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 357ms
     ✓ exits 4 on a dropped net field instead of silently passing 502ms
     ✓ exits 4 on no summary instead of silently passing 349ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2439ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 664ms
     ✓ a genuinely new finding fails the gate 494ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 497ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 452ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 477ms
     ✓ explicit globs can select ignored prose and nested checkout files 439ms
     ✓ exits 6 on a vale runtime error 435ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 333ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 343ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 385ms
     ✓ --target=main refuses a change to an audit template's project section only 351ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 328ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 464ms
     ✓ a failed commit leaves no row staged in the index 360ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 349ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 530ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 489ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 381ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 315ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 312ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 510ms
     ✓ a step that is not a code step never runs bkit:generate 392ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 669ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 726ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 695ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 899ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 665ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 830ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 408ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 473ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 448ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 521ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 398ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 463ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 451ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 671ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 393ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 41700ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ creates the PR with the github marker first and the plan in the bkit block 646ms
     ✓ always writes the marker, even with no plan 405ms
     ✓ retries a failed create once, and exits 5 when it fails twice 325ms
     ✓ prs open still opens against any other base 336ms
   ✓ bkit prs probe ship entry (3)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 303ms
   ✓ bkit prs merge (11)
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 346ms
   ✓ bkit prs update-branch (5)
     ✓ never reads dev's required checks without --only-if-required 539ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ updates when the repo cannot be resolved 477ms
   ✓ bkit prs checks (7)
     ✓ is not green when a check failed, naming it (exit 1) 518ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 304ms
   ✓ bkit prs verbose-ci (4)
     ✓ is a no-op when the title already says so 481ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 804ms
     ✓ runs an audit template's project-section change through bkit:gate:min 939ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 696ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 674ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 730ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 401ms
     ✓ runs the full gate for replayed debug code 558ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 834ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 572ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 645ms
     ✓ a push that fails without a server answer is returned once, never retried 597ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 931ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 707ms
     ✓ lands from a clone whose fetch refspec omits dev 557ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 34967ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 414ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 533ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 897ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 351ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 334ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 353ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 386ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 450ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 475ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 509ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 313ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 337ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 327ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 306ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1417ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 349ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 325ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 326ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 325ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 330ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 931ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1310ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1719ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 774ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 558ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 924ms
     ✓ plan installs dependencies like build and debug 575ms
     ✓ design stops on a failed install (5) 585ms
     ✓ plan stops on a failed install (5) 683ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 672ms
     ✓ tracks origin/feat/{fid} when only the remote has it 992ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 581ms
     ✓ reports a package manager that could not run (127) apart from a failed install 751ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1264ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1019ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1278ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1123ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1202ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1576ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1594ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1480ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1590ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1771ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1791ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 2431ms
     ✓ build: a submodule with an inner edit survives resume 2363ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1782ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1992ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1670ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2124ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2137ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 321ms
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 895ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1406ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 433ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (40 tests) 18413ms
   ✓ snapshotTree / changedBetween (6)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1206ms
     ✓ counts files committed since --base 551ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 604ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 635ms
     ✓ runs the --fallback gate even when no file changed, as it did before 875ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2541ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2140ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 856ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 5202ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1306ms
     ✓ runGit names ENOBUFS when output passes the limit 467ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 461ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1675ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1559ms
   ✓ selected CI context evidence (3)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 571ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 473ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 434ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 377ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (367 tests) 524ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2174ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2138ms
     ✓ malformed .mcp.json fails install instead of being overwritten 403ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2090ms
> [bkit] TRUNCATED HERE — 1068 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 148 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 800ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 883ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 552ms
 ✓ .bkit/core/engine/shared/chats.test.ts (23 tests) 268ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 196ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (307 tests) 168ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 69ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 31ms
(node:63113) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:63113) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 60ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 14ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 7ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 156337ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 393ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 393ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 489ms
     ✓ .husky/pre-push: empty stdin → gates still run 504ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 746ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 644ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 463ms
     ✓ .husky/pre-push: first and last lines name the log 529ms
     ✓ .husky/pre-push: the hook body runs once 495ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 803ms
     ✓ tag pushed with a branch → gates run 717ms
     ✓ branch with files no origin dev / main tip has → gates run 656ms
     ✓ dev push with the files origin/dev already has → gates run 624ms
     ✓ main push with the files origin/main already has → gates run 708ms
     ✓ no origin dev / main ref fetched → a branch push gates 627ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 780ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 559ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1051ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 794ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 949ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 814ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1114ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1009ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 854ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 819ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 801ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 813ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 789ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 914ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1202ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1049ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 1192ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 982ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 476ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 444ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 531ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 518ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 496ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 492ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 519ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 414ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 504ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 521ms
     ✓ .husky/pre-push: a gate fails → no disk prune 661ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 474ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 507ms
     ✓ a stale register stops the push before any gate runs 414ms
     ✓ bkit check fails → the push stops before any gate runs 486ms
     ✓ the dependency audit runs before any gate, when its script is present 471ms
     ✓ no dependency-audit script → skipped, the gates still run 432ms
     ✓ no register script → skipped, the gates still run 422ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 577ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 546ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 564ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 784ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 550ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 642ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 596ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 596ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 320ms
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 786ms
     ✓ branch with an open PR into dev, register current → push goes on 398ms
     ✓ branch with no open PR → no check, push goes on 499ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 472ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 421ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 834ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 571ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 571ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 939ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2052ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 2120ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1504ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2446ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1245ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1353ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1409ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1362ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1519ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1408ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1720ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1422ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1920ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1566ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1531ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1389ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1562ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1434ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1493ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2299ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2505ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1852ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2104ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1195ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1225ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1288ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1286ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1420ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1631ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1975ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1502ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1863ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1842ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1580ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1592ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1641ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1435ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1574ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1314ms
     ✓ .husky/pre-push: a code push still runs them 1395ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1770ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1702ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 1222ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 569ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 864ms
     ✓ untrusted .envrc still prints the direnv allow line 782ms
     ✓ no .envrc → no direnv call 594ms
     ✓ direnv not on PATH → gates run, no warning 1808ms
     ✓ CI set → no direnv call 612ms
     ✓ delete-only push through direnv exec → exit 0, no gate 464ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1190ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 1219ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1628ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 976ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1997ms
     ✓ open PR that merges cleanly → gates run, no message 2762ms
     ✓ no open PR → no fetch, gates run 1836ms
     ✓ gh not on PATH → warns, gates run 1359ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1399ms
     ✓ base fetch fails → warns, gates run 1631ms
     ✓ dev push → no PR lookup 1226ms
     ✓ min push of a conflicting PR → blocked 2143ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1536ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2120ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1752ms
     ✓ fork PR with the same head branch name → ignored, gates run 1698ms
     ✓ shallow clone → no base fetch, warns, gates run 1821ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1837ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1832ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2434ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 172249ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 386ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 398ms
     ✓ a refused --continue carries git's own reason 336ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 821ms
     ✓ produces byte-identical output to merge=union 524ms
     ✓ restores a trailing newline so the next append starts on its own line 313ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 327ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 476ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 487ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 735ms
     ✓ refuses a lockfile whose regenerate command fails 445ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 598ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 543ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 533ms
     ✓ refuses and aborts when both sides changed the hand-written region 318ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 355ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 439ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 502ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 354ms
     ✓ removes a stale sentinel when the rebase succeeds 361ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 595ms
     ✓ resolves a conflict in each of two replayed commits across rounds 442ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 389ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 574ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 452ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 502ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 342ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 480ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 395ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 303ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 441ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 320ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 457ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 428ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 397ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 502ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 569ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) when the base is unreachable in this clone 301ms
       ✓ skips (12) when nothing landed since the base 387ms
       ✓ runs (0) with the landed path count once dev moved 598ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 315ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 580ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 330ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 372ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 893ms
     ✓ runs exactly one git push 770ms
     ✓ --set-upstream records the upstream 332ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 677ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1087ms
     ✓ --require-ci pushes as-is when dev has not moved 431ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 788ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1104ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 305ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 636ms
     ✓ --mode=abort pushes when the branch has no open PR 538ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 399ms
     ✓ --open-pr carries the MCP answer and skips gh 372ms
     ✓ --mode=abort on dev pushes plainly without probing 378ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1112ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 633ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 710ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2277ms
     ✓ skip-ci HEAD on the replay is refused 444ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1137ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1704ms
     ✓ a level local dev is a plain push, recording nothing extra 567ms
     ✓ a record with no commits pushes nothing 473ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 753ms
     ✓ a rewritten branch is refused, never forced 375ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 627ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 528ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 527ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 545ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 659ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 309ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 704ms
     ✓ an up-to-date branch is a no-op 402ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 625ms
     ✓ a fetch that fails exits 10 304ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 401ms
     ✓ scan-diff still reports a new skip when its test … 420ms
     ✓ scan-diff reports a skip moved onto a different t… 340ms
     ✓ scan-diff does not cancel a skip moved between am… 304ms
     ✓ scan-diff does not spend an unchanged duplicate t… 337ms
     ✓ scan-diff recognizes a renamed test file 483ms
     ✓ scan-diff recognizes a suite moved into a differe… 407ms
     ✓ scan-diff does not let unrelated additions hide a… 406ms
     ✓ scan-diff attributes deletion to its old test ins… 409ms
     ✓ scan-diff consumes each moved assertion once and … 385ms
     ✓ scan-diff does not match identical assertions fro… 473ms
     ✓ scan-diff does not match the same leaf test name … 401ms
     ✓ scan-diff does not match a same-named test with d… 367ms
     ✓ scan-diff does not match a same-named test with c… 358ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 377ms
     ✓ --paths with no match exits 1 340ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 448ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 472ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 312ms
     ✓ --marker reads a diff over 1 MiB 337ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 425ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 412ms
     ✓ scan-diff finds an added skip 377ms
     ✓ scan-diff ignores a skip predating the base 372ms
     ✓ scan-diff reports a disabled test with its line 414ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 333ms
     ✓ scan-diff ignores a removed comment in a test file 341ms
     ✓ scan-diff ignores an assertion moved within the file 347ms
     ✓ scan-diff still reports a removed assertion 345ms
     ✓ scan-diff reports an assertion re-added only outside the test file 325ms
     ✓ scan-diff finds an added pytest mark skip 328ms
     ✓ scan-diff finds an added unittest skip 322ms
     ✓ scan-diff finds an added bare skip call 326ms
     ✓ scan-diff ignores a quoted skip in a documentation file 335ms
     ✓ scan-diff ignores a marker literal in a non-test source file 311ms
     ✓ scan-diff ignores an assertion whose expectation changed 303ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 364ms
     ✓ scan-diff reports a deleted test file 390ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1265ms
     ✓ a title that already carries the marker is left alone 868ms
     ✓ with no open PR: pushes the marker commit and edits no title 665ms
     ✓ a re-run is deduped: no second marker commit 837ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1243ms
     ✓ --title-set skips gh entirely 444ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 975ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1558ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 925ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2032ms
     ✓ continues only the explicitly recorded target through the public merge command 1459ms
     ✓ fetches the unseen feature head before classifying the base 998ms
     ✓ fast forwards the feature before either base path is chosen 2040ms
     ✓ merges divergent feature tips without rebasing either side 1249ms
     ✓ continues the feature merge before starting a dev merge 1870ms
     ✓ publishes local code with a CI running head before bookkeeping 1871ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2538ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1639ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1140ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 854ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1995ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 893ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1195ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1672ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 955ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1038ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 592ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 723ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 371ms
     ✓ Path B once dev moved; --head checks a given commit 528ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 574ms
     ✓ --merge-docs merges dev when docs/ is behind 666ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 619ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 952ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 867ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 844ms
     ✓ --merge-docs skips an empty bkit:generate script 608ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 639ms
     ✓ --merge-docs never merges on dev itself 480ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 797ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 752ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 745ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 692ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 420ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 843ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 992ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 972ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 995ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 760ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 943ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 712ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 818ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 656ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 599ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 675ms
     ✓ sync writes --sentinel under a linked folder inside the repository 639ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 581ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 644ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 606ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 303ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 399ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1839ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 658ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1140ms
     ✓ a failed install stops ship (16) 761ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 700ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 601ms
     ✓ exits 10 when the fetch fails 371ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 651ms
     ✓ names only the file whose branch version never reached dev 721ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 666ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 864ms
     ✓ a path under a directory named : that dev never touched is not reported landed 342ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 314ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1315ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1175ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1194ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1200ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2866ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3111ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 436ms
     ✓ local: names unpushed dev as the cause when the branch carries it 489ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 576ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1533ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1808ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1010ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4657ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 852ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1004ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1062ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 712ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1260ms
     ✓ land removes the worktree when only the copied .env is untracked 1011ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 839ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 938ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1592ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 956ms
     ✓ landPr refuses a main-based PR without retrying 543ms
     ✓ landPr refuses when the PR base is unknown 619ms
     ✓ PR not open (closed): stops (17) at once, no retry 642ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 396ms
     ✓ --attempt names the merge round in a fix commit 344ms
     ✓ commits a rewritten and a deleted tracked file 361ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 304ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 310ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 328ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 304ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 301ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (264 tests) 185009ms
   ✓ bkit workflows start (21)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 688ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 541ms
       ✓ a new run in the same chat gets its own session row 449ms
       ✓ names the host with no session field when the host sets no chat-id variable 620ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 485ms
       ✓ workflows start writes a session row with platform unknown when no host is found 572ms
       ✓ a run resumed in another host gets a second session row naming that host 998ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 320ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 862ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 533ms
     ✓ merged ship failure preserves label order while replacing stale next labels 563ms
     ✓ aborts a rebase only when one is in progress 350ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 325ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 694ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 600ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 603ms
     ✓ skips an error file in the log folder that is a directory 307ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 305ms
   ✓ bkit workflows close (30)
     ✓ context peaks (5)
       ✓ records each agent type's peak from the closing Claude Code session 463ms
       ✓ counts subagents of an earlier chat the run's session rows name 455ms
       ✓ records no context block, and still closes, outside a Claude Code session 436ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 542ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 724ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1038ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 645ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 392ms
     ✓ records ending held and publish false on the workflow-done row 373ms
     ✓ defaults the close row to ending done 363ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 386ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 398ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 395ms
     ✓ always writes the telemetry, whatever the runtime 340ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 340ms
     ✓ an unwritable stats path is logged and never fails the close 316ms
     ✓ appends the completeness row before the workflow-done row 389ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 366ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 374ms
     ✓ writes one completeness row per close 580ms
     ✓ leaves out the previous run's rows that share a second with this run's start 301ms
     ✓ still closes when the completeness check throws 373ms
     ✓ still closes when the completeness row write throws 354ms
     ✓ ship: run.pr, size of the squash commit, and coverage 406ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 621ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 369ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 344ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 452ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 477ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 496ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 421ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 444ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 312ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 395ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 380ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 421ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 442ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 352ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1039ms
     ✓ --flush with nothing to record commits and pushes nothing 508ms
     ✓ --flush carries the named worktree's logs into the dev commit 999ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1535ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1861ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1888ms
     ✓ closePr titles the PR by the record it carries 2091ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13727ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2632ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2826ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1511ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1825ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1574ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1772ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1653ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2588ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12779ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1682ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1589ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2048ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1619ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1569ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1723ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1800ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2024ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1553ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1753ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1547ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2374ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3134ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2944ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1454ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1593ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2488ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1689ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1648ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 477ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 310ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1045ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 357ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 665ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1084ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1392ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1056ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1063ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 859ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 939ms
     ✓ --push on dev never carries a row whose references name another feature 897ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 859ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1477ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1036ms
     ✓ --push commits in the named worktree, not the checkout it runs from 523ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1045ms
     ✓ preserves unlanded file deletions and ledger additions on close 2054ms
     ✓ preserves dirty work and uncertain branch evidence during close 1999ms
     ✓ preserves a local feature ref changed after its cleanup proof 1922ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1007ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 785ms
     ✓ a close that landed releases the lock 998ms
     ✓ removes the worktree before it releases the lock 1002ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2309ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12104ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2447ms
       ✓ closePr refuses when the PR base is unknown 1322ms
     ✓ leaves a worktree no workflow created, and its branch, in place 767ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 423ms
     ✓ record is present after workflows close and before the push 411ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 786ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 807ms
       ✓ a run closed by workflow-failed keeps no parked copy 778ms
       ✓ a run closed by workflow-done keeps no parked copy 811ms
       ✓ a FAILED run gets no row 776ms
       ✓ a DONE run gets no row 777ms
     ✓ failed handover from dev removes the record and keeps recorded paths 707ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 316ms

 Test Files  21 passed (21)
      Tests  2173 passed (2173)
   Start at  12:46:30
   Duration  185.29s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797129613899-17408-4df521ec57e0-atnRsr/reports/vitest-20470.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797129613899-17408-4df521ec57e0-atnRsr/reports/bats-oEaNfN tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 662 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 364 ms
ok 3 refresh drops a file deleted in the index from the build # in 327 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 368 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 97 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 64 ms
ok 7 an absent doc is built from the starter # in 49 ms
ok 8 a doc with one marker stops the run and is not written # in 48 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 47 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 46 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 47 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/workflows.js dist/shared/chats.js docs/capabilities.md docs/observability.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1739 of 3520 lines (145 KB of 289 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
