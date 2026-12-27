
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts dist/commands/workflow/run-facts.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts dist/commands/workflow/run-facts.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 52511ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 745ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 345ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 467ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 533ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 507ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 324ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 349ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1984ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 462ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 622ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 456ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 452ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 332ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 319ms
     ✓ writes one completeness row per close 400ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 379ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 658ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 505ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 361ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 307ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 332ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 314ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 911ms
     ✓ preserves unlanded file deletions and ledger additions on close 1810ms
     ✓ preserves dirty work and uncertain branch evidence during close 1744ms
     ✓ preserves a local feature ref changed after its cleanup proof 1821ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 960ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 706ms
     ✓ a close that landed releases the lock 808ms
     ✓ removes the worktree before it releases the lock 827ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1275ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11703ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2108ms
       ✓ closePr refuses when the PR base is unknown 999ms
     ✓ leaves a worktree no workflow created, and its branch, in place 745ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 73290ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 17671ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1093ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1215ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 602ms
     ✓ node — with no report path the test file is left as it was 17695ms
     ✓ bats — with no report path the test file is left as it was 901ms
     ✓ node — with no report path the test file is left as it was 1087ms
     ✓ vitest — with no report path the test file is left as it was 649ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 314ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 354ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 425ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30314ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 91061ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 466ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 329ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 317ms
       ✓ workflows start writes a session row with platform unknown when no host is found 318ms
       ✓ a run resumed in another host gets a second session row naming that host 559ms
   ✓ bkit workflows handover (62)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 617ms
     ✓ --flush with nothing to record commits and pushes nothing 315ms
     ✓ --flush carries the named worktree's logs into the dev commit 604ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 911ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1186ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 898ms
     ✓ closePr titles the PR by the record it carries 1010ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11921ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1504ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1578ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 852ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 993ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1004ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1007ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 936ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1464ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11496ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 849ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 831ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1125ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 823ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 812ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 908ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 900ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 949ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 812ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 917ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 863ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1507ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1470ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1483ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 894ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 823ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1418ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 945ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 938ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 719ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 858ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 706ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 839ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 700ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 746ms
     ✓ --push on dev never carries a row whose references name another feature 748ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 727ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1177ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 621ms
     ✓ --push commits in the named worktree, not the checkout it runs from 350ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1838ms
   ✓ --post on fail / links (6)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 448ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 412ms
     ✓ record is present after workflows close and before the push 423ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 789ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 752ms
       ✓ a run closed by workflow-failed keeps no parked copy 764ms
       ✓ a run closed by workflow-done keeps no parked copy 791ms
       ✓ a FAILED run gets no row 757ms
       ✓ a DONE run gets no row 742ms
     ✓ failed handover from dev removes the record and keeps recorded paths 694ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 345ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 635ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 433ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 595ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 74043ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 531ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 957ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 549ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1122ms
     ✓ continues only the explicitly recorded target through the public merge command 829ms
     ✓ fetches the unseen feature head before classifying the base 542ms
     ✓ fast forwards the feature before either base path is chosen 1153ms
     ✓ merges divergent feature tips without rebasing either side 701ms
     ✓ continues the feature merge before starting a dev merge 1064ms
     ✓ publishes local code with a CI running head before bookkeeping 1216ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1773ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1199ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 813ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 626ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1089ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 575ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 703ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1020ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 654ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 676ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 434ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 465ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 348ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 314ms
     ✓ --merge-docs merges dev when docs/ is behind 381ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 362ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 560ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 596ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 476ms
     ✓ --merge-docs skips an empty bkit:generate script 422ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 382ms
     ✓ --merge-docs never merges on dev itself 371ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 494ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 510ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 448ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 472ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 591ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 748ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 717ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 527ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 582ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 771ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 538ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 636ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 425ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 534ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 497ms
     ✓ sync writes --sentinel under a linked folder inside the repository 443ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 469ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 465ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 483ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1455ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 403ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 400ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 503ms
     ✓ a failed install stops ship (16) 433ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 457ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 432ms
     ✓ exits 10 when the fetch fails 326ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 521ms
     ✓ names only the file whose branch version never reached dev 516ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 571ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 687ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 622ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1080ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1036ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1006ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1041ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2319ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2847ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 435ms
     ✓ local: names unpushed dev as the cause when the branch carries it 499ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 541ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1085ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1100ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 874ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4035ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 973ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 938ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 935ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 820ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 530ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1382ms
     ✓ land removes the worktree when only the copied .env is untracked 1132ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 930ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1024ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1701ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1140ms
     ✓ landPr refuses a main-based PR without retrying 538ms
     ✓ landPr refuses when the PR base is unknown 407ms
     ✓ PR not open (closed): stops (17) at once, no retry 611ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 62400ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 657ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1597ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1112ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1360ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2283ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1123ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 600ms
     ✓ uses tested on a local formal row with no source discriminator 1464ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2738ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2163ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2829ms
     ✓ diagnostic comparison runs each unchanged failed file once 919ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 731ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 379ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 692ms
     ✓ cannot verify a comparison when the runner edits the tracked source 839ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1307ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 695ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2464ms
     ✓ does not attribute a later report generation to the original suite 1098ms
     ✓ compares distinct classes in one file with one runner invocation 1169ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2663ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 844ms
     ✓ keeps gate generations separate across resume and reused log retries 1663ms
     ✓ recognizes passing reports and custom logs by captured provenance 1042ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2383ms
     ✓ rejects source edits and unsafe generated output claims 4272ms
     ✓ invalidates passing observations when source or capture changes during comparison 2329ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1310ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 401ms
     ✓ copies the worktreeCopy entries into the base checkout 306ms
     ✓ a CI run that cannot settle the base falls back to the local run 1645ms
     ✓ a pull_request-event CI run at the base sha does not settle none 315ms
     ✓ adopt follows the run's runtimeWorktrees 587ms
     ✓ preserves pinned plain base numbers and nested-report case order 1541ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1267ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3396ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1974ms
     ✓ refuses to overwrite a symlink target at --out 1372ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 818ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1464ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (319 tests) 48697ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1232ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 492ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 320ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 362ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 348ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 431ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 417ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 325ms
     ✓ writeStepRow refuses when a recorded path changed 337ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 300ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 317ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 375ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 469ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 330ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 390ms
     ✓ the tests step's finish passes its own group's and taken-over tests 340ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 339ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 627ms
     ✓ the gaps-remediate and holistic steps build the output too 776ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 554ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 456ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 459ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 502ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 469ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 618ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 322ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 509ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 370ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 403ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 563ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1098ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 350ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 354ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 385ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 328ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 334ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 331ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 494ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 311ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 574ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 496ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 422ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 526ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 358ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 354ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 36498ms
   ✓ closed workflow runs do not supply a slop base to the full gate 548ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 306ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1427ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 548ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 572ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 403ms
     ✓ numbers runs within the workflow's active run and per step 383ms
     ✓ a PASS test-run row records no failed tests 485ms
     ✓ preserves the formal result when local evidence capture is unavailable 572ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 302ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 654ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 509ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 433ms
     ✓ --since-pass-of skips failing runs and steps it does not name 717ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 471ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 445ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 300ms
   ✓ bkit tests red / green (61)
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 395ms
     ✓ per-test proof (5)
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 336ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 428ms
     ✓ takeover (8)
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 320ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 419ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 306ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 447ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 317ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 380ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 723ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 470ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 38941ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 566ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 725ms
     ✓ says so when the adopted worktree has no hooks directory 330ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 378ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 450ms
     ✓ debug in place on dev from a linked worktree records its own checkout 406ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 391ms
     ✓ a new run of the same FID rewrites startSha 667ms
     ✓ a resume of the same FID reuses the record 631ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 713ms
       ✓ drops a commit id that is not on the branch 795ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 855ms
       ✓ writes an empty commit list when the run has no run-commits row 769ms
       ✓ ignores a row from before the open run started 678ms
       ✓ restores the commits from the row on origin/dev when the handover landed 795ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 805ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 725ms
       ✓ ignores the row on origin/dev when the run there is closed 773ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 675ms
         ✓ wins over the row on origin/dev, which is then not needed 791ms
         ✓ wins over the row in the checkout's own log while the run is open 680ms
         ✓ still drops a commit id that is not on the branch 716ms
         ✓ is ignored and removed when the checkout's log shows the run closed 667ms
         ✓ is ignored when it was parked for another workflow 693ms
         ✓ is removed once the record is rebuilt 631ms
         ✓ is removed when the live record already stands for the open run 611ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 326ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 339ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 378ms
     ✓ a stale record without a lock is replaced 402ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 300ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1135ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 301ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 343ms
       ✓ preserves staged-only mode during landed cleanup 362ms
       ✓ preserves staged-only type during landed cleanup 362ms
       ✓ preserves staged-only deletion during landed cleanup 345ms
       ✓ removes landed staged content when both index and working contents are on dev 393ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 405ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 717ms
         ✓ still refuses appended friction rows as uncommitted 385ms
         ✓ still refuses friction rows alone as uncommitted 327ms
         ✓ still refuses another dirty path as uncommitted 407ms
         ✓ still refuses an edited committed row as uncommitted 426ms
         ✓ still refuses a removed committed row as uncommitted 421ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 415ms
       ✓ deletes the proved local and remote branch at their landed tips 445ms
       ✓ retains the remote branch when origin refuses its conditional deletion 491ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 648ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 648ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 449ms
       ✓ still refuses as not-landed when a branch file differs from local dev 448ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 337ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 685ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 303ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 462ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 667ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 353ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 55705ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 414ms
     ✓ produces byte-identical output to merge=union 427ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 346ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 381ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 370ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 340ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 383ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 345ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 377ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 381ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 309ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 319ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 306ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 309ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 392ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 332ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 356ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 356ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 570ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1085ms
     ✓ runs exactly one git push 549ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 588ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 847ms
     ✓ --require-ci pushes as-is when dev has not moved 375ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 756ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 946ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 452ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 774ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 426ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 448ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1346ms
     ✓ skip-ci HEAD on the replay is refused 325ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 790ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1182ms
     ✓ a level local dev is a plain push, recording nothing extra 380ms
     ✓ a record with no commits pushes nothing 304ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 491ms
     ✓ a rewritten branch is refused, never forced 317ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 501ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 412ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 379ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 389ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 513ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 461ms
     ✓ an up-to-date branch is a no-op 300ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 465ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 336ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 332ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 304ms
     ✓ scan-diff finds an added pytest mark skip 313ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 652ms
     ✓ a title that already carries the marker is left alone 379ms
     ✓ with no open PR: pushes the marker commit and edits no title 377ms
     ✓ a re-run is deduped: no second marker commit 481ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 547ms
     ✓ --title-set skips gh entirely 355ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 434ms
     ✓ --attempt names the merge round in a fix commit 411ms
     ✓ commits a rewritten and a deleted tracked file 415ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 344ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 308ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 378ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 361ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 310ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 325ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 353ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 718ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 23121ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 556ms
     ✓ runs code.ts through its declared gate in the built checkout 542ms
     ✓ runs code.ts through its declared gate in the built checkout 537ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 538ms
     ✓ runs an audit template's project-section change through bkit:gate:min 595ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 492ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 489ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 529ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 304ms
     ✓ runs the full gate for replayed debug code 383ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 591ms
     ✓ installs local dependencies against the built target tree 636ms
     ✓ runs the configured frozen install even without root dependencies 450ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 443ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 488ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 496ms
     ✓ never pushes local dev commits missing from origin/dev 449ms
     ✓ dev moved: rebuilds on the new dev and pushes again 854ms
     ✓ dev moved before every push: exhausted, nothing landed 1357ms
     ✓ any other refusal is returned, not retried 468ms
     ✓ pushToDev replays a commit range onto origin/dev 567ms
     ✓ a replay retries on the new dev when dev moved 916ms
     ✓ pushToDev log line names what it lands 469ms
     ✓ runs no git hooks in the throwaway checkout, and says so 482ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 503ms
     ✓ a push that fails without a server answer is returned once, never retried 421ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 691ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 643ms
     ✓ lands from a clone whose fetch refspec omits dev 527ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 562ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 1534ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1206ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 1275ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 537ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 1265ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 21918ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 1448ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1074ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 932ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 813ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 774ms
   ✓ planned-test refusal and takeover (8)
     ✓ a fix that removes lines of an open task's planned test in its own group 751ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 710ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 446ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 416ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 416ms
     ✓ a later run's tests step finishes when dev changed an earlier run's planned test before the run started 625ms
     ✓ a later run's refusal of its own edit names the run-start lines to restore 532ms
     ✓ the code step's refusal identifies the recorded red to restore 507ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 935ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 2784ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 3457ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 1460ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 3836ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 27299ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 592ms
   ✓ requires selected other-workflow success at the exact pushed head 859ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 431ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 592ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 597ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 530ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 496ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1050ms
   ✓ bkit runs dispatch (21)
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 329ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 647ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 349ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 340ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 518ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 400ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 401ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 329ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1124ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 738ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 889ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 21910ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 388ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 390ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 2976ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2299ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 543ms
     ✓ a genuinely new finding fails the gate 388ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 419ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 387ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 395ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 842ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 336ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 222016ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 734ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 113538ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 602ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 599ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 473ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 593ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 769ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1129ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 523ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 418ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 430ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 418ms
     ✓ design installs dependencies like build and debug 464ms
     ✓ plan installs dependencies like build and debug 511ms
     ✓ design stops on a failed install (5) 434ms
     ✓ plan stops on a failed install (5) 436ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 474ms
     ✓ tracks origin/feat/{fid} when only the remote has it 486ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 425ms
     ✓ reports a package manager that could not run (127) apart from a failed install 510ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1080ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1527ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1571ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1141ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1152ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1137ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1473ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1172ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 799ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1026ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 828ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 831ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1156ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1212ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1094ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1133ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1138ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1132ms
     ✓ build: a leftover in a path with a space is set aside 1331ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1192ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1083ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1454ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1220ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1125ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1157ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1157ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 922ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 970ms
     ✓ build: restoring a file over a fully saved directory succeeds 918ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 856ms
     ✓ build: saves an ignored submodule commit alone 1369ms
     ✓ build: saves an ignored submodule commit beside a source edit 1420ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1790ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1272ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1326ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 861ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 810ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 907ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 821ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1077ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1013ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1056ms
     ✓ build: honors a stable excludes file with different case in the config 984ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 799ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1039ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1088ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1091ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 962ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1005ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1446ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 909ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1052ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 920ms
     ✓ build: a submodule with a changed commit survives resume 1760ms
     ✓ build: a submodule with an inner edit survives resume 1671ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1347ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1364ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1108ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1333ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1490ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1146ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1155ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1032ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1323ms
     ✓ commits leftovers when a copy entry points outside the checkout 965ms
     ✓ never commits the entries setup copies in from the main checkout 1063ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1180ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 647ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 583ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 631ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 630ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 613ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 617ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 810ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 952ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1072ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 445ms
     ✓ leaves a clean worktree's history alone 935ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1165ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1366ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1385ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1396ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1466ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1267ms
     ✓ does not mark a resumed worktree it did not create 572ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 600ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 523ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 371ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 577ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 811ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 498ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (26 tests) 17488ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 3638ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 1929ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1449ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 508ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 729ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 405ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1727ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 732ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 686ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1553ms
   ✓ proveAtParent shared detached-worktree runner (7)
     ✓ runs isolated pre-fix replay with safeRelative candidate overlay and dropLandTree cleanup 530ms
     ✓ filters build-output directories from worktreeCopy and logs replay copy filtered 500ms
     ✓ records tests-replay test-span including load-high contention waitMs 1297ms
     ✓ refuses symlinked candidate overlay source escaping the checkout in proveAtParent 475ms
     ✓ refuses dangling symlink overlay destination escaping the worktree in proveAtParent 484ms
     ✓ preserves sibling file replay results when another file in the same preFixSha batch times out 795ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (268 tests) 24360ms
   ✓ bkit decisions counts (43)
     ✓ Try again is offered for every base verdict 368ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 351ms
   ✓ bkit decisions route (22)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1736ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 906ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1080ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 735ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 866ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 536ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 973ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 327ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 342ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 16216ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 305ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 346ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 308ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1702ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 408ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 13809ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 1629ms
     ✓ a foreign commit made mid-run never reaches the remote 1668ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 1764ms
     ✓ push from a level local dev is a plain push 854ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 1869ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1197ms
     ✓ two records on dev: each push selects its own FID's commits 1763ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 689ms
     ✓ close commit tree excludes foreign files 1167ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1207ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 13204ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 524ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1464ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1452ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 325ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 2070ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 318ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 2109ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 1195ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 1285ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 396ms
     ✓ a resumed build run moves nothing 731ms
     ✓ a third run moves run 2's files into build-run-2 393ms
     ✓ a name clash in build-run-n fails the start and moves nothing 324ms
     ✓ context brief --next returns group 1 after the move 580ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 12361ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 636ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 365ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 375ms
     ✓ runs the --fallback gate even when no file changed, as it did before 344ms
     ✓ exits 4 when the gate could not run 397ms
     ✓ changed-since exits 81 with the holder read from the status file 363ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 342ms
     ✓ exits 1 when the gate exits 75 and writes no status file 357ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 318ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 883ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1254ms
     ✓ lists a file the subagent committed after the last step-done commit 337ms
     ✓ lists the same file when it is left uncommitted 301ms
     ✓ leaves out a file only the previous step's own commit touched 344ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 329ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 483ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 364ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 462ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 467ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (133 tests) 5989ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 504ms
   ✓ bkit context diff (10)
     ✓ --reset-log empties the step's clamp log before the record lands 313ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 8733ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 345ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 675ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 11126ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 407ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 354ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2054ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 3652ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 641ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 808ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 539ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 5073ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 377ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 636ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 306ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 3379ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 399ms
     ✓ workflow progress command wiring progress specialized completion producers 1654ms
     ✓ progress excludes noncompletions 458ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 4504ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1304ms
     ✓ runGit names ENOBUFS when output passes the limit 394ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 388ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1025ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 3279ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (138 tests) 3223ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 597ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 505ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 3516ms
   ✓ bkit review unit (27)
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 319ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 405ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (24 tests) 5321ms
   ✓ test-proof (WS-2) (24)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1125ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1286ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 3371ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 420ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/checks/status-holes.test.ts (83 tests) 1191ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (115 tests) 2106ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.integration.test.ts (2 tests) 3088ms
   ✓ bkit tests replay integration (2)
     ✓ executes batched pre-fix replay and live candidate check end-to-end against a real git worktree 1125ms
     ✓ clears red-replayed tests in bkit tests green with zero decisions pending and leaves history-equivalent unproven 1961ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1264ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 468ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (60 tests) 996ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 837ms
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (147 tests) 3870ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1455ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 565ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (429 tests) 683ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 497ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 647ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 471ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (147 tests) 459ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 350ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 46ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 266ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 174ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 55ms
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

 ✓ .bkit/core/engine/cli.test.ts (153 tests) 39ms
 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 39ms
 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 54ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (25 tests) 24ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 3ms

 Test Files  57 passed (57)
   Affected  57 of 283 test files (related to 9 files)
      Tests  4870 passed (4870)
   Start at  04:17:15
   Duration  258.43s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798395434612-9740-6db57af22da1-AKVz7a/reports/vitest-10002.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/stats.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-proof.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic

 ✓ .bkit/core/engine/commands/workflow/test-identity.test.ts (4 tests) 44ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (22 tests) 33ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 221ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (147 tests) 2803ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 1005ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 377ms
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (24 tests) 4132ms
   ✓ test-proof (WS-2) (24)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1026ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 825ms

 Test Files  5 passed (5)
      Tests  213 passed (213)
   Start at  04:21:34
   Duration  4.35s (tests 92%, import 5%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798395434612-9740-6db57af22da1-AKVz7a/reports/vitest-93692.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/test-identity.test.ts .bkit/core/engine/commands/workflow/test-identity.ts .bkit/core/engine/commands/workflow/test-proof.test.ts .bkit/core/engine/commands/workflow/test-proof.ts dist/commands/workflow/run-facts.js dist/commands/workflow/test-identity.js dist/commands/workflow/test-proof.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
