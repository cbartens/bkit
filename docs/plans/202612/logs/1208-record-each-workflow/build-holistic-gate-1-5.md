
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/shared/chats.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/shared/chats.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 70876ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 688ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1157ms
     ✓ keeps a queue-only contender from changing another gate's evidence 991ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1529ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2618ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1413ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 698ms
     ✓ uses tested on a local formal row with no source discriminator 1761ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3276ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2419ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3313ms
     ✓ diagnostic comparison runs each unchanged failed file once 974ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 829ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 463ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 721ms
     ✓ cannot verify a comparison when the runner edits the tracked source 829ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1638ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 898ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3007ms
     ✓ does not attribute a later report generation to the original suite 1274ms
     ✓ compares distinct classes in one file with one runner invocation 1326ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2932ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 800ms
     ✓ keeps gate generations separate across resume and reused log retries 1819ms
     ✓ recognizes passing reports and custom logs by captured provenance 1256ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2651ms
     ✓ rejects source edits and unsafe generated output claims 4253ms
     ✓ invalidates passing observations when source or capture changes during comparison 2446ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1428ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 395ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 308ms
     ✓ copies the worktreeCopy entries into the base checkout 305ms
     ✓ a base file run that writes no report reads unknown 319ms
     ✓ a CI run that cannot settle the base falls back to the local run 2076ms
     ✓ a pull_request-event CI run at the base sha does not settle none 401ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 362ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 360ms
     ✓ the base test run does not inherit the hooks-off git config 351ms
     ✓ adopt follows the run's runtimeWorktrees 744ms
     ✓ preserves pinned plain base numbers and nested-report case order 1740ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1661ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4456ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2461ms
     ✓ refuses to overwrite a symlink target at --out 1555ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 921ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1713ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (288 tests) 63142ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1208ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 377ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 382ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 323ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 422ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 431ms
   ✓ bkit steps finish (31)
     ✓ --commit=auto never stages a copied-in worktree.copy file 339ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 421ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 363ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 544ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 336ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 344ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 485ms
     ✓ writeStepRow refuses when a recorded path changed 586ms
     ✓ writeStepRow appends its commit sha to the record 494ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 458ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (47)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 447ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 373ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 504ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 644ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 501ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 423ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 655ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 345ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 348ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 404ms
     ✓ the tests step's finish passes its own group's and taken-over tests 572ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 302ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 357ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 318ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 335ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 312ms
     ✓ refuses a later code step that changes a BLOCKED change again 352ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 339ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 519ms
     ✓ the same contradicted finish run again adds no second task or row 374ms
     ✓ exit 11 adds a takeover while the owning task is open 332ms
     ✓ a mixed refusal names both tests and words the problem for each kind 368ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 346ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 309ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 451ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 390ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 514ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 489ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 358ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 437ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 589ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 385ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 595ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 319ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 536ms
   ✓ bkit steps finish — a build code step makes the generated output current first (28)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 945ms
     ✓ the gaps-remediate and holistic steps build the output too 1179ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 328ms
     ✓ an empty bkit:generate script counts as undeclared 326ms
     ✓ a step that is not a code step never runs bkit:generate 354ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 748ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 856ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 829ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 649ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 770ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 825ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 543ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 817ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 660ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 686ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 925ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1554ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 635ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 587ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 531ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 731ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 546ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 597ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 583ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 807ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 574ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 184370ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 311ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 449ms
     ✓ produces byte-identical output to merge=union 457ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 400ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 337ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 554ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 468ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 427ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 411ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 301ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 421ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 512ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 345ms
     ✓ removes a stale sentinel when the rebase succeeds 326ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 422ms
     ✓ resolves a conflict in each of two replayed commits across rounds 353ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 336ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 479ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 381ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 396ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 355ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 341ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 360ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 373ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 333ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 325ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 383ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 467ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 405ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 457ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 354ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 630ms
     ✓ runs exactly one git push 532ms
     ✓ --set-upstream records the upstream 302ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 573ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 908ms
     ✓ --require-ci pushes as-is when dev has not moved 387ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 669ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1032ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 492ms
     ✓ --mode=abort pushes when the branch has no open PR 355ms
     ✓ --open-pr carries the MCP answer and skips gh 330ms
     ✓ --mode=abort on dev pushes plainly without probing 318ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 953ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 518ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 606ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1460ms
     ✓ skip-ci HEAD on the replay is refused 401ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1005ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1370ms
     ✓ a level local dev is a plain push, recording nothing extra 502ms
     ✓ a record with no commits pushes nothing 360ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 570ms
     ✓ a rewritten branch is refused, never forced 365ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 639ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 506ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 542ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 543ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 613ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 573ms
     ✓ an up-to-date branch is a no-op 350ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 580ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 331ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 349ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 355ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 321ms
     ✓ scan-diff finds an added skip 305ms
     ✓ scan-diff reports a disabled test with its line 309ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 783ms
     ✓ a title that already carries the marker is left alone 504ms
     ✓ with no open PR: pushes the marker commit and edits no title 567ms
     ✓ a re-run is deduped: no second marker commit 594ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 646ms
     ✓ --title-set skips gh entirely 402ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 865ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1540ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 859ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1835ms
     ✓ continues only the explicitly recorded target through the public merge command 1322ms
     ✓ fetches the unseen feature head before classifying the base 891ms
     ✓ fast forwards the feature before either base path is chosen 1927ms
     ✓ merges divergent feature tips without rebasing either side 1075ms
     ✓ continues the feature merge before starting a dev merge 1596ms
     ✓ publishes local code with a CI running head before bookkeeping 1855ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2466ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1720ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1174ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 914ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1853ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1013ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1226ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1824ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1153ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1166ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 791ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 928ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 458ms
     ✓ Path B once dev moved; --head checks a given commit 676ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 655ms
     ✓ --merge-docs merges dev when docs/ is behind 767ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 807ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1087ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1075ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 868ms
     ✓ --merge-docs skips an empty bkit:generate script 833ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 682ms
     ✓ --merge-docs never merges on dev itself 645ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 923ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1021ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1008ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1149ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 578ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1218ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 980ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1413ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1047ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1148ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1606ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1082ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1368ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 933ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 384ms
     ✓ exits 10 when the fetch fails 407ms
     ✓ refuses --merge-docs with --head, and an unknown --head 452ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1067ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 982ms
     ✓ sync writes --sentinel under a linked folder inside the repository 931ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 929ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 923ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 956ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 492ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 425ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2976ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 796ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 925ms
     ✓ a failed install stops ship (16) 757ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 838ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 814ms
     ✓ exits 10 when the fetch fails 642ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 420ms
     ✓ preserves unlanded file type changes in the shared landed comparison 468ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 992ms
     ✓ names only the file whose branch version never reached dev 941ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 957ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1209ms
     ✓ a path under a directory named : that dev never touched is not reported landed 451ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 323ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 428ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2261ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2301ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2131ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2508ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3321ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4284ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 584ms
     ✓ local: names unpushed dev as the cause when the branch carries it 711ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 749ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1384ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1466ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1319ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5388ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1262ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1353ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1096ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 680ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1586ms
     ✓ land removes the worktree when only the copied .env is untracked 1443ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1232ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1612ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2282ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1494ms
     ✓ landPr refuses a main-based PR without retrying 557ms
     ✓ landPr refuses when the PR base is unknown 453ms
     ✓ PR not open (closed): stops (17) at once, no retry 602ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 689ms
     ✓ --attempt names the merge round in a fix commit 659ms
     ✓ commits a rewritten and a deleted tracked file 729ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 638ms
     ✓ reports undeclared and runs nothing with no scripts 412ms
     ✓ reports undeclared and runs nothing with an empty script 450ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 547ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 637ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 441ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 585ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 553ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 579ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 645ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 326ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 195319ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1107ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 42176ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 660ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 528ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 484ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 641ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 830ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1159ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 572ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 425ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 445ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 428ms
     ✓ design installs dependencies like build and debug 440ms
     ✓ plan installs dependencies like build and debug 434ms
     ✓ design stops on a failed install (5) 437ms
     ✓ plan stops on a failed install (5) 831ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 449ms
     ✓ tracks origin/feat/{fid} when only the remote has it 577ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 502ms
     ✓ reports a package manager that could not run (127) apart from a failed install 635ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1137ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2058ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2029ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1446ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1504ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1497ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2026ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1417ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 911ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1068ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 967ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 973ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1478ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1523ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1391ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1656ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1728ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1666ms
     ✓ build: a leftover in a path with a space is set aside 1814ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1546ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1612ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1998ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1895ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1817ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1899ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1931ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1598ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1831ms
     ✓ build: restoring a file over a fully saved directory succeeds 1637ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1318ms
     ✓ build: saves an ignored submodule commit alone 2496ms
     ✓ build: saves an ignored submodule commit beside a source edit 2498ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3243ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2301ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2482ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1316ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1256ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1577ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1609ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1858ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1679ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1754ms
     ✓ build: honors a stable excludes file with different case in the config 1789ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1192ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1888ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1861ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1944ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1835ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1680ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2931ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1453ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1341ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1282ms
     ✓ build: a submodule with a changed commit survives resume 2896ms
     ✓ build: a submodule with an inner edit survives resume 2117ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1659ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1689ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1792ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1853ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2186ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 380ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1369ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1367ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1413ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1379ms
     ✓ commits leftovers when a copy entry points outside the checkout 1126ms
     ✓ never commits the entries setup copies in from the main checkout 1263ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1280ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 641ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 767ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 851ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 802ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 751ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 720ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 935ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1079ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1293ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 571ms
     ✓ leaves a clean worktree's history alone 1536ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1719ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2062ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2035ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1864ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1925ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1643ms
     ✓ does not mark a resumed worktree it did not create 806ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 560ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 411ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 300ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 414ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 749ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1121ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 631ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (265 tests) 196021ms
   ✓ bkit workflows start (21)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 539ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 413ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 352ms
       ✓ workflows start writes a session row with platform unknown when no host is found 352ms
       ✓ a run resumed in another host gets a second session row naming that host 585ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 707ms
     ✓ aborts a rebase only when one is in progress 318ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 606ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 501ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 496ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 533ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 339ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 328ms
     ✓ records ending held and publish false on the workflow-done row 335ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 401ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 571ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 355ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 341ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ handover --push commits the record when a copy entry points outside the checkout 380ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 387ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 931ms
     ✓ --flush with nothing to record commits and pushes nothing 522ms
     ✓ --flush carries the named worktree's logs into the dev commit 883ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1211ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1280ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1318ms
     ✓ closePr titles the PR by the record it carries 1378ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12544ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1770ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2204ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1277ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1303ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1365ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1348ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1358ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2019ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12172ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1521ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1530ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3326ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1553ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1157ms
     ✓ a close that landed releases the lock 1441ms
     ✓ removes the worktree before it releases the lock 1643ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1516ms
     ✓ leaves a worktree no workflow created, and its branch, in place 995ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 503ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 634ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 822ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1569ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1542ms
       ✓ a run closed by workflow-failed keeps no parked copy 1200ms
       ✓ a run closed by workflow-done keeps no parked copy 1215ms
       ✓ a FAILED run gets no row 1217ms
       ✓ a DONE run gets no row 1178ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1194ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 455ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1829ms
     ✓ vitest — with no report path the test file is left as it was 833ms
     ✓ a run naming files of two kinds is refused as a usage error 418ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 571ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 657ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 364ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 469ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30574ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 47888ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 368ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 543ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 913ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 407ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 416ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 434ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 579ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 629ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 660ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 641ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 419ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1202ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 334ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 415ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1464ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 339ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 307ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 387ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 382ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 378ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 397ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 428ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1990ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 800ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 879ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 586ms
     ✓ numbers runs within the workflow's active run and per step 670ms
     ✓ a PASS test-run row records no failed tests 599ms
     ✓ preserves the formal result when local evidence capture is unavailable 713ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 527ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 434ms
     ✓ --since-pass-of skips failing runs and steps it does not name 737ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 553ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 362ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 359ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 382ms
     ✓ a failed importer search runs the whole check 420ms
     ✓ --changed-since=feature-base starts at the feature's start commit 501ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 391ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 420ms
   ✓ bkit tests red / green (48)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 400ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 569ms
     ✓ per-test proof (4)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 368ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 431ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 305ms
     ✓ green: lists each gap kind, with the runner output 306ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 577ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 324ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 314ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 961ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1141ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 876ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 902ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 906ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 546ms
     ✓ runs the full gate for replayed debug code 681ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 933ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 729ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 855ms
     ✓ a push that fails without a server answer is returned once, never retried 729ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1144ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 782ms
     ✓ lands from a clone whose fetch refspec omits dev 852ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (160 tests) 24884ms
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 35308ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 477ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 305ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2890ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 804ms
     ✓ a genuinely new finding fails the gate 582ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 592ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 571ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 444ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 448ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 466ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 305ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 753ms
     ✓ counts files committed since --base 424ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 644ms
     ✓ runs nothing and exits 0 when no file changed 399ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 383ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2829ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2026ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 794ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 17217ms
   ✓ the dispatch seam on a real worktree (7)
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 508ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 840ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 352ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 5951ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4701ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1315ms
     ✓ runGit names ENOBUFS when output passes the limit 495ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 521ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 973ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1301ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1724ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1745ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 577ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 543ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 357ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (367 tests) 567ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 313ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 303ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag delete alongside that tag → still skipped 305ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 374ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 322ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 352ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 428ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 362ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 385ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 319ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 316ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 311ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 354ms
     ✓ .husky/pre-push: a gate fails → no disk prune 342ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 368ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 313ms
     ✓ a stale register stops the push before any gate runs 327ms
     ✓ bkit check fails → the push stops before any gate runs 378ms
     ✓ the dependency audit runs before any gate, when its script is present 358ms
     ✓ no dependency-audit script → skipped, the gates still run 323ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 455ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 395ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 461ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 394ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 491ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 437ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 507ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 471ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 305ms
     ✓ branch with no open PR → no check, push goes on 324ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 331ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 468ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 417ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1149ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1254ms
     ✓ base fetch fails → warns, gates run 1571ms
     ✓ dev push → no PR lookup 1128ms
     ✓ min push of a conflicting PR → blocked 1614ms
> [bkit] TRUNCATED HERE — 983 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 135 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1279ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1072ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 655ms
(node:79652) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (138 tests) 372ms
 ✓ .bkit/core/engine/shared/chats.test.ts (27 tests) 346ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 227ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 81ms
(node:82551) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:82551) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 75ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 42ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 145053ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 391ms
     ✓ install --claude does not write Serena or graphify examples 645ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 429ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 469ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 469ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 504ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1459ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1552ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1547ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2501ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2657ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2632ms
     ✓ malformed .mcp.json fails install instead of being overwritten 496ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2444ms
     ✓ an adopted copy of every template survives upgrade and check 2561ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2460ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2480ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 916ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3758ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2047ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1546ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2298ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3242ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2090ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1990ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 3426ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3249ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2181ms
     ✓ a dry-run hook and CI token migration writes nothing 1150ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2773ms
     ✓ a second check-name migration writes nothing 2576ms
     ✓ a dry-run check-name migration writes and moves nothing 965ms
     ✓ a second Vale migration and a dry run write nothing 2324ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1839ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1663ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1884ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1590ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1440ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1465ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1426ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1414ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1428ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1443ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1892ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1993ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2057ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1103ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 530ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1852ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2258ms
     ✓ migrates legacy ownership without changing project text or core ownership 2488ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1726ms
     ✓ previews project document migration without mutating the checkout 929ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1867ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1428ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1553ms
     ✓ install names the missing root lint-staged config under its own log prefix 1420ms
     ✓ check names the missing root lint-staged config under its own log prefix 1268ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1092ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1450ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1467ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1471ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1315ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2678ms
     ✓ upgrade names each retired entry it removed 1370ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1319ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2567ms
     ✓ upgrade over a contained settings file changes only the retired line 1350ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1090ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1917ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 3730ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1805ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1722ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1590ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1574ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 5729ms
     ✓ area migration runs with no tracker and with adoption declined 3096ms
     ✓ customised local guides forms and project rules survive upgrade 1371ms
     ✓ resolved migration repeats with identical repository bytes 2009ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests) 189575ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 430ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 450ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 345ms
     ✓ a refused --continue carries git's own reason 432ms
     ✓ --file records nothing for a refused rebase 328ms
     ✓ refuses a code conflict and aborts the rebase on the spot 384ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 350ms
     ✓ produces byte-identical output to merge=union 677ms
     ✓ restores a trailing newline so the next append starts on its own line 440ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 421ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 628ms
     ✓ refuses a union that leaves a line which is not JSON 369ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 514ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 798ms
     ✓ refuses a lockfile whose regenerate command fails 387ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 647ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 624ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 595ms
     ✓ refuses and aborts when both sides changed the hand-written region 349ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 420ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 536ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 675ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 393ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 477ms
     ✓ refuses and aborts when a side deleted the install record 376ms
     ✓ refuses a conflicted doc the repo's script does not list 340ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 336ms
     ✓ removes a stale sentinel when the rebase succeeds 457ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 584ms
     ✓ resolves a conflict in each of two replayed commits across rounds 518ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 486ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 728ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 561ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 561ms
     ✓ refuses another feature's plan log and names the rule in the reason 354ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 334ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 514ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 453ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 326ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 501ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 363ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 506ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 316ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 451ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 455ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 524ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 644ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) when nothing landed since the base 300ms
       ✓ runs (0) with the landed path count once dev moved 577ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 316ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 619ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 365ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 498ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 841ms
     ✓ runs exactly one git push 796ms
     ✓ --set-upstream records the upstream 496ms
     ✓ refuses with no branch checked out 332ms
     ✓ --mode=dev refuses a feature checkout 309ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 783ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1244ms
     ✓ --require-ci pushes as-is when dev has not moved 518ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1042ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1496ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 439ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 643ms
     ✓ --mode=abort pushes when the branch has no open PR 545ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 395ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 368ms
     ✓ --open-pr carries the MCP answer and skips gh 520ms
     ✓ --mode=abort on dev pushes plainly without probing 437ms
     ✓ rejects an unknown mode 326ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1433ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 729ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 930ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1918ms
     ✓ skip-ci HEAD on the replay is refused 590ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1405ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1783ms
     ✓ a level local dev is a plain push, recording nothing extra 732ms
     ✓ a record with no commits pushes nothing 552ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 327ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 708ms
     ✓ a rewritten branch is refused, never forced 528ms
     ✓ refuses dev and main with exit 21 and pushes nothing 305ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 797ms
     ✓ refuses a detached HEAD (exit 5) 348ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 663ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 706ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 677ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 854ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 332ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 783ms
     ✓ an up-to-date branch is a no-op 481ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 817ms
     ✓ a fetch that fails exits 10 377ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 420ms
     ✓ scan-diff still reports a new skip when its test … 408ms
     ✓ scan-diff reports a skip moved onto a different t… 397ms
     ✓ scan-diff does not cancel a skip moved between am… 362ms
     ✓ scan-diff does not spend an unchanged duplicate t… 363ms
     ✓ scan-diff recognizes a renamed test file 400ms
     ✓ scan-diff recognizes a suite moved into a differe… 353ms
     ✓ scan-diff does not let unrelated additions hide a… 353ms
     ✓ scan-diff attributes deletion to its old test ins… 389ms
     ✓ scan-diff consumes each moved assertion once and … 367ms
     ✓ scan-diff does not match identical assertions fro… 358ms
     ✓ scan-diff does not match the same leaf test name … 394ms
     ✓ scan-diff does not match a same-named test with d… 388ms
     ✓ scan-diff does not match a same-named test with c… 400ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 373ms
     ✓ --paths with no match exits 1 339ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 525ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 528ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 348ms
     ✓ --marker reads a diff over 1 MiB 375ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 470ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 393ms
     ✓ scan-diff finds an added skip 414ms
     ✓ scan-diff ignores a skip predating the base 379ms
     ✓ scan-diff reports a disabled test with its line 437ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 440ms
     ✓ scan-diff ignores a removed comment in a test file 448ms
     ✓ scan-diff ignores an assertion moved within the file 436ms
     ✓ scan-diff still reports a removed assertion 464ms
     ✓ scan-diff reports an assertion re-added only outside the test file 435ms
     ✓ scan-diff finds an added pytest mark skip 464ms
     ✓ scan-diff finds an added unittest skip 449ms
     ✓ scan-diff finds an added bare skip call 408ms
     ✓ scan-diff ignores a quoted skip in a documentation file 450ms
     ✓ scan-diff ignores a marker literal in a non-test source file 453ms
     ✓ scan-diff ignores an assertion whose expectation changed 407ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 413ms
     ✓ scan-diff reports a deleted test file 463ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 325ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 972ms
     ✓ a title that already carries the marker is left alone 602ms
     ✓ with no open PR: pushes the marker commit and edits no title 647ms
     ✓ a re-run is deduped: no second marker commit 814ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 886ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 371ms
     ✓ --title-set skips gh entirely 650ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1135ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2029ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1139ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2445ms
     ✓ continues only the explicitly recorded target through the public merge command 1518ms
     ✓ fetches the unseen feature head before classifying the base 1030ms
     ✓ fast forwards the feature before either base path is chosen 2346ms
     ✓ merges divergent feature tips without rebasing either side 1209ms
     ✓ continues the feature merge before starting a dev merge 1920ms
     ✓ publishes local code with a CI running head before bookkeeping 2052ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3133ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2377ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1501ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1147ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1953ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1070ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1280ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1854ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1155ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1108ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 767ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 753ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 420ms
     ✓ Path B once dev moved; --head checks a given commit 686ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 620ms
     ✓ --merge-docs merges dev when docs/ is behind 735ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 732ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1056ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 990ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 872ms
     ✓ --merge-docs skips an empty bkit:generate script 743ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 671ms
     ✓ --merge-docs never merges on dev itself 558ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 878ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 837ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 803ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 814ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 500ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1191ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1069ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1514ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 932ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1129ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1408ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1075ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1280ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 823ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 390ms
     ✓ exits 10 when the fetch fails 355ms
     ✓ refuses --merge-docs with --head, and an unknown --head 386ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 948ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 883ms
     ✓ sync writes --sentinel under a linked folder inside the repository 813ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 823ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 801ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 709ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 378ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 324ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2106ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 510ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 579ms
     ✓ a failed install stops ship (16) 495ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 512ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 492ms
     ✓ exits 10 when the fetch fails 372ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 337ms
     ✓ preserves unlanded file type changes in the shared landed comparison 360ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 798ms
     ✓ names only the file whose branch version never reached dev 795ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 659ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 902ms
     ✓ a path under a directory named : that dev never touched is not reported landed 334ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1332ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1245ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1215ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1216ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2434ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2863ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 457ms
     ✓ local: names unpushed dev as the cause when the branch carries it 492ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 553ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1106ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1011ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 815ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3788ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 899ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 929ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 865ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 560ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1347ms
     ✓ land removes the worktree when only the copied .env is untracked 1085ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 911ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1048ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1934ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1293ms
     ✓ landPr refuses a main-based PR without retrying 446ms
     ✓ landPr refuses when the PR base is unknown 416ms
     ✓ PR not open (closed): stops (17) at once, no retry 544ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 436ms
     ✓ --attempt names the merge round in a fix commit 436ms
     ✓ commits a rewritten and a deleted tracked file 453ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 389ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 350ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 440ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 333ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 500ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 492ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 499ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 510ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (265 tests) 195324ms
   ✓ bkit workflows start (21)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 768ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 459ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 430ms
       ✓ workflows start writes a session row with platform unknown when no host is found 422ms
       ✓ a run resumed in another host gets a second session row naming that host 642ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 340ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 328ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 985ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 360ms
     ✓ aborts a rebase only when one is in progress 465ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 337ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 395ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 838ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 731ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 700ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 355ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 331ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 322ms
     ✓ skips an error file in the log folder that is a directory 307ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 322ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 338ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 313ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 437ms
       ✓ counts subagents of an earlier chat the run's session rows name 430ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 431ms
       ✓ records no context block, and still closes, outside a Claude Code session 434ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 420ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 457ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 689ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 508ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 461ms
     ✓ records ending held and publish false on the workflow-done row 451ms
     ✓ defaults the close row to ending done 453ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 614ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 559ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 483ms
     ✓ always writes the telemetry, whatever the runtime 417ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 324ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 408ms
     ✓ an unwritable stats path is logged and never fails the close 377ms
     ✓ appends the completeness row before the workflow-done row 443ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 427ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 451ms
     ✓ writes one completeness row per close 756ms
     ✓ leaves out the previous run's rows that share a second with this run's start 468ms
     ✓ still closes when the completeness check throws 499ms
     ✓ still closes when the completeness row write throws 487ms
     ✓ ship: run.pr, size of the squash commit, and coverage 572ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 878ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 529ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 451ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 663ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 593ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 600ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 546ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 544ms
     ✓ --record-step writes the close step's row before workflow-done 411ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 413ms
     ✓ --number without --outbox is a usage error 440ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 547ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 506ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 562ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 518ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 429ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1312ms
     ✓ --flush with nothing to record commits and pushes nothing 655ms
     ✓ --flush carries the named worktree's logs into the dev commit 1250ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1669ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1691ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1654ms
     ✓ closePr titles the PR by the record it carries 1681ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13507ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2565ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2729ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1672ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1631ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1707ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1798ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1707ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2498ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12604ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1610ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1684ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2362ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1600ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1620ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1860ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1818ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1796ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1561ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1815ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1997ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2545ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2616ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2722ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1817ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1904ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2714ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1761ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1770ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 596ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 360ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 524ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 506ms
       ✓ --ref, no push → route stop, no message 306ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 394ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1359ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1612ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1315ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1357ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1110ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1173ms
     ✓ --push on dev never carries a row whose references name another feature 996ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 884ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1722ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1140ms
     ✓ --push commits in the named worktree, not the checkout it runs from 576ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1350ms
     ✓ preserves unlanded file deletions and ledger additions on close 2412ms
     ✓ preserves dirty work and uncertain branch evidence during close 2174ms
     ✓ preserves a local feature ref changed after its cleanup proof 2136ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1142ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 887ms
     ✓ a close that landed releases the lock 1081ms
     ✓ removes the worktree before it releases the lock 1136ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1482ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12114ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2257ms
       ✓ closePr refuses when the PR base is unknown 1271ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1041ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 343ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 350ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 481ms
     ✓ record is present after workflows close and before the push 519ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1028ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1048ms
       ✓ a run closed by workflow-failed keeps no parked copy 1296ms
       ✓ a run closed by workflow-done keeps no parked copy 1269ms
       ✓ a FAILED run gets no row 940ms
       ✓ a DONE run gets no row 825ms
     ✓ failed handover from dev removes the record and keeps recorded paths 758ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 326ms

 Test Files  15 passed (15)
      Tests  1710 passed (1710)
   Start at  16:26:30
   Duration  195.61s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797142891231-48626-c671755efb85-9eXp8z/reports/vitest-52868.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797142891231-48626-c671755efb85-9eXp8z/reports/bats-i9lCyE tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 467 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 253 ms
ok 3 refresh drops a file deleted in the index from the build # in 209 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 264 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 101 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 67 ms
ok 7 an absent doc is built from the starter # in 51 ms
ok 8 a doc with one marker stops the run and is not written # in 51 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 51 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 48 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 49 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts DETAILS.md dist/commands/workflow/run-facts.js dist/shared/chats.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1208-record-each-workflow
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1770 of 3536 lines (149 KB of 291 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
