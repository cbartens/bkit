
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js docs/capabilities.md

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 67732ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 579ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 925ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 530ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1184ms
     ✓ continues only the explicitly recorded target through the public merge command 845ms
     ✓ fetches the unseen feature head before classifying the base 592ms
     ✓ fast forwards the feature before either base path is chosen 1176ms
     ✓ merges divergent feature tips without rebasing either side 686ms
     ✓ continues the feature merge before starting a dev merge 1066ms
     ✓ publishes local code with a CI running head before bookkeeping 1260ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1694ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1142ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 769ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 576ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1028ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 539ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 643ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 977ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 566ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 558ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 364ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 414ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 307ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 327ms
     ✓ --merge-docs merges dev when docs/ is behind 386ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 376ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 544ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 559ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 434ms
     ✓ --merge-docs skips an empty bkit:generate script 378ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 375ms
     ✓ --merge-docs never merges on dev itself 334ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 460ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 481ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 424ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 434ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 624ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 749ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 704ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 513ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 586ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 729ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 568ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 620ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 444ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 543ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 524ms
     ✓ sync writes --sentinel under a linked folder inside the repository 465ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 389ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 411ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 435ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1228ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 347ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 334ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 490ms
     ✓ a failed install stops ship (16) 391ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 392ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 375ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 453ms
     ✓ names only the file whose branch version never reached dev 470ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 500ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 525ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 502ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 952ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 963ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 940ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 878ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1877ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2179ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 338ms
     ✓ local: names unpushed dev as the cause when the branch carries it 391ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 428ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 831ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 882ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 721ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3408ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 841ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 838ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 842ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 780ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 515ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1312ms
     ✓ land removes the worktree when only the copied .env is untracked 1072ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 914ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 993ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1631ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 996ms
     ✓ landPr refuses a main-based PR without retrying 418ms
     ✓ landPr refuses when the PR base is unknown 437ms
     ✓ PR not open (closed): stops (17) at once, no retry 537ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 73327ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 17650ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1000ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1089ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 614ms
     ✓ node — with no report path the test file is left as it was 17714ms
     ✓ bats — with no report path the test file is left as it was 1004ms
     ✓ node — with no report path the test file is left as it was 1140ms
     ✓ vitest — with no report path the test file is left as it was 606ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 343ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 377ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 421ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30355ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 92012ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 477ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 376ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 318ms
       ✓ workflows start writes a session row with platform unknown when no host is found 320ms
       ✓ a run resumed in another host gets a second session row naming that host 579ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 601ms
     ✓ --flush with nothing to record commits and pushes nothing 315ms
     ✓ --flush carries the named worktree's logs into the dev commit 587ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 920ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1240ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1022ms
     ✓ closePr titles the PR by the record it carries 942ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11808ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1537ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1525ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 883ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 997ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1055ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1061ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 993ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1322ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11478ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 813ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 827ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1133ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 827ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 820ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 980ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 948ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 914ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 851ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 916ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 849ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1413ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1478ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1540ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1015ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 904ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1589ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 955ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 914ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 723ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 885ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 772ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 810ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 686ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 664ms
     ✓ --push on dev never carries a row whose references name another feature 674ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 630ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1171ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 676ms
     ✓ --push commits in the named worktree, not the checkout it runs from 335ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1805ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 320ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 469ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 431ms
     ✓ record is present after workflows close and before the push 418ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 811ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 811ms
       ✓ a run closed by workflow-failed keeps no parked copy 821ms
       ✓ a run closed by workflow-done keeps no parked copy 797ms
       ✓ a FAILED run gets no row 806ms
       ✓ a DONE run gets no row 811ms
     ✓ failed handover from dev removes the record and keeps recorded paths 752ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 384ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 516ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 423ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 585ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 60764ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 661ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1256ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1012ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1276ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2231ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1114ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 789ms
     ✓ uses tested on a local formal row with no source discriminator 1577ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2831ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2137ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2837ms
     ✓ diagnostic comparison runs each unchanged failed file once 891ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 716ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 367ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 582ms
     ✓ cannot verify a comparison when the runner edits the tracked source 698ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1241ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 711ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2468ms
     ✓ does not attribute a later report generation to the original suite 1159ms
     ✓ compares distinct classes in one file with one runner invocation 1222ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2619ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 725ms
     ✓ keeps gate generations separate across resume and reused log retries 1618ms
     ✓ recognizes passing reports and custom logs by captured provenance 994ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2280ms
     ✓ rejects source edits and unsafe generated output claims 4274ms
     ✓ invalidates passing observations when source or capture changes during comparison 2548ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1319ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 400ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 304ms
     ✓ a CI run that cannot settle the base falls back to the local run 1583ms
     ✓ adopt follows the run's runtimeWorktrees 530ms
     ✓ preserves pinned plain base numbers and nested-report case order 1261ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1154ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3101ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1755ms
     ✓ refuses to overwrite a symlink target at --out 1313ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 902ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1523ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 57917ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 793ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 372ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 406ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 310ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 342ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 492ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 591ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 580ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 394ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 412ms
     ✓ workflows fail derives every closed-list cause and validates --cause 2124ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 604ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 790ms
       ✓ records no context block, and still closes, outside a Claude Code session 308ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 452ms
     ✓ defaults the close row to ending done 305ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 358ms
     ✓ writes one completeness row per close 479ms
     ✓ still closes when the completeness check throws 317ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 427ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 584ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 581ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 337ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 338ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 355ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 332ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 330ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1062ms
     ✓ preserves unlanded file deletions and ledger additions on close 2093ms
     ✓ preserves dirty work and uncertain branch evidence during close 2021ms
     ✓ preserves a local feature ref changed after its cleanup proof 2129ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1023ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 696ms
     ✓ a close that landed releases the lock 935ms
     ✓ removes the worktree before it releases the lock 911ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1308ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11929ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2559ms
       ✓ closePr refuses when the PR base is unknown 1160ms
     ✓ leaves a worktree no workflow created, and its branch, in place 939ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 57324ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 305ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 528ms
     ✓ produces byte-identical output to merge=union 518ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 347ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 346ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 345ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 362ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 343ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 334ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 307ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 386ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 365ms
     ✓ resolves a conflict in each of two replayed commits across rounds 329ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 403ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 325ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 341ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 306ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 320ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 313ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 356ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 412ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 361ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 401ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 404ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 300ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 565ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1007ms
     ✓ runs exactly one git push 486ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 438ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 720ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 499ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 760ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 414ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 667ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 354ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 400ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1202ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 671ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 991ms
     ✓ a level local dev is a plain push, recording nothing extra 360ms
     ✓ a record with no commits pushes nothing 320ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 501ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 404ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 361ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 358ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 357ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 447ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 499ms
     ✓ an up-to-date branch is a no-op 320ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 525ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not match a same-named test with d… 346ms
     ✓ scan-diff does not match a same-named test with c… 374ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 413ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 417ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 401ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 334ms
     ✓ --marker reads a diff over 1 MiB 386ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 451ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 393ms
     ✓ scan-diff finds an added skip 469ms
     ✓ scan-diff ignores a skip predating the base 316ms
     ✓ scan-diff reports a disabled test with its line 399ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 335ms
     ✓ scan-diff finds an added pytest mark skip 322ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 678ms
     ✓ a title that already carries the marker is left alone 400ms
     ✓ with no open PR: pushes the marker commit and edits no title 445ms
     ✓ a re-run is deduped: no second marker commit 511ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 611ms
     ✓ --title-set skips gh entirely 355ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 518ms
     ✓ --attempt names the merge round in a fix commit 436ms
     ✓ commits a rewritten and a deleted tracked file 449ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 390ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 349ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 415ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 376ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 357ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 358ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 380ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 783ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 44474ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 742ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1076ms
     ✓ says so when the adopted worktree has no hooks directory 461ms
     ✓ does not report a ~ hooks directory that exists 359ms
     ✓ names no package install for a missing hooks directory outside the checkout 318ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 364ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 394ms
     ✓ debug in place on dev from a linked worktree records its own checkout 421ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 374ms
     ✓ a new run of the same FID rewrites startSha 579ms
     ✓ a resume of the same FID reuses the record 570ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 652ms
       ✓ drops a commit id that is not on the branch 679ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 678ms
       ✓ writes an empty commit list when the run has no run-commits row 719ms
       ✓ ignores a row from before the open run started 696ms
       ✓ restores the commits from the row on origin/dev when the handover landed 946ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 937ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 813ms
       ✓ ignores the row on origin/dev when the run there is closed 879ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 753ms
         ✓ wins over the row on origin/dev, which is then not needed 917ms
         ✓ wins over the row in the checkout's own log while the run is open 765ms
         ✓ still drops a commit id that is not on the branch 810ms
         ✓ is ignored and removed when the checkout's log shows the run closed 755ms
         ✓ is ignored when it was parked for another workflow 802ms
         ✓ is removed once the record is rebuilt 790ms
         ✓ is removed when the live record already stands for the open run 657ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 404ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 421ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 398ms
     ✓ a stale record without a lock is replaced 456ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 342ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1203ms
     ✓ names inherited commits and ship recovery in the refusal 308ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 359ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 336ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 415ms
       ✓ preserves staged-only mode during landed cleanup 422ms
       ✓ preserves staged-only type during landed cleanup 438ms
       ✓ preserves staged-only deletion during landed cleanup 404ms
       ✓ removes landed staged content when both index and working contents are on dev 435ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 508ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 894ms
         ✓ still refuses appended friction rows as uncommitted 478ms
         ✓ still refuses friction rows alone as uncommitted 402ms
         ✓ still refuses another dirty path as uncommitted 514ms
         ✓ still refuses an edited committed row as uncommitted 454ms
         ✓ still refuses a removed committed row as uncommitted 516ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 508ms
       ✓ deletes the proved local and remote branch at their landed tips 475ms
       ✓ retains the remote branch when origin refuses its conditional deletion 724ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 718ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 760ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 507ms
       ✓ still refuses as not-landed when a branch file differs from local dev 552ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 410ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 838ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 350ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 477ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 727ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 400ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (319 tests) 56096ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1428ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 526ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 364ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 392ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 363ms
   ✓ bkit steps finish (34)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 355ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 448ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow refuses when a recorded path changed 338ms
     ✓ writeStepRow appends its commit sha to the record 302ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 328ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 379ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 500ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 368ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 421ms
     ✓ the tests step's finish passes its own group's and taken-over tests 340ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 413ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 335ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 354ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 330ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 345ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 324ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 721ms
     ✓ the gaps-remediate and holistic steps build the output too 968ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 525ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 565ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 561ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 387ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 559ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 725ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 428ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 449ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 340ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 503ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 408ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 391ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 406ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 600ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 356ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 705ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 300ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 572ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 505ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 644ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 451ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 319ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 422ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 315ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 358ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1674ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 725ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 671ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 449ms
     ✓ numbers runs within the workflow's active run and per step 484ms
     ✓ a PASS test-run row records no failed tests 484ms
     ✓ preserves the formal result when local evidence capture is unavailable 602ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 526ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 430ms
     ✓ --since-pass-of skips failing runs and steps it does not name 652ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 455ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 336ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ uncommitted code blocks the receipt until it is committed 350ms
   ✓ bkit tests red / green (61)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 325ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 506ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 365ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 363ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 503ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 419ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 476ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 309ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 823ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1054ms
   ✓ bkit runs dispatch (21)
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 384ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 685ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 309ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 644ms
     ✓ runs an audit template's project-section change through bkit:gate:min 735ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 560ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 618ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 611ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 335ms
     ✓ runs the full gate for replayed debug code 373ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 571ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 540ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 577ms
     ✓ a push that fails without a server answer is returned once, never retried 501ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 778ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 625ms
     ✓ lands from a clone whose fetch refspec omits dev 519ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 609ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 572ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 845ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1091ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 519ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 394ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 415ms
     ✓ plan installs dependencies like build and debug 405ms
     ✓ design stops on a failed install (5) 508ms
     ✓ plan stops on a failed install (5) 415ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 414ms
     ✓ tracks origin/feat/{fid} when only the remote has it 455ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 467ms
     ✓ reports a package manager that could not run (127) apart from a failed install 448ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 888ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1037ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1165ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1244ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1079ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1296ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1270ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1217ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1225ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1233ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1252ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 1855ms
     ✓ build: a submodule with an inner edit survives resume 1547ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1459ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1422ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1347ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1452ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1690ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1108ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 24765ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 423ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 405ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2467ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 590ms
     ✓ a genuinely new finding fails the gate 473ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 427ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 458ms
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2730ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1687ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 589ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 851ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 505ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1852ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 745ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 757ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 832ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 13655ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 588ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1621ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1449ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 350ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 768ms
     ✓ a third run moves run 2's files into build-run-2 383ms
     ✓ a name clash in build-run-n fails the start and moves nothing 337ms
     ✓ context brief --next returns group 1 after the move 639ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 12946ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 600ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 364ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 381ms
     ✓ runs the --fallback gate even when no file changed, as it did before 563ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 5610ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 411ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 707ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (133 tests) 6645ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 4714ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1310ms
     ✓ runGit names ENOBUFS when output passes the limit 452ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 436ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 976ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 3719ms
   ✓ workflow progress command wiring (12)
> [bkit] TRUNCATED HERE — 100 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ test-proof (WS-2) (26)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1162ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 305ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1132ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 1004 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 835ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 749ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 691ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 251ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 75ms
(node:63579) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:63579) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 67ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 51ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 36ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 13ms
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

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 57826ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 306ms
     ✓ produces byte-identical output to merge=union 553ms
     ✓ restores a trailing newline so the next append starts on its own line 319ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 460ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 352ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 344ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 460ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 428ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 415ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 330ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 386ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 491ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 338ms
     ✓ removes a stale sentinel when the rebase succeeds 338ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 410ms
     ✓ resolves a conflict in each of two replayed commits across rounds 326ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 329ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 471ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 381ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 414ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 392ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 339ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 376ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 384ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 317ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 329ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 390ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 323ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 347ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 356ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 374ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 746ms
     ✓ runs exactly one git push 471ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 463ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 770ms
     ✓ --require-ci pushes as-is when dev has not moved 317ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 560ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 792ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 787ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 431ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 488ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1110ms
     ✓ skip-ci HEAD on the replay is refused 314ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 912ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1230ms
     ✓ a level local dev is a plain push, recording nothing extra 437ms
     ✓ a record with no commits pushes nothing 314ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 540ms
     ✓ a rewritten branch is refused, never forced 314ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 503ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 443ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 416ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 399ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 512ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 490ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 508ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 353ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 334ms
     ✓ --marker reads a diff over 1 MiB 319ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 311ms
     ✓ scan-diff finds an added skip 312ms
     ✓ scan-diff finds an added pytest mark skip 326ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 476ms
     ✓ a title that already carries the marker is left alone 388ms
     ✓ with no open PR: pushes the marker commit and edits no title 424ms
     ✓ a re-run is deduped: no second marker commit 491ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 573ms
     ✓ --title-set skips gh entirely 339ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 466ms
     ✓ --attempt names the merge round in a fix commit 439ms
     ✓ commits a rewritten and a deleted tracked file 406ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 353ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 330ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 364ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 366ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 323ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 355ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 361ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 778ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 99288ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .husky/pre-push: empty stdin → gates still run 319ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 472ms
     ✓ tag pushed with a branch → gates run 568ms
     ✓ branch with files no origin dev / main tip has → gates run 469ms
     ✓ dev push with the files origin/dev already has → gates run 439ms
     ✓ main push with the files origin/main already has → gates run 433ms
     ✓ no origin dev / main ref fetched → a branch push gates 444ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 413ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 418ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 749ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 500ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 702ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 529ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 803ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 701ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 497ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 520ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 531ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 526ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 559ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 620ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 827ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 742ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 599ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 513ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 330ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 354ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 306ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 356ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 306ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 337ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 338ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 334ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 419ms
     ✓ .husky/pre-push: a gate fails → no disk prune 302ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 309ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the dependency audit runs before any gate, when its script is present 356ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 491ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 343ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 390ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 355ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 456ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 476ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 450ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 379ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 325ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 392ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 386ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 422ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 507ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1610ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 1576ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 962ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 1723ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 906ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 959ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1026ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1032ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1195ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1201ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1309ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1013ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1164ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1229ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1089ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1018ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1043ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 999ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1024ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1659ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 1619ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1022ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 1804ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 891ms
     ✓ .husky/pre-push: a code file in the push → the full gate 881ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 886ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 915ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1062ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1151ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1151ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 914ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1000ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1078ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 958ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 895ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 912ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 868ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 949ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 822ms
     ✓ .husky/pre-push: a code push still runs them 834ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1019ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 837ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 672ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 320ms
     ✓ no .envrc → no direnv call 344ms
     ✓ direnv not on PATH → gates run, no warning 656ms
     ✓ CI set → no direnv call 352ms
     ✓ delete-only push through direnv exec → exit 0, no gate 346ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 656ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 618ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 645ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 767ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1174ms
     ✓ open PR that merges cleanly → gates run, no message 1191ms
     ✓ no open PR → no fetch, gates run 1050ms
     ✓ gh not on PATH → warns, gates run 947ms
     ✓ gh not on PATH → warns, gates run for both hook copies 883ms
     ✓ base fetch fails → warns, gates run 1135ms
     ✓ dev push → no PR lookup 843ms
     ✓ min push of a conflicting PR → blocked 1278ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1064ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 1397ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1289ms
     ✓ fork PR with the same head branch name → ignored, gates run 1191ms
     ✓ shallow clone → no base fetch, warns, gates run 1171ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1042ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1070ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1174ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (102 tests) 112681ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 365ms
     ✓ install --claude does not write Serena or graphify examples 570ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 389ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 424ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 450ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 456ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1479ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1394ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1409ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2469ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2350ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2430ms
     ✓ malformed .mcp.json fails install instead of being overwritten 472ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1924ms
     ✓ an adopted copy of every template survives upgrade and check 1910ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1828ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1761ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 680ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 2559ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1492ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1068ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1465ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2329ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1565ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1560ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2589ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2514ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1779ms
     ✓ a dry-run hook and CI token migration writes nothing 879ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2180ms
     ✓ a second check-name migration writes nothing 2072ms
     ✓ a dry-run check-name migration writes and moves nothing 918ms
     ✓ a second Vale migration and a dry run write nothing 2136ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (2)
     ✓ check reports a missing OpenCode owner-answer policy and upgrade puts bkit's rows after the consumer's 2416ms
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1616ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1466ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1744ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1161ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 911ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 869ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 873ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 884ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 898ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 924ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1121ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1262ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1300ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 703ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 431ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1293ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 1534ms
     ✓ migrates legacy ownership without changing project text or core ownership 1887ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1369ms
     ✓ previews project document migration without mutating the checkout 751ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1204ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 905ms
     ✓ upgrade names the missing root lint-staged config with the copy command 875ms
     ✓ install names the missing root lint-staged config under its own log prefix 783ms
     ✓ check names the missing root lint-staged config under its own log prefix 820ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 827ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 905ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 888ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 894ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 848ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 1692ms
     ✓ upgrade names each retired entry it removed 846ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 783ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 1577ms
     ✓ upgrade over a contained settings file changes only the retired line 839ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 693ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 1058ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 947ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 1572ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 412ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1193ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 2244ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 946ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 874ms
   ✓ upgrade refreshes bkit's ask rows in .grok/config.toml (1)
     ✓ upgrade replaces a stale Grok row, keeps the consumer's rows and names the rows of a file it cannot merge 1764ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1011ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1005ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 3713ms
     ✓ area migration runs with no tracker and with adoption declined 2012ms
     ✓ customised local guides forms and project rules survive upgrade 1017ms
     ✓ resolved migration repeats with identical repository bytes 1473ms

 Test Files  15 passed (15)
      Tests  1417 passed (1417)
   Start at  04:47:14
   Duration  112.95s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798396961026-39390-ee4e2e1353c3-7wb37Q/reports/vitest-24256.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798396961026-39390-ee4e2e1353c3-7wb37Q/reports/bats-eYGY1p tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 473 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 231 ms
ok 3 refresh drops a file deleted in the index from the build # in 188 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 239 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 106 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 72 ms
ok 7 an absent doc is built from the starter # in 55 ms
ok 8 a doc with one marker stops the run and is not written # in 55 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 55 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 54 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 53 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts DETAILS.md dist/commands/workflow/run-facts.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js docs/capabilities.md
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
> [bkit] TRUNCATED — kept 1710 of 3308 lines (140 KB of 270 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
