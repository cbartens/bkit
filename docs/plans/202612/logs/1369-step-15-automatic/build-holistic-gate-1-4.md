
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 56527ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 589ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1145ms
     ✓ keeps a queue-only contender from changing another gate's evidence 967ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1268ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2191ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1108ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 563ms
     ✓ uses tested on a local formal row with no source discriminator 1443ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2568ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 1907ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2495ms
     ✓ diagnostic comparison runs each unchanged failed file once 754ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 603ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 347ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 520ms
     ✓ cannot verify a comparison when the runner edits the tracked source 633ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1082ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 600ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2195ms
     ✓ does not attribute a later report generation to the original suite 946ms
     ✓ compares distinct classes in one file with one runner invocation 976ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2321ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 689ms
     ✓ keeps gate generations separate across resume and reused log retries 1528ms
     ✓ recognizes passing reports and custom logs by captured provenance 908ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2154ms
     ✓ rejects source edits and unsafe generated output claims 4033ms
     ✓ invalidates passing observations when source or capture changes during comparison 2406ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1270ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 363ms
     ✓ a CI run that cannot settle the base falls back to the local run 1449ms
     ✓ adopt follows the run's runtimeWorktrees 577ms
     ✓ preserves pinned plain base numbers and nested-report case order 1331ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1212ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3222ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1850ms
     ✓ refuses to overwrite a symlink target at --out 1252ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 754ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1300ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 71749ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 562ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1008ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 573ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1221ms
     ✓ continues only the explicitly recorded target through the public merge command 848ms
     ✓ fetches the unseen feature head before classifying the base 600ms
     ✓ fast forwards the feature before either base path is chosen 1283ms
     ✓ merges divergent feature tips without rebasing either side 770ms
     ✓ continues the feature merge before starting a dev merge 1172ms
     ✓ publishes local code with a CI running head before bookkeeping 1418ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1720ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1146ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 782ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 593ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1118ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 548ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 636ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 929ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 570ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 603ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 364ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 393ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 345ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 313ms
     ✓ --merge-docs merges dev when docs/ is behind 374ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 370ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 531ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 539ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 457ms
     ✓ --merge-docs skips an empty bkit:generate script 405ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 353ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 417ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 427ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 407ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 413ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 577ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 713ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 747ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 545ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 628ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 803ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 579ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 679ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 472ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 557ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 518ms
     ✓ sync writes --sentinel under a linked folder inside the repository 486ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 486ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 486ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 504ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1421ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 398ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 398ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 539ms
     ✓ a failed install stops ship (16) 515ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 452ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 411ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 449ms
     ✓ names only the file whose branch version never reached dev 472ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 448ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 535ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 502ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 932ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 943ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 970ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 973ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2045ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2432ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 375ms
     ✓ local: names unpushed dev as the cause when the branch carries it 461ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 471ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 894ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 975ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 793ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3775ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 944ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 931ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 933ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 959ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 550ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1371ms
     ✓ land removes the worktree when only the copied .env is untracked 1154ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 922ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1018ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1793ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1151ms
     ✓ landPr refuses a main-based PR without retrying 496ms
     ✓ landPr refuses when the PR base is unknown 428ms
     ✓ PR not open (closed): stops (17) at once, no retry 562ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 95937ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 459ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 392ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 328ms
       ✓ workflows start writes a session row with platform unknown when no host is found 333ms
       ✓ a run resumed in another host gets a second session row naming that host 563ms
   ✓ bkit workflows handover (62)
     ✓ handover --push commits the record when a copy entry points outside the checkout 310ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 662ms
     ✓ --flush with nothing to record commits and pushes nothing 344ms
     ✓ --flush carries the named worktree's logs into the dev commit 663ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 970ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1196ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 967ms
     ✓ closePr titles the PR by the record it carries 967ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11850ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1425ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1620ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 964ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1040ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1056ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1062ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1014ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1537ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11736ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 876ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 886ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1251ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 918ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 893ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1056ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1010ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1002ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 926ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1016ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 933ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1544ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1646ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1667ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1052ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 974ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1533ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 966ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 970ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 10, the push refused → route stop with the not-pushed line 316ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 804ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 974ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 766ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 930ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 823ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 819ms
     ✓ --push on dev never carries a row whose references name another feature 812ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 782ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1508ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 778ms
     ✓ --push commits in the named worktree, not the checkout it runs from 384ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1998ms
   ✓ --post on fail / links (6)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 478ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 455ms
     ✓ record is present after workflows close and before the push 513ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 779ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 809ms
       ✓ a run closed by workflow-failed keeps no parked copy 808ms
       ✓ a run closed by workflow-done keeps no parked copy 757ms
       ✓ a FAILED run gets no row 806ms
       ✓ a DONE run gets no row 792ms
     ✓ failed handover from dev removes the record and keeps recorded paths 722ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 353ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 323ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 535ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 436ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 601ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 53818ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 430ms
     ✓ produces byte-identical output to merge=union 429ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 343ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 389ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 320ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 371ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 356ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 343ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 363ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 304ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 313ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 333ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 393ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 350ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 367ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 398ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 600ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1025ms
     ✓ runs exactly one git push 615ms
     ✓ refuses with no branch checked out 304ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 499ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 806ms
     ✓ --require-ci pushes as-is when dev has not moved 323ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 619ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 822ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 419ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 775ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 420ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 457ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1354ms
     ✓ skip-ci HEAD on the replay is refused 304ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 796ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1100ms
     ✓ a level local dev is a plain push, recording nothing extra 378ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 512ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 466ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 383ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 368ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 369ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 498ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 462ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 453ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 323ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 331ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 707ms
     ✓ a title that already carries the marker is left alone 334ms
     ✓ with no open PR: pushes the marker commit and edits no title 349ms
     ✓ a re-run is deduped: no second marker commit 443ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 512ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 381ms
     ✓ --attempt names the merge round in a fix commit 355ms
     ✓ commits a rewritten and a deleted tracked file 358ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 302ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 315ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 334ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 311ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 327ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 319ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 672ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 56357ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 924ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 328ms
     ✓ aborts a rebase only when one is in progress 331ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 301ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 313ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 338ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 433ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 528ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 572ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 559ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 333ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 361ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 411ms
     ✓ workflows fail derives every closed-list cause and validates --cause 2131ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 527ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 726ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 463ms
     ✓ writes one completeness row per close 461ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 463ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 536ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 532ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 318ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 305ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 329ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 312ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 953ms
     ✓ preserves unlanded file deletions and ledger additions on close 1812ms
     ✓ preserves dirty work and uncertain branch evidence during close 1761ms
     ✓ preserves a local feature ref changed after its cleanup proof 1764ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 982ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 682ms
     ✓ a close that landed releases the lock 951ms
     ✓ removes the worktree before it releases the lock 1012ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1403ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11974ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2195ms
       ✓ closePr refuses when the PR base is unknown 1126ms
     ✓ leaves a worktree no workflow created, and its branch, in place 808ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 15705ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 302ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 303ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1759ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 347ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 39040ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 574ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 748ms
     ✓ says so when the adopted worktree has no hooks directory 333ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 387ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 386ms
     ✓ debug in place on dev from a linked worktree records its own checkout 398ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 408ms
     ✓ a new run of the same FID rewrites startSha 584ms
     ✓ a resume of the same FID reuses the record 590ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 679ms
       ✓ drops a commit id that is not on the branch 686ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 658ms
       ✓ writes an empty commit list when the run has no run-commits row 672ms
       ✓ ignores a row from before the open run started 665ms
       ✓ restores the commits from the row on origin/dev when the handover landed 827ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 720ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 603ms
       ✓ ignores the row on origin/dev when the run there is closed 637ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 566ms
         ✓ wins over the row on origin/dev, which is then not needed 697ms
         ✓ wins over the row in the checkout's own log while the run is open 608ms
         ✓ still drops a commit id that is not on the branch 635ms
         ✓ is ignored and removed when the checkout's log shows the run closed 629ms
         ✓ is ignored when it was parked for another workflow 696ms
         ✓ is removed once the record is rebuilt 651ms
         ✓ is removed when the live record already stands for the open run 655ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 321ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 315ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 350ms
     ✓ a stale record without a lock is replaced 384ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 1015ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 304ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 366ms
       ✓ preserves staged-only mode during landed cleanup 412ms
       ✓ preserves staged-only type during landed cleanup 431ms
       ✓ preserves staged-only deletion during landed cleanup 404ms
       ✓ removes landed staged content when both index and working contents are on dev 466ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 557ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 852ms
         ✓ still refuses appended friction rows as uncommitted 510ms
         ✓ still refuses friction rows alone as uncommitted 442ms
         ✓ still refuses another dirty path as uncommitted 508ms
         ✓ still refuses an edited committed row as uncommitted 559ms
         ✓ still refuses a removed committed row as uncommitted 543ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 497ms
       ✓ deletes the proved local and remote branch at their landed tips 554ms
       ✓ retains the remote branch when origin refuses its conditional deletion 780ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 634ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 640ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 464ms
       ✓ still refuses as not-landed when a branch file differs from local dev 436ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 300ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 679ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 407ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 601ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 331ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 25486ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 562ms
   ✓ requires selected other-workflow success at the exact pushed head 821ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 443ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 555ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 532ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 522ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 448ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1045ms
   ✓ bkit runs dispatch (21)
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 334ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 577ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 351ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 483ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 324ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 319ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 326ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1097ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 682ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 795ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 76292ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 17905ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1211ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1395ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 691ms
     ✓ node — with no report path the test file is left as it was 17900ms
     ✓ bats — with no report path the test file is left as it was 1274ms
     ✓ node — with no report path the test file is left as it was 1585ms
     ✓ vitest — with no report path the test file is left as it was 821ms
     ✓ a run naming files of two kinds is refused as a usage error 360ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 464ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 574ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 350ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 594ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 424ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30462ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (268 tests) 23966ms
   ✓ bkit decisions counts (43)
     ✓ Try again is offered for every base verdict 316ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 318ms
   ✓ bkit decisions route (22)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1553ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 968ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1142ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 730ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 883ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 524ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 305ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1000ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 317ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 26559ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 572ms
     ✓ runs an audit template's project-section change through bkit:gate:min 759ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 607ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 646ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 620ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 365ms
     ✓ runs the full gate for replayed debug code 471ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 716ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 571ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 564ms
     ✓ a push that fails without a server answer is returned once, never retried 491ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 749ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 685ms
     ✓ lands from a clone whose fetch refspec omits dev 565ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 636ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 24141ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 414ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 434ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2405ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 557ms
     ✓ a genuinely new finding fails the gate 420ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 448ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 443ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 522ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 343ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 382ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 413ms
   ✓ bkit steps finish (34)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 336ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ the gaps-remediate and holistic steps build the output too 932ms
     ✓ an empty bkit:generate script counts as undeclared 315ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 602ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 580ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 581ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 387ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 609ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 775ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 422ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 425ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 385ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 459ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 379ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 458ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 504ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 627ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 394ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 688ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 474ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 640ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 438ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 321ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 490ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 306ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 14000ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 488ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1544ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1634ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 362ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 786ms
     ✓ a third run moves run 2's files into build-run-2 428ms
     ✓ a name clash in build-run-n fails the start and moves nothing 362ms
     ✓ context brief --next returns group 1 after the move 681ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 238554ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 538ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 789ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1069ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 530ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 432ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 437ms
     ✓ plan installs dependencies like build and debug 438ms
     ✓ design stops on a failed install (5) 437ms
     ✓ plan stops on a failed install (5) 488ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 427ms
     ✓ tracks origin/feat/{fid} when only the remote has it 517ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 428ms
     ✓ reports a package manager that could not run (127) apart from a failed install 474ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 985ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 831ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 919ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 833ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 818ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1217ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1230ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1146ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1242ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1200ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1045ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 1828ms
     ✓ build: a submodule with an inner edit survives resume 1657ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1404ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1400ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1287ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1470ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1560ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1192ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 345ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1715ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 627ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 636ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 468ms
     ✓ numbers runs within the workflow's active run and per step 510ms
     ✓ a PASS test-run row records no failed tests 496ms
     ✓ preserves the formal result when local evidence capture is unavailable 622ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 554ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 415ms
     ✓ --since-pass-of skips failing runs and steps it does not name 633ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 432ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 310ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 323ms
     ✓ a failed importer search runs the whole check 337ms
     ✓ --changed-since=feature-base starts at the feature's start commit 372ms
   ✓ bkit tests run — targets under a linked folder (1)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 310ms
   ✓ bkit tests red / green (61)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 358ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 534ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 377ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 337ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 495ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 438ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 463ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 883ms
   ✓ bkit tests run — status lock and compatibility publication (5)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 571ms
     ✓ counts files committed since --base 368ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 392ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 347ms
     ✓ runs the --fallback gate even when no file changed, as it did before 375ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 11842ms
   ✓ the dispatch seam on a real worktree (7)
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 440ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 744ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 343ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 3204ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 4502ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1304ms
     ✓ runGit names ENOBUFS when output passes the limit 412ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 394ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 989ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (115 tests) 1934ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2219ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1622ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 566ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 742ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 449ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1807ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 705ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 755ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 565ms
     ✓ the gaps-remediate and holistic steps build the output too 835ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 521ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 579ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 500ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 350ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 499ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 480ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 344ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 453ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 375ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 526ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 424ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 446ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 415ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 630ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 400ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 713ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 418ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 570ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 380ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 313ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 418ms
stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1571ms
     ✓ vitest — with no report path the test file is left as it was 837ms
     ✓ a run naming files of two kinds is refused as a usage error 382ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 516ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 598ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 312ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 427ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 409ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30519ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 337ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 313ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 354ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 314ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 337ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 361ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 351ms
     ✓ .husky/pre-push: a gate fails → no disk prune 406ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 333ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 391ms
     ✓ bkit check fails → the push stops before any gate runs 398ms
     ✓ the dependency audit runs before any gate, when its script is present 337ms
     ✓ no dependency-audit script → skipped, the gates still run 306ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 535ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 417ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 491ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 366ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 436ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 417ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 431ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 470ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 399ms
     ✓ branch with no open PR → no check, push goes on 362ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 338ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 401ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 486ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 996ms
     ✓ gh not on PATH → warns, gates run for both hook copies 983ms
     ✓ base fetch fails → warns, gates run 1281ms
     ✓ dev push → no PR lookup 953ms
     ✓ min push of a conflicting PR → blocked 1311ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1232ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 76587ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 901ms
     ✓ aborts a rebase only when one is in progress 312ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 324ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 434ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 331ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 462ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 329ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 809ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 865ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 924ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 425ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 440ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 444ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 384ms
     ✓ skips an error file in the log folder that is a directory 429ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 447ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 402ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 453ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 364ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 513ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 588ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3174ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 603ms
       ✓ counts subagents of an earlier chat the run's session rows name 377ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 881ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 545ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 916ms
       ✓ records no context block, and still closes, outside a Claude Code session 345ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 408ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 855ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 404ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 493ms
     ✓ records ending held and publish false on the workflow-done row 440ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 340ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 395ms
     ✓ an unwritable stats path is logged and never fails the close 389ms
     ✓ appends the completeness row before the workflow-done row 453ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 408ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 461ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 700ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 439ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 409ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1002ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 381ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 354ms
     ✓ --number without --outbox is a usage error 328ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1185ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2283ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1128ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 931ms
     ✓ a close that landed releases the lock 1174ms
     ✓ removes the worktree before it releases the lock 1153ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2177ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1433ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 591ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 633ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 504ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1671ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 624ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 603ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ a refused --continue carries git's own reason 374ms
     ✓ refuses a code conflict and aborts the rebase on the spot 322ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 388ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 306ms
     ✓ produces byte-identical output to merge=union 741ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 456ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 691ms
     ✓ refuses a lockfile whose regenerate command fails 400ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 609ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 632ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 369ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 419ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 492ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 615ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 360ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 311ms
     ✓ --mode=abort pushes when the branch has no open PR 347ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 480ms
     ✓ --open-pr carries the MCP answer and skips gh 318ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 947ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 413ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 488ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1305ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 802ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1186ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 323ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 601ms
     ✓ a fetch that fails exits 10 336ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 477ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 414ms
     ✓ scan-diff attributes deletion to its old test ins… 412ms
     ✓ scan-diff consumes each moved assertion once and … 445ms
     ✓ scan-diff does not match identical assertions fro… 433ms
     ✓ scan-diff does not match the same leaf test name … 438ms
     ✓ scan-diff does not match a same-named test with d… 429ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 417ms
     ✓ scan-diff ignores a removed comment in a test file 383ms
     ✓ scan-diff ignores an assertion moved within the file 359ms
     ✓ scan-diff still reports a removed assertion 338ms
     ✓ scan-diff reports an assertion re-added only outside the test file 309ms
     ✓ scan-diff finds an added pytest mark skip 363ms
     ✓ scan-diff finds an added unittest skip 329ms
     ✓ scan-diff finds an added bare skip call 352ms
     ✓ scan-diff ignores a quoted skip in a documentation file 328ms
     ✓ scan-diff ignores a marker literal in a non-test source file 342ms
     ✓ scan-diff ignores an assertion whose expectation changed 324ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 324ms
     ✓ scan-diff reports a deleted test file 332ms
   ✓ branches force-build (8)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 328ms
     ✓ reports undeclared and runs nothing with an empty script 340ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 399ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 473ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 313ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2140ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2115ms
     ✓ malformed .mcp.json fails install instead of being overwritten 360ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1906ms
> [bkit] TRUNCATED HERE — 1014 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (jira)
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
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (github)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (linear)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (jira)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — nuke > --nuke --yes deletes all present files without interactive prompt
[bkit-uninstall-test] delete: AGENTS.md
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/.env.example
[bkit-uninstall-test] delete: .bkit/version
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
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > strips allow/deny/ask together, including install's WebFetch enrichment
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > preserves a permission the consumer added themselves
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > deletes .claude/bkit-cloud.md when the claude host is uninstalled
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 964ms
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

 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (20 tests) 4639ms
   ✓ test-proof (WS-2) (20)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1342ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1278ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 849ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (146 tests) 3954ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1567ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 568ms
(node:82162) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 733ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 245ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (329 tests) 294ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 263ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 79ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1061ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 945ms
(node:83611) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:83611) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 68ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (3 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 64ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 48ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 34ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 43961ms
   ✓ closed workflow runs do not supply a slop base to the full gate 338ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 348ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1629ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 628ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 589ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 324ms
     ✓ a log under the outbox is named main-checkout relative in the record 349ms
     ✓ a log small enough is copied whole: not clamped, raw null 307ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 673ms
     ✓ numbers runs within the workflow's active run and per step 675ms
     ✓ a PASS test-run row records no failed tests 710ms
     ✓ preserves the formal result when local evidence capture is unavailable 847ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 403ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 866ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 336ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 560ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 456ms
     ✓ --since-pass-of skips failing runs and steps it does not name 698ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 492ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 361ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 398ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 383ms
     ✓ a failed importer search runs the whole check 356ms
     ✓ --changed-since=feature-base starts at the feature's start commit 358ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 558ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 404ms
     ✓ only the required push gate records a receipt 317ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 322ms
   ✓ bkit tests red / green (61)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 337ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 569ms
     ✓ per-test proof (5)
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 416ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 308ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 527ms
     ✓ takeover (8)
       ✓ tests red records a passing pre-run takeover as updated against the run start 356ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 336ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 355ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 525ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 346ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 402ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 401ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 440ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 327ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 453ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 512ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 894ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 486ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 410ms

 Test Files  26 passed (26)
      Tests  2693 passed | 3 skipped (2696)
   Start at  03:41:06
   Duration  160.70s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798392995243-47154-ea25936b4886-IXLqnh/reports/vitest-28980.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798392995243-47154-ea25936b4886-IXLqnh/reports/node-47418.xml scripts/harvest/bkit-harvest.test.mjs
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.342083ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (0.515959ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.283542ms)
  ✔ modelFamily gives one name per model across hosts (0.119959ms)
  ✔ versionAt is null before the first recorded version (0.056292ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (6.540209ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (26.939166ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.330625ms)
  ✔ a stored chat row without the split across runs is read again (1.225042ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (0.934542ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (1.436792ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (1.582209ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (1.309875ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (1.437125ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (0.923042ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.085958ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (7.759ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (6.531833ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (4.626375ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (2.546083ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.079125ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.131375ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.251583ms)
  ✔ splitRuns keeps a close step written after the end row in its run (1.430791ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.103417ms)
  ✔ derives held from a workflow-done row ending held (0.028292ms)
  ✔ keeps a normal done run as done (0.029417ms)
  ✔ counts held runs in the workflow report (0.910625ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (8.271875ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (23.410917ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (1.115958ms)
  ✔ the plan shape report reads a group plan (0.719625ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.165334ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (23.216584ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.352042ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (194.34175ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.064125ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (0.659083ms)
  ✔ plan marker and fence regexes are the TS parser's (0.141958ms)
  ✔ buildFacts keys verify rounds by group (0.203584ms)
  ✔ buildFacts still reads an old subPlan run (0.175167ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (0.7875ms)
  ✔ planShape reads groups (0.462ms)
  ✔ planShape still reads an old sub-plan run (0.3825ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (0.549417ms)
  ✔ validateTotals accepts every row the scans wrote (0.228917ms)
  ✔ validateTotals refuses each kind of mismatched total (2.623625ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.27ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.240167ms)
  ✔ a schema-2 chat row reads with context names (0.06425ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.221541ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.054375ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.053459ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.0485ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.130459ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (0.74525ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.181834ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.254958ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.085542ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.145334ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.053167ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.058ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.227541ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.024458ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.092333ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.108792ms)
  ✔ run usage splits one chat by turn time (0.307042ms)
  ✔ agent instance records context at turn 10 (0.076125ms)
  ✔ plan reads count full and partial (0.24825ms)
  ✔ run row records owner waits and stops (0.564292ms)
  ✔ MARK_ROWS is the engine's (0.1535ms)
  ✔ report shows per-run tokens and owner waits (0.52975ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (6.258292ms)
  ✔ writableRows skips a chat or run row missing a summary (0.501291ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.369625ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.244375ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (10.562583ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (16.37225ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (38.002584ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (47.360292ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (8.724917ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (0.627167ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.184167ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (0.654709ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (0.392875ms)
  ✔ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (0.513625ms)
  ✔ validates outcome.build.testProof telemetry rows and rejects unknown replaySkippedByReason keys in harvest (0.080042ms)
  ✔ surfaces outcome.build.testProof counters in harvest stats report (0.217375ms)
  ✔ folds duplicate CI-dispatched outcome rows without double-counting testProof totals in harvest stats report (0.171917ms)
✔ bkit-harvest (621.872791ms)
ℹ tests 90
ℹ suites 0
ℹ pass 90
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 713.036042

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798392995243-47154-ea25936b4886-IXLqnh/reports/bats-csROek tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 476 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 224 ms
ok 3 refresh drops a file deleted in the index from the build # in 172 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 234 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 106 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 68 ms
ok 7 an absent doc is built from the starter # in 51 ms
ok 8 a doc with one marker stops the run and is not written # in 52 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 52 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 51 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 51 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1901 of 3705 lines (157 KB of 306 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
