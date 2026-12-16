
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts dist/commands/workflow/branches.js dist/commands/workflow/run-facts.js dist/commands/workflow/tests-base.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts dist/commands/workflow/branches.js dist/commands/workflow/run-facts.js dist/commands/workflow/tests-base.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 96340ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 593ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1204ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1716ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2495ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4314ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2275ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1113ms
     ✓ uses tested on a local formal row with no source discriminator 2814ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 5076ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3873ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5080ms
     ✓ diagnostic comparison runs each unchanged failed file once 1634ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1128ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 632ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1033ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1146ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2028ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1151ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4117ms
     ✓ does not attribute a later report generation to the original suite 1842ms
     ✓ compares distinct classes in one file with one runner invocation 1858ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4147ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1181ms
     ✓ keeps gate generations separate across resume and reused log retries 2561ms
     ✓ recognizes passing reports and custom logs by captured provenance 1592ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 3421ms
     ✓ rejects source edits and unsafe generated output claims 5760ms
     ✓ invalidates passing observations when source or capture changes during comparison 3252ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1858ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 644ms
     ✓ a failing file absent at the base commit is the branch's 457ms
     ✓ a failed base install reads unknown and removes the worktree 353ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 494ms
     ✓ copies the worktreeCopy entries into the base checkout 491ms
     ✓ a base file run that writes no report reads unknown 511ms
     ✓ a CI run that cannot settle the base falls back to the local run 2633ms
     ✓ a pull_request-event CI run at the base sha does not settle none 498ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 489ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 453ms
     ✓ the base test run does not inherit the hooks-off git config 473ms
     ✓ adopt follows the run's runtimeWorktrees 958ms
     ✓ preserves pinned plain base numbers and nested-report case order 1960ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1935ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4834ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2355ms
     ✓ refuses to overwrite a symlink target at --out 1822ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1025ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1878ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 175593ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 437ms
     ✓ produces byte-identical output to merge=union 666ms
     ✓ restores a trailing newline so the next append starts on its own line 468ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 455ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 623ms
     ✓ refuses a union that leaves a line which is not JSON 380ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 476ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 639ms
     ✓ refuses a lockfile whose regenerate command fails 354ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 575ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 580ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 653ms
     ✓ refuses and aborts when both sides changed the hand-written region 437ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 527ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 576ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 709ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 408ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 613ms
     ✓ refuses and aborts when a side deleted the install record 422ms
     ✓ refuses a conflicted doc the repo's script does not list 368ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 326ms
     ✓ removes a stale sentinel when the rebase succeeds 464ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 635ms
     ✓ resolves a conflict in each of two replayed commits across rounds 542ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 493ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 712ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 574ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 546ms
     ✓ refuses another feature's plan log and names the rule in the reason 329ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 352ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 496ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 483ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 333ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 548ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 408ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 527ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 362ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 532ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 505ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 595ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 703ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 322ms
       ✓ skips (12) with no anchor 307ms
       ✓ skips (12) when the base is unreachable in this clone 338ms
       ✓ skips (12) when nothing landed since the base 342ms
       ✓ runs (0) with the landed path count once dev moved 615ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 316ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 426ms
         ✓ compares with origin/dev when local dev is behind it 643ms
         ✓ names the ref it skipped on when local dev and origin/dev match 347ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 637ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 397ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 532ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 826ms
     ✓ runs exactly one git push 782ms
     ✓ --set-upstream records the upstream 412ms
     ✓ refuses with no branch checked out 384ms
     ✓ --mode=dev refuses a feature checkout 356ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 835ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1217ms
     ✓ --require-ci pushes as-is when dev has not moved 509ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 961ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1290ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 358ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 562ms
     ✓ --mode=abort pushes when the branch has no open PR 405ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 352ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 313ms
     ✓ --open-pr carries the MCP answer and skips gh 413ms
     ✓ --mode=abort on dev pushes plainly without probing 379ms
     ✓ rejects an unknown mode 340ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1276ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 691ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 733ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1836ms
     ✓ skip-ci HEAD on the replay is refused 523ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1338ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1729ms
     ✓ a level local dev is a plain push, recording nothing extra 659ms
     ✓ a record with no commits pushes nothing 512ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 364ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 673ms
     ✓ a rewritten branch is refused, never forced 471ms
     ✓ refuses dev and main with exit 21 and pushes nothing 335ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 779ms
     ✓ refuses a detached HEAD (exit 5) 331ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 660ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 643ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 633ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 777ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 343ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 766ms
     ✓ an up-to-date branch is a no-op 511ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 774ms
     ✓ a fetch that fails exits 10 366ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 409ms
     ✓ scan-diff still reports a new skip when its test … 390ms
     ✓ scan-diff reports a skip moved onto a different t… 387ms
     ✓ scan-diff does not cancel a skip moved between am… 416ms
     ✓ scan-diff does not spend an unchanged duplicate t… 398ms
     ✓ scan-diff recognizes a renamed test file 379ms
     ✓ scan-diff recognizes a suite moved into a differe… 379ms
     ✓ scan-diff does not let unrelated additions hide a… 378ms
     ✓ scan-diff attributes deletion to its old test ins… 369ms
     ✓ scan-diff consumes each moved assertion once and … 415ms
     ✓ scan-diff does not match identical assertions fro… 409ms
     ✓ scan-diff does not match the same leaf test name … 371ms
     ✓ scan-diff does not match a same-named test with d… 347ms
     ✓ scan-diff does not match a same-named test with c… 355ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 393ms
     ✓ --paths with no match exits 1 309ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 428ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 448ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 307ms
     ✓ --marker reads a diff over 1 MiB 349ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 424ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 375ms
     ✓ scan-diff finds an added skip 372ms
     ✓ scan-diff ignores a skip predating the base 347ms
     ✓ scan-diff reports a disabled test with its line 395ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 329ms
     ✓ scan-diff ignores a removed comment in a test file 354ms
     ✓ scan-diff ignores an assertion moved within the file 336ms
     ✓ scan-diff still reports a removed assertion 335ms
     ✓ scan-diff reports an assertion re-added only outside the test file 341ms
     ✓ scan-diff finds an added pytest mark skip 381ms
     ✓ scan-diff finds an added unittest skip 321ms
     ✓ scan-diff finds an added bare skip call 354ms
     ✓ scan-diff ignores a quoted skip in a documentation file 322ms
     ✓ scan-diff ignores a marker literal in a non-test source file 340ms
     ✓ scan-diff ignores an assertion whose expectation changed 351ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 321ms
     ✓ scan-diff reports a deleted test file 407ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 366ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 975ms
     ✓ a title that already carries the marker is left alone 569ms
     ✓ with no open PR: pushes the marker commit and edits no title 572ms
     ✓ a re-run is deduped: no second marker commit 741ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 829ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 322ms
     ✓ --title-set skips gh entirely 503ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 989ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1725ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 988ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1854ms
     ✓ continues only the explicitly recorded target through the public merge command 1272ms
     ✓ fetches the unseen feature head before classifying the base 947ms
     ✓ fast forwards the feature before either base path is chosen 2209ms
     ✓ merges divergent feature tips without rebasing either side 1147ms
     ✓ continues the feature merge before starting a dev merge 1494ms
     ✓ publishes local code with a CI running head before bookkeeping 1621ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2603ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1647ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1172ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1004ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1697ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 941ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1133ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1925ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1004ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 967ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 594ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 692ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 399ms
     ✓ Path B once dev moved; --head checks a given commit 536ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 599ms
     ✓ --merge-docs merges dev when docs/ is behind 624ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 675ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 953ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 892ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 703ms
     ✓ --merge-docs skips an empty bkit:generate script 722ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 565ms
     ✓ --merge-docs never merges on dev itself 508ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 696ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 680ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 660ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 850ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 406ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 923ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 760ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1054ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 730ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 887ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1021ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 725ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 864ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 634ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 322ms
     ✓ exits 10 when the fetch fails 304ms
     ✓ refuses --merge-docs with --head, and an unknown --head 364ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 742ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 645ms
     ✓ sync writes --sentinel under a linked folder inside the repository 504ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 535ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 542ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 578ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 339ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1873ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 574ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 549ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 627ms
     ✓ a failed install stops ship (16) 488ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 518ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 449ms
     ✓ exits 10 when the fetch fails 398ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 301ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 595ms
     ✓ names only the file whose branch version never reached dev 630ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 613ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 645ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1390ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1433ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1426ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1477ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2703ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3112ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 442ms
     ✓ local: names unpushed dev as the cause when the branch carries it 476ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 490ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1133ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1125ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 966ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3576ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1258ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 952ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 742ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 490ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1345ms
     ✓ land removes the worktree when only the copied .env is untracked 1099ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 848ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 947ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1485ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 934ms
     ✓ landPr refuses a main-based PR without retrying 396ms
     ✓ landPr refuses when the PR base is unknown 384ms
     ✓ PR not open (closed): stops (17) at once, no retry 476ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 324ms
     ✓ --attempt names the merge round in a fix commit 356ms
     ✓ commits a rewritten and a deleted tracked file 599ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 505ms
     ✓ reports undeclared and runs nothing with no scripts 379ms
     ✓ reports undeclared and runs nothing with an empty script 312ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 383ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 381ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 305ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 343ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 331ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 694ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 79254ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 18938ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1727ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1556ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 840ms
     ✓ node — with no report path the test file is left as it was 18590ms
     ✓ bats — with no report path the test file is left as it was 1456ms
     ✓ node — with no report path the test file is left as it was 1551ms
     ✓ vitest — with no report path the test file is left as it was 828ms
     ✓ a run naming files of two kinds is refused as a usage error 405ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 573ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 647ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 375ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 330ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 467ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 427ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30540ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 180081ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 836ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 57674ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 834ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 623ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 591ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 842ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 918ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1420ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 640ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 505ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 503ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 494ms
     ✓ design installs dependencies like build and debug 498ms
     ✓ plan installs dependencies like build and debug 504ms
     ✓ design stops on a failed install (5) 501ms
     ✓ plan stops on a failed install (5) 492ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 481ms
     ✓ tracks origin/feat/{fid} when only the remote has it 598ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 478ms
     ✓ reports a package manager that could not run (127) apart from a failed install 575ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1404ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2328ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2240ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1717ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1595ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1489ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1830ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1620ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1113ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1196ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 981ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 858ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1217ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1368ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1432ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1360ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1451ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1433ms
     ✓ build: a leftover in a path with a space is set aside 1607ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1389ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1386ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1724ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1519ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1517ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1617ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1639ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1187ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1220ms
     ✓ build: restoring a file over a fully saved directory succeeds 1193ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1044ms
     ✓ build: saves an ignored submodule commit alone 1930ms
     ✓ build: saves an ignored submodule commit beside a source edit 1916ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2161ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1518ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1545ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 912ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1028ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1080ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 857ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1105ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1102ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1169ms
     ✓ build: honors a stable excludes file with different case in the config 1243ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 871ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1121ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1106ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1094ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1035ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 949ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1623ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1113ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1209ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1057ms
     ✓ build: a submodule with a changed commit survives resume 2087ms
     ✓ build: a submodule with an inner edit survives resume 1699ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1442ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1358ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1146ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1273ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1526ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1204ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1004ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 944ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1180ms
     ✓ commits leftovers when a copy entry points outside the checkout 1180ms
     ✓ never commits the entries setup copies in from the main checkout 1084ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 883ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 407ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 420ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 449ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 481ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 520ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 500ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 656ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 787ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 935ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 396ms
     ✓ leaves a clean worktree's history alone 808ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 927ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1183ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1320ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1670ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1425ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1262ms
     ✓ does not mark a resumed worktree it did not create 591ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 450ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 372ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 399ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 707ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 963ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 558ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (270 tests) 192665ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 454ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 370ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 372ms
       ✓ workflows start writes a session row with platform unknown when no host is found 406ms
       ✓ a run resumed in another host gets a second session row naming that host 663ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 340ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 337ms
   ✓ bkit workflows fail (54)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1192ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 453ms
     ✓ aborts a rebase only when one is in progress 462ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 366ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 645ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 861ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 894ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 889ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 445ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 431ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 466ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 454ms
     ✓ skips an error file in the log folder that is a directory 445ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 480ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 484ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 483ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 432ms
     ✓ a debug run in SOAK mode always needs a handover 301ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 633ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3527ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 505ms
       ✓ counts subagents of an earlier chat the run's session rows name 464ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1002ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 426ms
       ✓ records no context block, and still closes, outside a Claude Code session 517ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 479ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 474ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 660ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 417ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 455ms
     ✓ records ending held and publish false on the workflow-done row 426ms
     ✓ defaults the close row to ending done 455ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 471ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 422ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 390ms
     ✓ always writes the telemetry, whatever the runtime 401ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 326ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 360ms
     ✓ an unwritable stats path is logged and never fails the close 336ms
     ✓ appends the completeness row before the workflow-done row 425ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 423ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 412ms
     ✓ writes one completeness row per close 702ms
     ✓ leaves out the previous run's rows that share a second with this run's start 410ms
     ✓ still closes when the completeness check throws 412ms
     ✓ still closes when the completeness row write throws 444ms
     ✓ ship: run.pr, size of the squash commit, and coverage 469ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 671ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 428ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 381ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 508ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 493ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 536ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 485ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 510ms
     ✓ --record-step writes the close step's row before workflow-done 376ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 448ms
     ✓ --number without --outbox is a usage error 375ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 452ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 481ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 522ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 538ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 406ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1153ms
     ✓ --flush with nothing to record commits and pushes nothing 616ms
     ✓ --flush carries the named worktree's logs into the dev commit 1202ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1332ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1616ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1620ms
     ✓ closePr titles the PR by the record it carries 1554ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13107ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2464ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2589ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1494ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1458ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1480ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1344ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1441ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2315ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12247ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1437ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1500ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2201ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1423ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1378ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1632ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1635ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1504ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1403ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1497ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1352ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2400ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2198ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2196ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1342ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1399ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2007ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1127ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1194ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 362ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 389ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 386ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 439ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1081ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1124ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 857ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1096ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 915ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 951ms
     ✓ --push on dev never carries a row whose references name another feature 850ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 927ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1882ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1011ms
     ✓ --push commits in the named worktree, not the checkout it runs from 492ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2582ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1233ms
     ✓ preserves unlanded file deletions and ledger additions on close 2359ms
     ✓ preserves dirty work and uncertain branch evidence during close 2021ms
     ✓ preserves a local feature ref changed after its cleanup proof 2119ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1130ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1012ms
     ✓ a close that landed releases the lock 1032ms
     ✓ removes the worktree before it releases the lock 977ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1355ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12448ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2909ms
       ✓ closePr refuses when the PR base is unknown 1144ms
     ✓ leaves a worktree no workflow created, and its branch, in place 862ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 391ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 564ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 555ms
     ✓ record is present after workflows close and before the push 536ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1094ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1061ms
       ✓ a run closed by workflow-failed keeps no parked copy 1047ms
       ✓ a run closed by workflow-done keeps no parked copy 1182ms
       ✓ a FAILED run gets no row 1385ms
       ✓ a DONE run gets no row 1125ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1017ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 456ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 361ms
     ✓ puts each --line after the summary, in flag order 401ms
     ✓ --summary prints the file and keeps a copy in --outbox 352ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 349ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 48525ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 719ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 863ms
     ✓ says so when the adopted worktree has no hooks directory 412ms
     ✓ does not report a ~ hooks directory that exists 303ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 343ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 442ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 456ms
     ✓ debug in place on dev from a linked worktree records its own checkout 480ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 435ms
     ✓ a new run of the same FID rewrites startSha 755ms
     ✓ a resume of the same FID reuses the record 801ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1023ms
       ✓ drops a commit id that is not on the branch 858ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 834ms
       ✓ writes an empty commit list when the run has no run-commits row 843ms
       ✓ ignores a row from before the open run started 871ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1168ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1111ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 969ms
       ✓ ignores the row on origin/dev when the run there is closed 1084ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 876ms
         ✓ wins over the row on origin/dev, which is then not needed 1358ms
         ✓ wins over the row in the checkout's own log while the run is open 1213ms
         ✓ still drops a commit id that is not on the branch 1092ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1067ms
         ✓ is ignored when it was parked for another workflow 1094ms
         ✓ is removed once the record is rebuilt 1059ms
         ✓ is removed when the live record already stands for the open run 940ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 485ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 555ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 579ms
     ✓ a stale record without a lock is replaced 676ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 505ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1702ms
     ✓ names inherited commits and ship recovery in the refusal 419ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 501ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 441ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 582ms
       ✓ preserves staged-only mode during landed cleanup 613ms
       ✓ preserves staged-only type during landed cleanup 543ms
       ✓ preserves staged-only deletion during landed cleanup 544ms
       ✓ removes landed staged content when both index and working contents are on dev 511ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 566ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 918ms
         ✓ still refuses appended friction rows as uncommitted 525ms
         ✓ still refuses friction rows alone as uncommitted 465ms
         ✓ still refuses another dirty path as uncommitted 554ms
         ✓ still refuses an edited committed row as uncommitted 558ms
         ✓ still refuses a removed committed row as uncommitted 565ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 533ms
       ✓ deletes the proved local and remote branch at their landed tips 627ms
       ✓ retains the remote branch when origin refuses its conditional deletion 780ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 801ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 896ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 640ms
       ✓ still refuses as not-landed when a branch file differs from local dev 576ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 504ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 44397ms
   ✓ closed workflow runs do not supply a slop base to the full gate 577ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 390ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1752ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 731ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 768ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 532ms
     ✓ numbers runs within the workflow's active run and per step 556ms
     ✓ a PASS test-run row records no failed tests 550ms
     ✓ preserves the formal result when local evidence capture is unavailable 649ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 339ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 677ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 748ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 650ms
     ✓ --since-pass-of skips failing runs and steps it does not name 841ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 562ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 386ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 367ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 423ms
     ✓ a failed importer search runs the whole check 386ms
     ✓ --changed-since=feature-base starts at the feature's start commit 437ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 348ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 615ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 464ms
     ✓ only the required push gate records a receipt 397ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 395ms
   ✓ bkit tests red / green (52)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 414ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 570ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 306ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 522ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 387ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 713ms
     ✓ takeover (8)
       ✓ tests red records a passing pre-run takeover as updated against the run start 370ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 365ms
       ✓ a resumed tests red skips a taken-over entry 301ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 370ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 520ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 316ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 368ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 390ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 428ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 505ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 373ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 473ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 785ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 55435ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1272ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 327ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 367ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 377ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 387ms
   ✓ bkit steps finish (33)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 311ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 440ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 345ms
     ✓ writeStepRow refuses when a recorded path changed 421ms
     ✓ writeStepRow appends its commit sha to the record 353ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 352ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 315ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 446ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 305ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 610ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 491ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 341ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 490ms
     ✓ the tests step's finish passes its own group's and taken-over tests 396ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 432ms
     ✓ the same contradicted finish run again adds no second task or row 303ms
     ✓ a mixed refusal names both tests and words the problem for each kind 319ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 430ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 365ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 387ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 373ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 309ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 351ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 477ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 323ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 451ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 401ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 817ms
     ✓ the gaps-remediate and holistic steps build the output too 1034ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 647ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 649ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 664ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 564ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 689ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 741ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 420ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 632ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 550ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 566ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 798ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1538ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 608ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 608ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 502ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 639ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 563ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 563ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 507ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 647ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 378ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 651ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 38792ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 776ms
   ✓ preserves the requested event for selected-workflow verification 332ms
   ✓ requires selected other-workflow success at the exact pushed head 1204ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 749ms
     ✓ a CI selection keeps the failed job names, capstone left out 393ms
     ✓ filters branch and PR discovery by configured workflow and exact head 397ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 863ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 870ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 815ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 745ms
     ✓ --fetch refreshes origin/<branch> before gating 336ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 311ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1072ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 418ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 540ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1032ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 482ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 314ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 403ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 392ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 446ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 487ms
     ✓ CLI: verdict JSON, body scan, exit codes 337ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 738ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 538ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 527ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 524ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 331ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1148ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1016ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 319ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 379ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1188ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 319ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 308ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 308ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 301ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 309ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 31458ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2074ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1481ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1129ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1048ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1040ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 976ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 882ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 500ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 581ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 620ms
     ✓ the code step's refusal identifies the recorded red to restore 720ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1172ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3318ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 6048ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 3107ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 6760ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 35749ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 477ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 469ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 3665ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2907ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 715ms
     ✓ a genuinely new finding fails the gate 571ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 539ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 554ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 585ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1087ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 381ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 332ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 683ms
   ✓ bkit ci min-push (44)
     ✓ exits 0 when every changed file is a plan log or a ledger 363ms
     ✓ exits 1 naming the files outside, whatever the commit message says 345ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 597ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 406ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 354ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 685ms
     ✓ a top-level glob in the setting does not reach into folders 356ms
     ✓ a push that changes no files is not proven a min push 312ms
     ✓ exits 7 when a commit or its base cannot be read 369ms
     ✓ exits 0 when every changed file is an audit report under docs/audits 337ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 367ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 451ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 387ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 492ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 436ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 451ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 433ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 482ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 404ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 403ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 490ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 366ms
     ✓ --target=main refuses a change to an audit template's project section only 398ms
     ✓ --target=main accepts a plans-only range 312ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 421ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 326ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 324ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 308ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 309ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 453ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 448ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 30357ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 790ms
     ✓ runs code.ts through its declared gate in the built checkout 811ms
     ✓ runs code.ts through its declared gate in the built checkout 785ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 833ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1113ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 763ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 769ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 787ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 461ms
     ✓ runs the full gate for replayed debug code 642ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 954ms
     ✓ installs local dependencies against the built target tree 979ms
     ✓ runs the configured frozen install even without root dependencies 686ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 684ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1001ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1402ms
     ✓ never pushes local dev commits missing from origin/dev 1215ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2281ms
     ✓ dev moved before every push: exhausted, nothing landed 3457ms
     ✓ any other refusal is returned, not retried 1318ms
     ✓ pushToDev replays a commit range onto origin/dev 1066ms
     ✓ a replay retries on the new dev when dev moved 1626ms
     ✓ pushToDev log line names what it lands 770ms
     ✓ runs no git hooks in the throwaway checkout, and says so 744ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 756ms
     ✓ a push that fails without a server answer is returned once, never retried 636ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1003ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 762ms
     ✓ lands from a clone whose fetch refspec omits dev 829ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 23007ms
   ✓ bkit decisions counts (43)
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 339ms
     ✓ Try again is offered for every base verdict 481ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 420ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2300ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1287ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1471ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 989ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1259ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 845ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1647ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 500ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 19837ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2701ms
     ✓ a foreign commit made mid-run never reaches the remote 2631ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2089ms
     ✓ push from a level local dev is a plain push 945ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2450ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1322ms
     ✓ two records on dev: each push selects its own FID's commits 2317ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1075ms
     ✓ close commit tree excludes foreign files 1817ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2487ms
 ✓ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (28 tests) 53576ms
   ✓ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 1573ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 809ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 875ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 812ms
     ✓ tests run waits for a held tests lock and runs the gate once the holder finishes 1238ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 1277ms
     ✓ tests run holds the tests lock for the whole gate, so a second tests run waits 1837ms
     ✓ tests red runs its test file without waiting for a held tests lock 1315ms
     ✓ tests run under CI=true never waits on a held tests lock 1426ms
     ✓ tests run under CI=1 never waits on a held tests lock 864ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 1363ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 1358ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 1302ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 1403ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 1805ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 4882ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 3196ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 1274ms
     ✓ observes a unique helper identity through the real changed-files gate 2618ms
     ✓ charges an unavailable queue observation before a later verified wait 3142ms
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 3310ms
     ✓ tests jump refuses a run name no waiting run carries 1577ms
     ✓ tests jump refuses a run name two waiting runs share 505ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 3423ms
   ✓ test-span and test-run timing rows across workflow commands (4)
     ✓ records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry 1574ms
     ✓ records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts 5096ms
     ✓ branches push records a test-span row when another IN_PROGRESS status log exists in the repo 2177ms
     ✓ tests base records a test-span row when another IN_PROGRESS status log exists in the repo 1544ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 24055ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 310ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 555ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 316ms
     ✓ commits a deleted literal file and a filename beginning with two dots 385ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ --path records its commit on the run's record, like every other commit mode 348ms
     ✓ a recorded ledger commits only the rows the run appended 386ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 458ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 357ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2111ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 347ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 353ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 491ms
     ✓ real ledger append refuses supplied attribution without changing bytes 459ms
     ✓ an agent revision of an owner decision key is refused before any write 369ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 764ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 13314ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 6480ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3452ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2440ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 932ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 14687ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 375ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1182ms
     ✓ refuses merged entry when current feature evidence cannot be read 333ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 504ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 328ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 20397ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 301ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 327ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 388ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 462ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 825ms
     ✓ counts files committed since --base 448ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 621ms
     ✓ runs nothing and exits 0 when no file changed 374ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 364ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 604ms
     ✓ runs the --fallback gate even when no file changed, as it did before 596ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 374ms
     ✓ exits 4 when the gate could not run 620ms
     ✓ changed-since exits 81 with the holder read from the status file 588ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 635ms
     ✓ exits 1 when the gate exits 75 and writes no status file 629ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1388ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2126ms
     ✓ lists a file the subagent committed after the last step-done commit 598ms
     ✓ lists the same file when it is left uncommitted 500ms
     ✓ leaves out a file only the previous step's own commit touched 647ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 569ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 874ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 666ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 834ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 892ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 19053ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 662ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 689ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 362ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 303ms
     ✓ completes missing subagent attribution before a real append 338ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 370ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2371ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 422ms
     ✓ resolves a pending ledger intent after its invocation is stale 433ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6939ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1084ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1426ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 312ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1145ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 6486ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 359ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 478ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 399ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 322ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 6182ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 750ms
     ✓ workflow progress command wiring progress specialized completion producers 3156ms
     ✓ workflow progress command wiring progress gate only completions 396ms
     ✓ progress excludes noncompletions 924ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 9245ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 623ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 314ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1107ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 343ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 10930ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 415ms
     ✓ keeps each context's own section banner and drops every other context's 1030ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 352ms
   ✓ bkit context diff (10)
     ✓ diff from a group start covers only the group's commits 346ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 432ms
     ✓ --reset-log empties the step's clamp log before the record lands 570ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 316ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 500ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 577ms
     ✓ context diff without --base leaves out an unpushed local dev commit 320ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 5378ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1342ms
     ✓ runGit names ENOBUFS when output passes the limit 740ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 680ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1009ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 4829ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 433ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 765ms
     ✓ challenge gate without --base sizes only the branch's own lines 384ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (127 tests) 5207ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1061ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 990ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (91 tests) 4900ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 427ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2457ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 374ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2262ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 825ms
     ✓ validates adapted legacy and fallback context through the same receipt path 309ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 2128ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 316ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1621ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1693ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1472ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 1092ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 1006ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 885ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 521ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 942ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 386ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (390 tests) 932ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 397ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 244ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 429ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 105ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 72ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 73ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 64ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (16 tests) 60ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 27ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 16ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms

 Test Files  52 passed (52)
   Affected  52 of 269 test files (related to 8 files)
      Tests  4409 passed (4409)
   Start at  05:38:52
   Duration  320.99s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797363532288-9335-43d984e202a6-wZG6fp/reports/vitest-9590.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 21ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 353ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (91 tests) 4114ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 375ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2042ms
 ✓ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (28 tests) 49242ms
   ✓ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 1949ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 1026ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 1150ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 874ms
     ✓ tests run waits for a held tests lock and runs the gate once the holder finishes 1133ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 1039ms
     ✓ tests run holds the tests lock for the whole gate, so a second tests run waits 1797ms
     ✓ tests red runs its test file without waiting for a held tests lock 1282ms
     ✓ tests run under CI=true never waits on a held tests lock 1445ms
     ✓ tests run under CI=1 never waits on a held tests lock 822ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 668ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 689ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 785ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 834ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 1093ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 3609ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 2837ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 1164ms
     ✓ observes a unique helper identity through the real changed-files gate 2348ms
     ✓ charges an unavailable queue observation before a later verified wait 2674ms
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 3411ms
     ✓ tests jump refuses a run name no waiting run carries 1831ms
     ✓ tests jump refuses a run name two waiting runs share 647ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 4293ms
   ✓ test-span and test-run timing rows across workflow commands (4)
     ✓ records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry 1954ms
     ✓ records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts 4661ms
     ✓ branches push records a test-span row when another IN_PROGRESS status log exists in the repo 1961ms
     ✓ tests base records a test-span row when another IN_PROGRESS status log exists in the repo 1263ms

 Test Files  4 passed (4)
      Tests  159 passed (159)
   Start at  05:44:14
   Duration  49.45s (tests 98%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797363532288-9335-43d984e202a6-wZG6fp/reports/vitest-9920.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts dist/commands/workflow/branches.js dist/commands/workflow/run-facts.js dist/commands/workflow/tests-base.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
