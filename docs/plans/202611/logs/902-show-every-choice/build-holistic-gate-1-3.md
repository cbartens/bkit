
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js

 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 58276ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 701ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1338ms
     ✓ keeps a queue-only contender from changing another gate's evidence 966ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 1418ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2279ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1016ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 573ms
     ✓ uses tested on a local formal row with no source discriminator 1631ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2985ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2017ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2688ms
     ✓ diagnostic comparison runs each unchanged failed file once 870ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 712ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 414ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 650ms
     ✓ cannot verify a comparison when the runner edits the tracked source 747ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1309ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 710ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2490ms
     ✓ does not attribute a later report generation to the original suite 1050ms
     ✓ compares distinct classes in one file with one runner invocation 1037ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2314ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 672ms
     ✓ keeps gate generations separate across resume and reused log retries 1392ms
     ✓ recognizes passing reports and custom logs by captured provenance 864ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2521ms
     ✓ rejects source edits and unsafe generated output claims 3720ms
     ✓ invalidates passing observations when source or capture changes during comparison 2482ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 358ms
     ✓ a CI run that cannot settle the base falls back to the local run 1589ms
     ✓ a pull_request-event CI run at the base sha does not settle none 320ms
     ✓ adopt follows the run's runtimeWorktrees 574ms
     ✓ preserves pinned plain base numbers and nested-report case order 1319ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1365ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3122ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1774ms
     ✓ refuses to overwrite a symlink target at --out 1241ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 743ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1343ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 129812ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 311ms
     ✓ a refused --continue carries git's own reason 302ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 559ms
     ✓ produces byte-identical output to merge=union 475ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 394ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 328ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 582ms
     ✓ refuses a lockfile whose regenerate command fails 322ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 477ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 364ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 341ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 389ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 343ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 407ms
     ✓ resolves a conflict in each of two replayed commits across rounds 329ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 320ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 497ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 464ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 338ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 303ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 308ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 326ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 394ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 328ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 367ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 320ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 670ms
     ✓ runs exactly one git push 606ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 541ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 809ms
     ✓ --require-ci pushes as-is when dev has not moved 313ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 593ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 852ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 594ms
     ✓ --mode=abort pushes when the branch has no open PR 407ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 510ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 775ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 403ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 482ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1908ms
     ✓ skip-ci HEAD on the replay is refused 311ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 799ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1220ms
     ✓ a level local dev is a plain push, recording nothing extra 383ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 586ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 439ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 397ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 363ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 369ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 447ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 424ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 429ms
   ✓ branches scan-diff (41)
     ✓ scan-diff recognizes a suite moved into a differe… 374ms
     ✓ scan-diff does not let unrelated additions hide a… 332ms
     ✓ scan-diff attributes deletion to its old test ins… 305ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 330ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 348ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 974ms
     ✓ a title that already carries the marker is left alone 465ms
     ✓ with no open PR: pushes the marker commit and edits no title 627ms
     ✓ a re-run is deduped: no second marker commit 578ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 603ms
     ✓ --title-set skips gh entirely 325ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 654ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1224ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 638ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1338ms
     ✓ continues only the explicitly recorded target through the public merge command 925ms
     ✓ fetches the unseen feature head before classifying the base 638ms
     ✓ fast forwards the feature before either base path is chosen 1330ms
     ✓ merges divergent feature tips without rebasing either side 777ms
     ✓ continues the feature merge before starting a dev merge 1213ms
     ✓ publishes local code with a CI running head before bookkeeping 1367ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1792ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1231ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 932ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 706ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1411ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 638ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 721ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1095ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 660ms
   ✓ branches sync (34)
     ✓ Path B once dev moved; --head checks a given commit 359ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 391ms
     ✓ --merge-docs merges dev when docs/ is behind 437ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 417ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 595ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 591ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 505ms
     ✓ --merge-docs skips an empty bkit:generate script 465ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 376ms
     ✓ --merge-docs never merges on dev itself 342ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 509ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 509ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 474ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 516ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 630ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 618ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 798ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 941ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 625ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 809ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 578ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 708ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 478ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 584ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 556ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 487ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1457ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 421ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 825ms
     ✓ a failed install stops ship (16) 502ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 418ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 403ms
     ✓ exits 10 when the fetch fails 313ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 508ms
     ✓ names only the file whose branch version never reached dev 515ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 508ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 568ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 374ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1179ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1056ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1039ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1066ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2189ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2849ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 389ms
     ✓ local: names unpushed dev as the cause when the branch carries it 455ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 487ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1377ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1292ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 960ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3986ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 931ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1122ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 886ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 600ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1332ms
     ✓ land removes the worktree when only the copied .env is untracked 1034ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 858ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 944ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1591ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 972ms
     ✓ landPr refuses a main-based PR without retrying 556ms
     ✓ landPr refuses when the PR base is unknown 649ms
     ✓ PR not open (closed): stops (17) at once, no retry 839ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 400ms
     ✓ --attempt names the merge round in a fix commit 365ms
     ✓ commits a rewritten and a deleted tracked file 375ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 316ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 300ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 353ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 337ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 304ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 401ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 343ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 142048ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 443ms
   ✓ bkit workflows fail (48)
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 466ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 351ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 340ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 320ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 318ms
       ✓ counts subagents of an earlier chat the run's session rows name 363ms
     ✓ writes one completeness row per close 375ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 361ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 325ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 316ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 302ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 302ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 344ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 328ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 377ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 344ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 813ms
     ✓ --flush with nothing to record commits and pushes nothing 417ms
     ✓ --flush carries the named worktree's logs into the dev commit 765ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1176ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1505ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1226ms
     ✓ closePr titles the PR by the record it carries 1375ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12233ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1734ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1876ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1078ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1306ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1258ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1324ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1118ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1728ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11812ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1066ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1111ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1410ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1081ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1034ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1326ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1225ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1130ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1010ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1171ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1089ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1778ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1902ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1869ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1170ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1134ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2164ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1116ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1127ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 10, the push refused → route stop with the not-pushed line 414ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 544ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 788ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 981ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 803ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1003ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 922ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 835ms
     ✓ --push on dev never carries a row whose references name another feature 804ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 746ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1435ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1010ms
     ✓ --push commits in the named worktree, not the checkout it runs from 371ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 864ms
     ✓ preserves unlanded file deletions and ledger additions on close 1747ms
     ✓ preserves dirty work and uncertain branch evidence during close 1746ms
     ✓ preserves a local feature ref changed after its cleanup proof 1811ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 968ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 740ms
     ✓ a close that landed releases the lock 911ms
     ✓ removes the worktree before it releases the lock 913ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1942ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12259ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2692ms
       ✓ closePr refuses when the PR base is unknown 1291ms
     ✓ leaves a worktree no workflow created, and its branch, in place 884ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 308ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 462ms
     ✓ record is present after workflows close and before the push 381ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 894ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 839ms
       ✓ a run closed by workflow-failed keeps no parked copy 842ms
       ✓ a run closed by workflow-done keeps no parked copy 867ms
       ✓ a FAILED run gets no row 880ms
       ✓ a DONE run gets no row 865ms
     ✓ failed handover from dev removes the record and keeps recorded paths 764ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 312ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 46984ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1140ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 997ms
   ✓ bkit tests run (14)
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 418ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 418ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 500ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 419ms
   ✓ bkit tests run --artifact (5)
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 404ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 458ms
     ✓ numbers runs within the workflow's active run and per step 522ms
     ✓ tests run --file records the tested snapshot on its test-run row 446ms
     ✓ a PASS test-run row records no failed tests 477ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 308ms
     ✓ preserves the formal result when local evidence capture is unavailable 589ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 353ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 320ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 556ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 611ms
     ✓ --since-pass-of skips failing runs and steps it does not name 652ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 502ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 623ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 361ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 704ms
     ✓ a failed importer search runs the whole check 340ms
     ✓ --changed-since=feature-base starts at the feature's start commit 366ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 777ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 408ms
     ✓ a failing required push gate leaves the failed marker 386ms
     ✓ uncommitted code blocks the receipt until it is committed 350ms
     ✓ only the required push gate records a receipt 306ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 408ms
   ✓ bkit tests red / green (57)
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 440ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 360ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 459ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 424ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 316ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 569ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 370ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 312ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 459ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 351ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 568ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 313ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 544ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 424ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 390ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 407ms
       ✓ green leaves a changed test the plan no longer names out of changed 433ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 477ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 338ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 558ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 366ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 546ms
     ✓ green: lists each gap kind, with the runner output 516ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 453ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 468ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 563ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 382ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 348ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 331ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 545ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 527ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 528ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 1018ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 824ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 510ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 128019ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 920ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 5862ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 741ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 591ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 569ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 700ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1129ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1305ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 624ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 507ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 511ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 500ms
     ✓ design installs dependencies like build and debug 520ms
     ✓ plan installs dependencies like build and debug 524ms
     ✓ design stops on a failed install (5) 517ms
     ✓ plan stops on a failed install (5) 531ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 516ms
     ✓ tracks origin/feat/{fid} when only the remote has it 639ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 505ms
     ✓ reports a package manager that could not run (127) apart from a failed install 591ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1059ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1890ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1835ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1491ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1272ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1311ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1564ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1408ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 883ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1176ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 971ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 919ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1303ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1462ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1250ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1493ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1298ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1187ms
     ✓ build: a leftover in a path with a space is set aside 1364ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1113ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1179ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1303ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1273ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1240ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1387ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1267ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1359ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1128ms
     ✓ build: restoring a file over a fully saved directory succeeds 971ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 901ms
     ✓ build: saves an ignored submodule commit alone 1453ms
     ✓ build: saves an ignored submodule commit beside a source edit 1449ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1749ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1326ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1364ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 829ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 876ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 967ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1001ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1202ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1150ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1144ms
     ✓ build: honors a stable excludes file with different case in the config 1103ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 914ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1187ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1241ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1130ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1164ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1052ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1621ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1097ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1126ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1023ms
     ✓ build: a submodule with a changed commit survives resume 1938ms
     ✓ build: a submodule with an inner edit survives resume 1754ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1749ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1359ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1329ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1556ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1797ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1211ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1162ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1164ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1392ms
     ✓ commits leftovers when a copy entry points outside the checkout 1152ms
     ✓ never commits the entries setup copies in from the main checkout 1193ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1336ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 589ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 579ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 599ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 600ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 584ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 612ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 920ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1165ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1205ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 597ms
     ✓ leaves a clean worktree's history alone 1044ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1322ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1709ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1567ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1822ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1972ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1636ms
     ✓ does not mark a resumed worktree it did not create 835ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 367ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 473ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 749ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1025ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 638ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (247 tests) 46031ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 971ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 593ms
     ✓ a failed commit leaves no row staged in the index 480ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 647ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 455ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 331ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 306ms
     ✓ writeStepRow refuses when a recorded path changed 371ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 408ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 300ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 399ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 372ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 319ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 472ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 332ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 350ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 883ms
     ✓ the gaps-remediate and holistic steps build the output too 1017ms
     ✓ a step that is not a code step never runs bkit:generate 547ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 790ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 786ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 794ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 872ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 894ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 765ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 323ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 889ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 611ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 442ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 685ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1491ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 375ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 388ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 407ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 316ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 371ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 318ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 541ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 1155ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 313ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 711ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (23 tests) 32181ms
   ✓ the planned-test lock across groups (7)
     ✓ a persisted cross-group code change remains readable by later steps and green 1557ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 965ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 1427ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 1213ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 1234ms
     ✓ blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step 1414ms
     ✓ blocks a code step from reopening tests red with a crafted --plan file under logs/ 1161ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 785ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 741ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 740ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 745ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 687ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 399ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 446ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 483ms
     ✓ the code step's refusal identifies the recorded red to restore 458ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 804ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 2597ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 3797ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 3854ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 3409ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 976ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 2289ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 49653ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1022ms
   ✓ preserves the requested event for selected-workflow verification 910ms
   ✓ requires selected other-workflow success at the exact pushed head 1228ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 966ms
     ✓ a CI selection keeps the failed job names, capstone left out 1040ms
     ✓ filters branch and PR discovery by configured workflow and exact head 371ms
     ✓ freezes explicit workflow run attempt and all failed job pages 334ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 610ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 756ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 429ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 604ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 748ms
     ✓ checks the named repository base and fails closed on missing evidence 402ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 354ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 381ms
     ✓ rejects MCP capstone jobs belonging to another run 517ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 388ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 465ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1047ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 434ms
     ✓ a failed re-trigger push names the cause in the log 664ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 687ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 867ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 451ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 426ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 418ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 528ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 557ms
     ✓ CLI: verdict JSON, body scan, exit codes 401ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 605ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 813ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 819ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 824ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 325ms
     ✓ re-trigger on dev only uses the record of its own FID 420ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 544ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 436ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1146ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 966ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 552ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 511ms
     ✓ debug: a failure test run is a failed run 553ms
     ✓ debug: a timed_out test run is a failed run 523ms
     ✓ debug: a startup_failure test run is a failed run 562ms
     ✓ debug: a test run still in progress or cancelled is not returned 493ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 515ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 568ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 925ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 322ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 387ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 429ms
     ✓ --file and --step go together 363ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1873ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 311ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 318ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 313ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 374ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 372ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 391ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 394ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 388ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 40312ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 701ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 779ms
     ✓ says so when the adopted worktree has no hooks directory 433ms
     ✓ does not report a ~ hooks directory that exists 321ms
     ✓ names no package install for a missing hooks directory outside the checkout 330ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 323ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 449ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 486ms
     ✓ debug in place on dev from a linked worktree records its own checkout 520ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 492ms
     ✓ a new run of the same FID rewrites startSha 778ms
     ✓ a resume of the same FID reuses the record 595ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 688ms
       ✓ drops a commit id that is not on the branch 732ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 779ms
       ✓ writes an empty commit list when the run has no run-commits row 805ms
       ✓ ignores a row from before the open run started 798ms
       ✓ restores the commits from the row on origin/dev when the handover landed 994ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 993ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 909ms
       ✓ ignores the row on origin/dev when the run there is closed 991ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 853ms
         ✓ wins over the row on origin/dev, which is then not needed 1096ms
         ✓ wins over the row in the checkout's own log while the run is open 1025ms
         ✓ still drops a commit id that is not on the branch 1087ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1036ms
         ✓ is ignored when it was parked for another workflow 1196ms
         ✓ is removed once the record is rebuilt 1110ms
         ✓ is removed when the live record already stands for the open run 792ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 404ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 416ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 582ms
     ✓ a stale record without a lock is replaced 634ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 474ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1627ms
     ✓ names inherited commits and ship recovery in the refusal 388ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 538ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 470ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 432ms
       ✓ preserves staged-only mode during landed cleanup 461ms
       ✓ preserves staged-only type during landed cleanup 464ms
       ✓ preserves staged-only deletion during landed cleanup 530ms
       ✓ removes landed staged content when both index and working contents are on dev 614ms
       ✓ deletes the proved local and remote branch at their landed tips 755ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1146ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 869ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 893ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 391ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 16382ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2186ms
     ✓ a foreign commit made mid-run never reaches the remote 2055ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2064ms
     ✓ push from a level local dev is a plain push 1041ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2203ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1418ms
     ✓ two records on dev: each push selects its own FID's commits 2135ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 920ms
     ✓ close commit tree excludes foreign files 1125ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1233ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (157 tests) 18818ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 477ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 306ms
     ✓ commits a deleted literal file and a filename beginning with two dots 342ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ --path records its commit on the run's record, like every other commit mode 428ms
     ✓ a recorded ledger commits only the rows the run appended 432ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 507ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 425ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 328ms
     ✓ under --mode=commit counts the squashed paths as something to commit 322ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1641ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 26080ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 842ms
     ✓ runs code.ts through its declared gate in the built checkout 955ms
     ✓ runs code.ts through its declared gate in the built checkout 880ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 704ms
     ✓ runs an audit template's project-section change through bkit:gate:min 859ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 636ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 689ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 672ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 438ms
     ✓ runs the full gate for replayed debug code 679ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 836ms
     ✓ installs local dependencies against the built target tree 903ms
     ✓ runs the configured frozen install even without root dependencies 758ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 769ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 825ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 824ms
     ✓ never pushes local dev commits missing from origin/dev 803ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1455ms
     ✓ dev moved before every push: exhausted, nothing landed 2266ms
     ✓ any other refusal is returned, not retried 936ms
     ✓ pushToDev replays a commit range onto origin/dev 908ms
     ✓ a replay retries on the new dev when dev moved 1501ms
     ✓ pushToDev log line names what it lands 729ms
     ✓ runs no git hooks in the throwaway checkout, and says so 671ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 721ms
     ✓ a push that fails without a server answer is returned once, never retried 614ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 971ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 902ms
     ✓ lands from a clone whose fetch refspec omits dev 848ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 253383ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 17622ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1014ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 899ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 529ms
     ✓ node — with no report path the test file is left as it was 17589ms
     ✓ bats — with no report path the test file is left as it was 947ms
     ✓ node — with no report path the test file is left as it was 1025ms
     ✓ vitest — with no report path the test file is left as it was 498ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 307ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 180653ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 347ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 313ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 490ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 422ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30481ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 11128ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 565ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 321ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 372ms
     ✓ runs the --fallback gate even when no file changed, as it did before 391ms
     ✓ exits 4 when the gate could not run 500ms
     ✓ changed-since exits 81 with the holder read from the status file 400ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 452ms
     ✓ exits 1 when the gate exits 75 and writes no status file 418ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 784ms
     ✓ lists the same file when it is left uncommitted 415ms
     ✓ leaves out a file only the previous step's own commit touched 492ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 467ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 546ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 643ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 535ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 682ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 12916ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 525ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 394ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2093ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 4384ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 687ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 972ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 865ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 15803ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 403ms
     ✓ prs open still opens against any other base 404ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 814ms
     ✓ refuses merged entry when current feature evidence cannot be read 327ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 316ms
   ✓ bkit prs probe (7)
     ✓ reports a CI-suppressing token in the title, any spelling, else null 400ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 389ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ exits 80 without updating when gh cannot read dev's required checks 305ms
   ✓ bkit prs checks (7)
     ✓ is not green when a check failed, naming it (exit 1) 349ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 343ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 311ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 10300ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 5672ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2641ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1983ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 4565ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 339ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 5346ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 431ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 7822ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 698ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 300ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 308ms
     ✓ --reset-log empties the step's clamp log before the record lands 437ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 372ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 392ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 2605ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 341ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 570ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4429ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 524ms
     ✓ workflow progress command wiring progress specialized completion producers 2225ms
     ✓ progress excludes noncompletions 762ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1448ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 500ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 3315ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1306ms
     ✓ runGit names ENOBUFS when output passes the limit 453ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 438ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1465ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1174ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (164 tests) 6842ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 321ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 564ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 630ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (112 tests) 1919ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1077ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 2780ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 318ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1518ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 151ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 358ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 42ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 33ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (354 tests) 361ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (112 tests) 55ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 27ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 4ms

 Test Files  45 passed (45)
   Affected  45 of 255 test files (related to 3 files)
      Tests  3905 passed (3905)
   Start at  23:47:57
   Duration  273.99s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796305676732-6452-37a15d03a461-9bbjmD/reports/vitest-6670.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts .bkit/core/engine/audits/workflows/generated-marker.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts

 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (23 tests) 8ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (30 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 5ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (16 tests) 4ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests) 165ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 132958ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 394ms
   ✓ bkit workflows fail (48)
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 439ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 329ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 323ms
   ✓ bkit workflows close (27)
     ✓ writes one completeness row per close 357ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 335ms
   ✓ bkit workflows handover (61)
     ✓ handover --push commits the record when a copy entry points outside the checkout 301ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 678ms
     ✓ --flush with nothing to record commits and pushes nothing 357ms
     ✓ --flush carries the named worktree's logs into the dev commit 652ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 875ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1290ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1292ms
     ✓ closePr titles the PR by the record it carries 1323ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12275ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1676ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1800ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1013ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1229ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1375ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1338ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1041ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1679ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11912ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1205ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1024ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1366ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1014ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1020ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1140ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1122ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1137ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1007ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1116ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1045ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1838ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1870ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1849ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1109ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1049ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1744ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1065ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1065ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 10, the push refused → route stop with the not-pushed line 712ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 356ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 740ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 862ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 712ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 845ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 722ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 722ms
     ✓ --push on dev never carries a row whose references name another feature 716ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 697ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1276ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 811ms
     ✓ --push commits in the named worktree, not the checkout it runs from 334ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 820ms
     ✓ preserves unlanded file deletions and ledger additions on close 1616ms
     ✓ preserves dirty work and uncertain branch evidence during close 1599ms
     ✓ preserves a local feature ref changed after its cleanup proof 1603ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 889ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 663ms
     ✓ a close that landed releases the lock 858ms
     ✓ removes the worktree before it releases the lock 852ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1474ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11981ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2362ms
       ✓ closePr refuses when the PR base is unknown 1247ms
     ✓ leaves a worktree no workflow created, and its branch, in place 746ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 407ms
     ✓ record is present after workflows close and before the push 405ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 829ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 812ms
       ✓ a run closed by workflow-failed keeps no parked copy 808ms
       ✓ a run closed by workflow-done keeps no parked copy 800ms
       ✓ a FAILED run gets no row 804ms
       ✓ a DONE run gets no row 814ms
     ✓ failed handover from dev removes the record and keeps recorded paths 736ms

 Test Files  6 passed (6)
      Tests  421 passed (421)
   Start at  23:52:31
   Duration  133.22s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796305676732-6452-37a15d03a461-9bbjmD/reports/vitest-8531.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts dist/commands/workflow/workflows.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
