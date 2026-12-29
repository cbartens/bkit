
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/challenge.js dist/commands/workflow/decisions.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary-findings.js dist/commands/workflow/summary.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/challenge.js dist/commands/workflow/decisions.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary-findings.js dist/commands/workflow/summary.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 78399ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 18231ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1357ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1424ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 796ms
     ✓ node — with no report path the test file is left as it was 18474ms
     ✓ bats — with no report path the test file is left as it was 1493ms
     ✓ node — with no report path the test file is left as it was 1550ms
     ✓ vitest — with no report path the test file is left as it was 856ms
     ✓ a run naming files of two kinds is refused as a usage error 390ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 525ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 612ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 491ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 407ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 663ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 489ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30635ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 90188ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1278ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2293ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1875ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2421ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4187ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2012ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1167ms
     ✓ uses tested on a local formal row with no source discriminator 2919ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 4609ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3103ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4246ms
     ✓ diagnostic comparison runs each unchanged failed file once 1294ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1085ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 549ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 932ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1021ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1848ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1052ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3734ms
     ✓ does not attribute a later report generation to the original suite 1685ms
     ✓ compares distinct classes in one file with one runner invocation 1583ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3520ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 998ms
     ✓ keeps gate generations separate across resume and reused log retries 2153ms
     ✓ recognizes passing reports and custom logs by captured provenance 1271ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2986ms
     ✓ rejects source edits and unsafe generated output claims 5580ms
     ✓ invalidates passing observations when source or capture changes during comparison 3095ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1730ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 455ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 338ms
     ✓ copies the worktreeCopy entries into the base checkout 334ms
     ✓ a base file run that writes no report reads unknown 310ms
     ✓ a CI run that cannot settle the base falls back to the local run 1789ms
     ✓ a pull_request-event CI run at the base sha does not settle none 317ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 320ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 333ms
     ✓ the base test run does not inherit the hooks-off git config 306ms
     ✓ adopt follows the run's runtimeWorktrees 665ms
     ✓ preserves pinned plain base numbers and nested-report case order 1607ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1676ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4749ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2637ms
     ✓ refuses to overwrite a symlink target at --out 2324ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1641ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2916ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 178889ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 439ms
     ✓ produces byte-identical output to merge=union 494ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 466ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 399ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 595ms
     ✓ refuses a lockfile whose regenerate command fails 300ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 439ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 394ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 378ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 326ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 403ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 319ms
     ✓ removes a stale sentinel when the rebase succeeds 326ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 430ms
     ✓ resolves a conflict in each of two replayed commits across rounds 359ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 374ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 535ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 436ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 416ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 362ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 309ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 321ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 323ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 396ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 341ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 358ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 420ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 370ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 691ms
     ✓ runs exactly one git push 545ms
     ✓ --set-upstream records the upstream 313ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 584ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 934ms
     ✓ --require-ci pushes as-is when dev has not moved 337ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 619ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 992ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 464ms
     ✓ --mode=abort pushes when the branch has no open PR 352ms
     ✓ --open-pr carries the MCP answer and skips gh 447ms
     ✓ --mode=abort on dev pushes plainly without probing 329ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1162ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 559ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 627ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1638ms
     ✓ skip-ci HEAD on the replay is refused 415ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1038ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1505ms
     ✓ a level local dev is a plain push, recording nothing extra 495ms
     ✓ a record with no commits pushes nothing 364ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 571ms
     ✓ a rewritten branch is refused, never forced 414ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 632ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 537ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 488ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 491ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 577ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 645ms
     ✓ an up-to-date branch is a no-op 407ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 621ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 344ms
     ✓ scan-diff still reports a new skip when its test … 336ms
     ✓ scan-diff reports a skip moved onto a different t… 377ms
     ✓ scan-diff does not cancel a skip moved between am… 338ms
     ✓ scan-diff does not spend an unchanged duplicate t… 341ms
     ✓ scan-diff recognizes a renamed test file 344ms
     ✓ scan-diff recognizes a suite moved into a differe… 346ms
     ✓ scan-diff does not let unrelated additions hide a… 347ms
     ✓ scan-diff attributes deletion to its old test ins… 354ms
     ✓ scan-diff consumes each moved assertion once and … 372ms
     ✓ scan-diff does not match identical assertions fro… 492ms
     ✓ scan-diff does not match the same leaf test name … 446ms
     ✓ scan-diff does not match a same-named test with d… 386ms
     ✓ scan-diff does not match a same-named test with c… 393ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 430ms
     ✓ --paths with no match exits 1 345ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 395ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 363ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 336ms
     ✓ scan-diff reports a disabled test with its line 313ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 317ms
     ✓ scan-diff ignores a removed comment in a test file 313ms
     ✓ scan-diff ignores an assertion moved within the file 319ms
     ✓ scan-diff still reports a removed assertion 318ms
     ✓ scan-diff reports an assertion re-added only outside the test file 322ms
     ✓ scan-diff finds an added pytest mark skip 411ms
     ✓ scan-diff finds an added unittest skip 338ms
     ✓ scan-diff finds an added bare skip call 314ms
     ✓ scan-diff ignores a quoted skip in a documentation file 317ms
     ✓ scan-diff ignores a marker literal in a non-test source file 310ms
     ✓ scan-diff ignores an assertion whose expectation changed 313ms
     ✓ scan-diff reports a deleted test file 305ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 758ms
     ✓ a title that already carries the marker is left alone 442ms
     ✓ with no open PR: pushes the marker commit and edits no title 454ms
     ✓ a re-run is deduped: no second marker commit 507ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 555ms
     ✓ --title-set skips gh entirely 323ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 647ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1233ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 793ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2083ms
     ✓ continues only the explicitly recorded target through the public merge command 1204ms
     ✓ fetches the unseen feature head before classifying the base 862ms
     ✓ fast forwards the feature before either base path is chosen 1889ms
     ✓ merges divergent feature tips without rebasing either side 926ms
     ✓ continues the feature merge before starting a dev merge 3491ms
     ✓ publishes local code with a CI running head before bookkeeping 4091ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3996ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2298ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1494ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1125ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1965ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1075ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1274ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1852ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1139ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1281ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 823ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 859ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 411ms
     ✓ Path B once dev moved; --head checks a given commit 798ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 662ms
     ✓ --merge-docs merges dev when docs/ is behind 742ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 728ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1099ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 909ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 731ms
     ✓ --merge-docs skips an empty bkit:generate script 679ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 553ms
     ✓ --merge-docs never merges on dev itself 537ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 685ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 735ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 681ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 715ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 403ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 911ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 788ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1155ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 759ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 980ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1167ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 900ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 960ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 681ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 314ms
     ✓ refuses --merge-docs with --head, and an unknown --head 325ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 821ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 752ms
     ✓ sync writes --sentinel under a linked folder inside the repository 673ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 698ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 693ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 733ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 482ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 352ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1923ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 573ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 681ms
     ✓ a failed install stops ship (16) 587ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 578ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 579ms
     ✓ exits 10 when the fetch fails 435ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 321ms
     ✓ preserves unlanded file type changes in the shared landed comparison 366ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 742ms
     ✓ names only the file whose branch version never reached dev 742ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 693ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 849ms
     ✓ a path under a directory named : that dev never touched is not reported landed 322ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 332ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1356ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1378ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1327ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1359ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3091ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3241ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 512ms
     ✓ local: names unpushed dev as the cause when the branch carries it 611ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 603ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1047ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1001ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 816ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3563ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1030ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 961ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 879ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 692ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2070ms
     ✓ land removes the worktree when only the copied .env is untracked 1486ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1200ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1339ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2239ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1934ms
     ✓ landPr refuses a main-based PR without retrying 701ms
     ✓ landPr refuses when the PR base is unknown 595ms
     ✓ PR not open (closed): stops (17) at once, no retry 854ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 835ms
     ✓ --attempt names the merge round in a fix commit 743ms
     ✓ commits a rewritten and a deleted tracked file 1026ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 910ms
     ✓ reports undeclared and runs nothing with no scripts 641ms
     ✓ reports undeclared and runs nothing with an empty script 597ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 816ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 742ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 485ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 714ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 739ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 729ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 736ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1602ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 330ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 407ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 186111ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 546ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 368ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 354ms
       ✓ workflows start writes a session row with platform unknown when no host is found 360ms
       ✓ a run resumed in another host gets a second session row naming that host 585ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 311ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 607ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 579ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 515ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 456ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 310ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 434ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 308ms
     ✓ records ending held and publish false on the workflow-done row 313ms
     ✓ defaults the close row to ending done 328ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 354ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 370ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 320ms
     ✓ appends the completeness row before the workflow-done row 323ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 317ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 367ms
     ✓ writes one completeness row per close 537ms
     ✓ ship: run.pr, size of the squash commit, and coverage 336ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 482ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 382ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 354ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 377ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 455ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 534ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 404ms
     ✓ --record-step writes the close step's row before workflow-done 351ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 385ms
     ✓ --number without --outbox is a usage error 323ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 390ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 403ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 417ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 396ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 303ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 936ms
     ✓ --flush with nothing to record commits and pushes nothing 515ms
     ✓ --flush carries the named worktree's logs into the dev commit 924ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1144ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1314ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1264ms
     ✓ closePr titles the PR by the record it carries 1402ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12660ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1880ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2122ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1155ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1227ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1128ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1106ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1095ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1978ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12410ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2434ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1903ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2426ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1681ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1611ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1816ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1851ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1869ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1522ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1980ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1767ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2673ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2530ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2407ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1493ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1472ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2225ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1444ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1478ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 409ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 349ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 441ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 396ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 336ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1147ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1321ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1118ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1299ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1082ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1283ms
     ✓ --push on dev never carries a row whose references name another feature 1087ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 999ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1883ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1008ms
     ✓ --push commits in the named worktree, not the checkout it runs from 502ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1408ms
     ✓ preserves unlanded file deletions and ledger additions on close 2633ms
     ✓ preserves dirty work and uncertain branch evidence during close 2411ms
     ✓ preserves a local feature ref changed after its cleanup proof 2442ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1274ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1157ms
     ✓ a close that landed releases the lock 1319ms
     ✓ removes the worktree before it releases the lock 1207ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1621ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12524ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3022ms
       ✓ closePr refuses when the PR base is unknown 1415ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1029ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 362ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 448ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 727ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 309ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 352ms
     ✓ a second run's record does not let this FID's close commit 440ms
     ✓ record is present after workflows close and before the push 932ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1678ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1766ms
       ✓ a run closed by workflow-failed keeps no parked copy 2248ms
       ✓ a run closed by workflow-done keeps no parked copy 2004ms
       ✓ a FAILED run gets no row 1796ms
       ✓ a DONE run gets no row 1833ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1785ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 374ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 357ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 671ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 582ms
     ✓ puts each --line after the summary, in flag order 582ms
     ✓ --summary prints the file and keeps a copy in --outbox 534ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 607ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 405ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 193924ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1043ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 48887ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 645ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 523ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 521ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 693ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 897ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1273ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 594ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 449ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 449ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 453ms
     ✓ design installs dependencies like build and debug 473ms
     ✓ plan installs dependencies like build and debug 452ms
     ✓ design stops on a failed install (5) 444ms
     ✓ plan stops on a failed install (5) 425ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 410ms
     ✓ tracks origin/feat/{fid} when only the remote has it 527ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 437ms
     ✓ reports a package manager that could not run (127) apart from a failed install 519ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1051ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2166ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1899ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1524ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1375ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2705ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3928ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2531ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1290ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1382ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1232ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1223ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1750ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1725ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1700ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1832ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1692ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1745ms
     ✓ build: a leftover in a path with a space is set aside 1934ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1689ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1406ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1811ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1531ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1477ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1512ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1561ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1186ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1296ms
     ✓ build: restoring a file over a fully saved directory succeeds 1180ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1085ms
     ✓ build: saves an ignored submodule commit alone 1904ms
     ✓ build: saves an ignored submodule commit beside a source edit 1855ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2259ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1648ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1849ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1016ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 959ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1139ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1017ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1326ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1313ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1254ms
     ✓ build: honors a stable excludes file with different case in the config 1225ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 895ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1266ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1288ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1195ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1080ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1103ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1862ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1107ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1109ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 980ms
     ✓ build: a submodule with a changed commit survives resume 1984ms
     ✓ build: a submodule with an inner edit survives resume 1691ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1262ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1217ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1122ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1256ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1363ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1021ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 985ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1357ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1518ms
     ✓ commits leftovers when a copy entry points outside the checkout 1233ms
     ✓ never commits the entries setup copies in from the main checkout 1177ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1177ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 647ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 627ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 695ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 756ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 840ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1114ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1174ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1429ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2150ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 837ms
     ✓ leaves a clean worktree's history alone 2030ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1827ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2392ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2306ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2172ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2609ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2319ms
     ✓ does not mark a resumed worktree it did not create 976ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 861ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 638ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 476ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 378ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 349ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 526ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1087ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1628ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 814ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 73720ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1113ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 310ms
     ✓ the adopted linked worktree holds the log directory 316ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 329ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1555ms
     ✓ says so when the adopted worktree has no hooks directory 685ms
     ✓ does not report a ~ hooks directory that exists 583ms
     ✓ names no package install for a missing hooks directory outside the checkout 597ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 572ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 791ms
     ✓ may debug in place on dev 341ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 797ms
     ✓ debug in place on dev from a linked worktree records its own checkout 775ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 716ms
     ✓ a new run of the same FID rewrites startSha 1133ms
     ✓ a resume of the same FID reuses the record 1231ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1404ms
       ✓ drops a commit id that is not on the branch 1475ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1562ms
       ✓ writes an empty commit list when the run has no run-commits row 1517ms
       ✓ ignores a row from before the open run started 1583ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1831ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1938ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1800ms
       ✓ ignores the row on origin/dev when the run there is closed 1695ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1492ms
         ✓ wins over the row on origin/dev, which is then not needed 1737ms
         ✓ wins over the row in the checkout's own log while the run is open 1596ms
         ✓ still drops a commit id that is not on the branch 1504ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1557ms
         ✓ is ignored when it was parked for another workflow 1613ms
         ✓ is removed once the record is rebuilt 1548ms
         ✓ is removed when the live record already stands for the open run 1355ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 720ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 739ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 854ms
     ✓ a stale record without a lock is replaced 1006ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 737ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2591ms
     ✓ names inherited commits and ship recovery in the refusal 599ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 739ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 744ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 361ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 317ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 336ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 310ms
   ✓ bkit worktrees remove (30)
     ✓ preserves a marked worktree with uncommitted changes and its marker 307ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 716ms
       ✓ preserves staged-only mode during landed cleanup 651ms
       ✓ preserves staged-only type during landed cleanup 682ms
       ✓ preserves staged-only deletion during landed cleanup 718ms
       ✓ removes landed staged content when both index and working contents are on dev 775ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 806ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1307ms
         ✓ still refuses appended friction rows as uncommitted 835ms
         ✓ still refuses friction rows alone as uncommitted 668ms
         ✓ still refuses another dirty path as uncommitted 749ms
         ✓ still refuses an edited committed row as uncommitted 748ms
         ✓ still refuses a removed committed row as uncommitted 819ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 723ms
       ✓ deletes the proved local and remote branch at their landed tips 808ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1170ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1342ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1270ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 889ms
       ✓ still refuses as not-landed when a branch file differs from local dev 791ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 325ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 319ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 587ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 64044ms
   ✓ closed workflow runs do not supply a slop base to the full gate 569ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 592ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2826ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1608ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1051ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 416ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 375ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 387ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 314ms
     ✓ a log under the outbox is named main-checkout relative in the record 305ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 811ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 307ms
     ✓ numbers runs within the workflow's active run and per step 881ms
     ✓ tests run --file records the tested snapshot on its test-run row 387ms
     ✓ a FAIL test-run row records each failing case as file and name 413ms
     ✓ a PASS test-run row records no failed tests 938ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 379ms
     ✓ preserves the formal result when local evidence capture is unavailable 978ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 485ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1127ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 464ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 330ms
     ✓ the nothing-to-run row records the tested snapshot 325ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 905ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 826ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1053ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 793ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 520ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 586ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 578ms
     ✓ a deleted file that no file mentions passes and the log says so 397ms
     ✓ a failed importer search runs the whole check 554ms
     ✓ --changed-since=feature-base starts at the feature's start commit 613ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 495ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 796ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 400ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 415ms
     ✓ a failing required push gate leaves the failed marker 318ms
     ✓ uncommitted code blocks the receipt until it is committed 612ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 388ms
     ✓ only the required push gate records a receipt 498ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 535ms
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 365ms
     ✓ a planned test that passes is a vacuous gap, exit 1 301ms
     ✓ a file that fails to load is a red of kind red-not-loaded 403ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 382ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 497ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 702ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 411ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 592ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 448ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 904ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 360ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 390ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 552ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 354ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 487ms
       ✓ a resumed tests red skips a taken-over entry 422ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 492ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 773ms
     ✓ green: a passed-accepted test is already landed, not a gap 370ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 366ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 351ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 438ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 532ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 531ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 506ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 609ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 391ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 596ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 404ms
     ✓ green: lists each gap kind, with the runner output 396ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 738ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 385ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 372ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 316ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 357ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 928ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 315ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 53030ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1197ms
   ✓ preserves the requested event for selected-workflow verification 568ms
   ✓ requires selected other-workflow success at the exact pushed head 1818ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 840ms
     ✓ a CI selection keeps the failed job names, capstone left out 428ms
     ✓ filters branch and PR discovery by configured workflow and exact head 486ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1162ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1117ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1115ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1033ms
     ✓ checks the named repository base and fails closed on missing evidence 483ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 343ms
     ✓ rejects MCP capstone jobs belonging to another run 423ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 432ms
     ✓ --fetch refreshes origin/<branch> before gating 454ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 426ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1099ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 420ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 613ms
     ✓ a failed re-trigger push names the cause in the log 371ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 788ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1425ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 575ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 431ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 637ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 584ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 658ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 644ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 353ms
     ✓ CLI: verdict JSON, body scan, exit codes 487ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 984ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 794ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 765ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 769ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 492ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 473ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 316ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1233ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 326ms
       ✓ without --repo no call gains a --repo flag 323ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1403ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 388ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 314ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 473ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 318ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1618ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 372ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 324ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 310ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 389ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 400ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 390ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 385ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 417ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 416ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (299 tests) 83100ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2141ms
     ✓ requires nonempty unfenced reviewer sections 376ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 407ms
     ✓ requires local evidence for the Build producer named by its clamp log 593ms
     ✓ finishes a CI round only with its own failed job count 383ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 312ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 377ms
     ✓ reports a failed commit with exit 8 without writing the row 474ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 396ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 377ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 516ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 507ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 302ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 362ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 330ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 356ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 489ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 358ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 444ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 652ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 468ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 440ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 327ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 656ms
     ✓ writeStepRow refuses when a recorded path changed 751ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 330ms
     ✓ writeStepRow appends its commit sha to the record 615ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 666ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 308ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 568ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 467ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 644ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 381ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 788ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 692ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 565ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 363ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 802ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 343ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 325ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 385ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 363ms
     ✓ the tests step's finish passes its own group's and taken-over tests 571ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 337ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 321ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 302ms
     ✓ refuses a later code step that changes a BLOCKED change again 388ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 401ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 622ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 352ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 351ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 377ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 366ms
     ✓ the same contradicted finish run again adds no second task or row 418ms
     ✓ exit 11 adds a takeover while the owning task is open 353ms
     ✓ a mixed refusal names both tests and words the problem for each kind 415ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 396ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 423ms
     ✓ preserves the baseline blob in a legacy additive change record 338ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 553ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 432ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 540ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 505ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 314ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 311ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 440ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 474ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 589ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 451ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 673ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 344ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 334ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 604ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 980ms
     ✓ the gaps-remediate and holistic steps build the output too 1317ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 312ms
     ✓ an empty bkit:generate script counts as undeclared 352ms
     ✓ a step that is not a code step never runs bkit:generate 332ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 876ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 837ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 863ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 710ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 893ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 971ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 711ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1119ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 890ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 863ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1215ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 2033ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 833ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 878ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 667ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 851ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 761ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 775ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 732ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 948ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 561ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1110ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 393ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 414ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 387ms
   ✓ steps finish build-challenge shared findings (3)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 361ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 37937ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2426ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1834ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1499ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1482ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1504ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1567ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1470ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 978ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 999ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 1035ms
     ✓ the code step's refusal identifies the recorded red to restore 960ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1807ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 4808ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 6671ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2592ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 6303ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 35901ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1088ms
     ✓ runs code.ts through its declared gate in the built checkout 1189ms
     ✓ runs code.ts through its declared gate in the built checkout 1224ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1197ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1462ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1163ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1205ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1259ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 714ms
     ✓ runs the full gate for replayed debug code 854ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1402ms
     ✓ installs local dependencies against the built target tree 1539ms
     ✓ runs the configured frozen install even without root dependencies 1009ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 974ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 1070ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1055ms
     ✓ never pushes local dev commits missing from origin/dev 1108ms
     ✓ dev moved: rebuilds on the new dev and pushes again 2061ms
     ✓ dev moved before every push: exhausted, nothing landed 2839ms
     ✓ any other refusal is returned, not retried 1009ms
     ✓ pushToDev replays a commit range onto origin/dev 1073ms
     ✓ a replay retries on the new dev when dev moved 1830ms
     ✓ pushToDev log line names what it lands 1008ms
     ✓ runs no git hooks in the throwaway checkout, and says so 943ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1050ms
     ✓ a push that fails without a server answer is returned once, never retried 824ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1296ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 857ms
     ✓ lands from a clone whose fetch refspec omits dev 981ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 41939ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 529ms
     ✓ names each net-new and worsened finding in the log and the JSON 309ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 322ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 303ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 340ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 307ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 588ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5367ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4416ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1097ms
     ✓ a genuinely new finding fails the gate 870ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 796ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 758ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 765ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1270ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 433ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 319ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 549ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 460ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 333ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 332ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 536ms
     ✓ a top-level glob in the setting does not reach into folders 321ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 311ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 314ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 327ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 337ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 307ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 332ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 378ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 393ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 367ms
     ✓ --target=main refuses a change to an audit template's project section only 480ms
     ✓ --target=main accepts a plans-only range 336ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 442ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 381ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 319ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 394ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 459ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 303ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 380ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 323ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 403ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 413ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 360ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 326ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 631ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 624ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 33749ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 325ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 305ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 315ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 660ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 357ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 341ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 328ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 353ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 426ms
     ✓ commits a deleted literal file and a filename beginning with two dots 449ms
     ✓ commits a new dangling symlink as one file 308ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 339ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 411ms
     ✓ --path records its commit on the run's record, like every other commit mode 547ms
     ✓ a recorded ledger commits only the rows the run appended 573ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 771ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 512ms
     ✓ commitBookkeeping refuses when a recorded path changed 309ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 415ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 426ms
     ✓ under --mode=commit counts the squashed paths as something to commit 502ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 309ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 323ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 341ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3353ms
   ✓ bkit ledgers triage (15)
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 348ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 488ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 322ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 377ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 376ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 816ms
     ✓ real ledger append refuses supplied attribution without changing bytes 463ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 841ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 22320ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 337ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 368ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 439ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 479ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 338ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 877ms
     ✓ counts files committed since --base 492ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 635ms
     ✓ runs nothing and exits 0 when no file changed 414ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 445ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 611ms
     ✓ runs the --fallback gate even when no file changed, as it did before 685ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 516ms
     ✓ exits 4 when the gate could not run 864ms
     ✓ changed-since exits 81 with the holder read from the status file 700ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 672ms
     ✓ exits 1 when the gate exits 75 and writes no status file 686ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1416ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2258ms
     ✓ lists a file the subagent committed after the last step-done commit 641ms
     ✓ lists the same file when it is left uncommitted 579ms
     ✓ leaves out a file only the previous step's own commit touched 633ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 632ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 839ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 659ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1126ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 929ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 28330ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3362ms
     ✓ a foreign commit made mid-run never reaches the remote 3376ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3451ms
     ✓ push from a level local dev is a plain push 1628ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 3948ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2372ms
     ✓ two records on dev: each push selects its own FID's commits 3868ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1477ms
     ✓ close commit tree excludes foreign files 2515ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2331ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (203 tests) 37974ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 372ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 337ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 421ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 420ms
     ✓ recommends Decide when the last round changed no source 374ms
     ✓ recommends Try again when the last round made progress 425ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 349ms
     ✓ Try again is offered for every base verdict 606ms
   ✓ decision provenance on new pauses (6)
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 331ms
   ✓ a pause whose loop took an automatic Stop (4)
     ✓ a resumed pause with nobody to ask stops again on its recorded Stop 407ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 667ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 427ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 4242ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2145ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2371ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1961ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1923ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1171ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2476ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 617ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 358ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (6)
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 416ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 656ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 16686ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 448ms
     ✓ refuses a PR from dev, main, or the base itself 431ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1266ms
     ✓ refuses merged entry when current feature evidence cannot be read 392ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 582ms
   ✓ bkit prs scan-body (10)
     ✓ flags [ci skip] in the landed commit body (exit 1) 333ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 325ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 21776ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 609ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 889ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 441ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 346ms
     ✓ completes missing subagent attribution before a real append 390ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 450ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2398ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 470ms
     ✓ resolves a pending ledger intent after its invocation is stale 747ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 336ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 306ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7900ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1132ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1837ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 366ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1237ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 15541ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 7906ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3792ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2830ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1004ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 7597ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 453ms
   ✓ bkit tasks takeover (28)
     ✓ addTakeoverTasks appends a takeover task in a new last group that plan-check accepts 338ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 313ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 515ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 448ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 347ms
     ✓ addTakeoverTasks output passes checkPlanText under default caps after an open tail group 310ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (5 tests) 9051ms
   ✓ bkit review CLI integration (5)
     ✓ review open prints open findings with status basis and writes artifact 651ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1468ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 998ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1783ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4148ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 13133ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 472ms
     ✓ keeps each context's own section banner and drops every other context's 1144ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 349ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 329ms
     ✓ --base narrows the range to the commits after a group's start sha 320ms
     ✓ diff from a group start covers only the group's commits 601ms
     ✓ an empty range writes a one-line note and zero numbers 310ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 429ms
     ✓ --reset-log empties the step's clamp log before the record lands 664ms
     ✓ whole: nothing omitted and no copy kept 314ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 307ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 325ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 300ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 589ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 591ms
     ✓ context diff without --base leaves out an unpushed local dev commit 652ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 11098ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 937ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 346ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ checks the run proof before skipping an issue-less call 332ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1157ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 358ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 5609ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 311ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1341ms
     ✓ runGit names ENOBUFS when output passes the limit 780ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 774ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 618ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (124 tests) 5577ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1014ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1035ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7096ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 975ms
     ✓ workflow progress command wiring progress specialized completion producers 3476ms
     ✓ workflow progress command wiring progress gate only completions 429ms
     ✓ progress excludes noncompletions 1035ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2333ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 844ms
     ✓ validates adapted legacy and fallback context through the same receipt path 344ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (92 tests) 6747ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 508ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 840ms
     ✓ challenge gate without --base sizes only the branch's own lines 413ms
   ✓ bkit challenge merge — shared findings integration (14)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 363ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (15 tests) 3500ms
   ✓ bkit review unit (15)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 378ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 578ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (87 tests) 5135ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 304ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 466ms
     ✓ is null when first is not an ancestor of last, or either is missing 308ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2572ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 385ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1838ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (93 tests) 2625ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 539ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1889ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1518ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 1090ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (388 tests) 1014ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 914ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 302ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 344ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 775ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 652ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 568ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (20 tests) 801ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (14)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 302ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 423ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 425ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (114 tests) 467ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 582ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 527ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 79ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 73ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 40ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 62ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 73ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (10 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 10ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  53 passed (53)
   Affected  53 of 271 test files (related to 23 files)
      Tests  4426 passed (4426)
   Start at  02:20:57
   Duration  352.31s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797351657014-46767-b6deadb929e1-XS5uK1/reports/vitest-47022.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/ledger-integrity.test.ts .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/question-option-format.test.ts .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/commands/ci/ci.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/issues.test.ts .bkit/core/engine/commands/workflow/ledgers.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/tests-changed.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/ledgers/compact.test.ts .bkit/core/engine/ledgers/journal.integration.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (299 tests) 82483ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 2405ms
     ✓ requires nonempty unfenced reviewer sections 350ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 366ms
     ✓ requires local evidence for the Build producer named by its clamp log 575ms
     ✓ finishes a CI round only with its own failed job count 372ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 531ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 390ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 343ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 313ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 509ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 399ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 597ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 310ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 344ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 465ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 359ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 433ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 869ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 418ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 442ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 569ms
     ✓ writeStepRow refuses when a recorded path changed 662ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 308ms
     ✓ writeStepRow appends its commit sha to the record 680ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 738ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 508ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 421ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 603ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 348ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 746ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 595ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 462ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 923ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 328ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 372ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 377ms
     ✓ the tests step's finish passes its own group's and taken-over tests 500ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 303ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 312ms
     ✓ refuses a later code step that changes a BLOCKED change again 337ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 348ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 804ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 326ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 317ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 331ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 360ms
     ✓ the same contradicted finish run again adds no second task or row 419ms
     ✓ exit 11 adds a takeover while the owning task is open 342ms
     ✓ a mixed refusal names both tests and words the problem for each kind 389ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 364ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 305ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 559ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 459ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 853ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 536ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 339ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 355ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 429ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 518ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 700ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 392ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 588ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 377ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 427ms
     ✓ commits a package.json change outside bkit.workflows 379ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 629ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 850ms
     ✓ the gaps-remediate and holistic steps build the output too 1482ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 367ms
     ✓ an empty bkit:generate script counts as undeclared 384ms
     ✓ a step that is not a code step never runs bkit:generate 402ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1169ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 910ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 920ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 497ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 907ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 783ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 935ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1027ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 786ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 811ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1125ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1958ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 757ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 747ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 614ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 767ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 636ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 661ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 957ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 824ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 525ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 850ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 353ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 334ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 337ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 66748ms
   ✓ closed workflow runs do not supply a slop base to the full gate 572ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 585ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3045ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1467ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 913ms
   ✓ bkit tests run (14)
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 323ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 387ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 348ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 309ms
     ✓ a log under the outbox is named main-checkout relative in the record 312ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 840ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 332ms
     ✓ numbers runs within the workflow's active run and per step 1075ms
     ✓ tests run --file records the tested snapshot on its test-run row 361ms
     ✓ a FAIL test-run row records each failing case as file and name 361ms
     ✓ a PASS test-run row records no failed tests 835ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 367ms
     ✓ preserves the formal result when local evidence capture is unavailable 1104ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 498ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1417ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 483ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 329ms
     ✓ the nothing-to-run row records the tested snapshot 320ms
     ✓ an empty selection whose raw log cannot be written records no PASS 326ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1032ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 737ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1109ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 887ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 505ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 468ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 479ms
     ✓ a deleted file that no file mentions passes and the log says so 356ms
     ✓ a failed importer search runs the whole check 524ms
     ✓ --changed-since=feature-base starts at the feature's start commit 566ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 436ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 728ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 552ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 400ms
     ✓ uncommitted code blocks the receipt until it is committed 535ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 378ms
     ✓ only the required push gate records a receipt 466ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 485ms
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 396ms
     ✓ a planned test that passes is a vacuous gap, exit 1 542ms
     ✓ a file that fails to load is a red of kind red-not-loaded 351ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 405ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 545ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 798ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 381ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 623ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 478ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1152ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 375ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 374ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 560ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 373ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 524ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 464ms
       ✓ a resumed tests red skips a taken-over entry 432ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 481ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 693ms
     ✓ green: a passed-accepted test is already landed, not a gap 609ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 417ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 411ms
     ✓ green: --group audits only that group's tasks 329ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 460ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 553ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 558ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 590ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 444ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 350ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 849ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 417ms
     ✓ green: lists each gap kind, with the runner output 428ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 770ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 357ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 428ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 404ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 308ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 377ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 380ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 601ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 989ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 390ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 170981ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 337ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 319ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 365ms
     ✓ .husky/pre-push: empty stdin → gates still run 367ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 327ms
     ✓ .husky/pre-push: first and last lines name the log 342ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 384ms
     ✓ tag delete alongside that tag → still skipped 427ms
     ✓ tag on a commit no origin branch holds → gates run 633ms
     ✓ tag pushed with a branch → gates run 657ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 347ms
     ✓ release branch and a tag, both already tested → still skipped 369ms
     ✓ branch with files no origin dev / main tip has → gates run 616ms
     ✓ dev push with the files origin/dev already has → gates run 592ms
     ✓ main push with the files origin/main already has → gates run 625ms
     ✓ no origin dev / main ref fetched → a branch push gates 730ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 628ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 580ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 895ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 671ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 851ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 714ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1511ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1103ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 709ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 696ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 733ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 705ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 719ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 990ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1244ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1163ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 784ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 773ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 425ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 460ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 453ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 494ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 405ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 469ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 356ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 369ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 353ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 394ms
     ✓ .husky/pre-push: a gate fails → no disk prune 389ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 418ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 358ms
     ✓ a stale register stops the push before any gate runs 337ms
     ✓ bkit check fails → the push stops before any gate runs 329ms
     ✓ the dependency audit runs before any gate, when its script is present 537ms
     ✓ no dependency-audit script → skipped, the gates still run 390ms
     ✓ no register script → skipped, the gates still run 362ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 543ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 484ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 557ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 475ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 641ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 549ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 610ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 684ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 477ms
     ✓ branch with no open PR → no check, push goes on 441ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 455ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 535ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 643ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 452ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 1094ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2737ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 3150ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1725ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3480ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1528ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1703ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 2145ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1754ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2078ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2209ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2343ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2066ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2005ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2139ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2038ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1671ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1731ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1802ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1682ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 3130ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2992ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 2176ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3376ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 2003ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1756ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1798ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 2091ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2174ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 2571ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2462ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1796ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2043ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2078ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2179ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1743ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1899ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 2091ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1979ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1732ms
     ✓ .husky/pre-push: a code push still runs them 2084ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 2134ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1740ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 1006ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 323ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 324ms
     ✓ untrusted .envrc still prints the direnv allow line 324ms
     ✓ no .envrc → no direnv call 523ms
     ✓ direnv not on PATH → gates run, no warning 1315ms
     ✓ CI set → no direnv call 552ms
     ✓ delete-only push through direnv exec → exit 0, no gate 441ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 839ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 927ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1373ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 2068ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 2047ms
     ✓ open PR that merges cleanly → gates run, no message 2016ms
     ✓ no open PR → no fetch, gates run 1676ms
     ✓ gh not on PATH → warns, gates run 1577ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1448ms
     ✓ base fetch fails → warns, gates run 1776ms
     ✓ dev push → no PR lookup 1340ms
     ✓ min push of a conflicting PR → blocked 2046ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1711ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2682ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 2119ms
     ✓ fork PR with the same head branch name → ignored, gates run 1727ms
     ✓ shallow clone → no base fetch, warns, gates run 2056ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1620ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1616ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2002ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 44756ms
   ✓ gateguard behaviour parity — advisory content (210)
     ✓ cursor (42)
       ✓ a mypy.ini gate config gets the weaken-the-gate advisory 368ms
     ✓ codex (42)
       ✓ a lint-staged.config.js gate config gets the weaken-the-gate advisory 328ms
   ✓ gateguard behaviour parity — modes (15)
     ✓ antigravity: deny mode allows the retry (dedup lets the second call through) 443ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 713ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 2460ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 464ms
     ✓ bounds rendered cold-start time and complete response size 1681ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1087ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 1359ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 1776ms
   ✓ edit tiers › a ledger hand edit is a hard deny 1073ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1316ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1566ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1370ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 810ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 784ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1334ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1065ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 930ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 765ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 45120ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 334ms
     ✓ names each net-new and worsened finding in the log and the JSON 346ms
     ✓ fails on a net score rise with no net count change 339ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 348ms
     ✓ treats a net score at or below 0.001 as float noise 327ms
     ✓ passes when the change only resolves findings 350ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 350ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 399ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 363ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 372ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 596ms
     ✓ exits 4 on a dropped net field instead of silently passing 430ms
     ✓ exits 4 on no summary instead of silently passing 359ms
     ✓ exits 4 on output that is not JSON instead of silently passing 341ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 633ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5783ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4353ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1080ms
     ✓ a genuinely new finding fails the gate 778ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 778ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 813ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 1106ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1077ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 307ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 480ms
     ✓ exits 1 naming the code file, whatever the commit message says 355ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 313ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 520ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 533ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 364ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 531ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 512ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 393ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 342ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 354ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 327ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 350ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 412ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 366ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 342ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 327ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 413ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 438ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 438ms
     ✓ --target=main refuses a change to an audit template's project section only 516ms
     ✓ --target=main accepts a plans-only range 563ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 516ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 424ms
     ✓ without --target, an audit-only range is still a min push 326ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 375ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 353ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 428ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 393ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 354ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 352ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 395ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 438ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 398ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 444ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 371ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 341ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 583ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 636ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (203 tests) 35394ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 522ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 307ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 409ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 379ms
     ✓ recommends Decide when the last round changed no source 572ms
     ✓ recommends Try again when the last round made progress 436ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 361ms
     ✓ Try again is offered for every base verdict 646ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 342ms
   ✓ decision provenance on new pauses (6)
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 342ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 713ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 380ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3726ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2031ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2167ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1442ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1717ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 934ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1628ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 585ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (6)
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 360ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 552ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 33968ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 407ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8265ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 330ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8244ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 365ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 387ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 301ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 336ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 2165ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 585ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 550ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 320ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 383ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 305ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 875ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 652ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 933ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 322ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 575ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 30363ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 607ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 317ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 383ms
     ✓ commits a deleted literal file and a filename beginning with two dots 494ms
     ✓ commits a new dangling symlink as one file 307ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 346ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 321ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 409ms
     ✓ --path records its commit on the run's record, like every other commit mode 530ms
     ✓ a recorded ledger commits only the rows the run appended 599ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 797ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 605ms
     ✓ commitBookkeeping refuses when a recorded path changed 317ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 397ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 500ms
     ✓ under --mode=commit counts the squashed paths as something to commit 481ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 323ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 302ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2926ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 473ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 409ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 320ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 535ms
     ✓ real ledger append refuses supplied attribution without changing bytes 433ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 702ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 270949ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 313ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1164ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 716ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 354ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 526ms
       ✓ a new run in the same chat gets its own session row 304ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 488ms
       ✓ workflows start writes a session row with platform unknown when no host is found 492ms
       ✓ a run resumed in another host gets a second session row naming that host 720ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 322ms
     ✓ --lock-held checks the lock is ours 523ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 311ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 450ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 486ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1531ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 418ms
     ✓ aborts a rebase only when one is in progress 527ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 430ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 513ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 303ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1036ms
     ✓ --max-exceeded says a handover is due without any sentinel 393ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 422ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 311ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 867ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1107ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 459ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 409ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 360ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 394ms
     ✓ skips an error file in the log folder that is a directory 440ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 429ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 413ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 401ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 603ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 546ms
       ✓ counts subagents of an earlier chat the run's session rows name 589ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 574ms
       ✓ records no context block, and still closes, outside a Claude Code session 594ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 563ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 549ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1105ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 574ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 507ms
     ✓ records ending held and publish false on the workflow-done row 552ms
     ✓ defaults the close row to ending done 510ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 512ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 522ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 511ms
     ✓ always writes the telemetry, whatever the runtime 463ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 485ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 646ms
     ✓ an unwritable stats path is logged and never fails the close 508ms
     ✓ appends the completeness row before the workflow-done row 551ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 561ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 564ms
     ✓ writes one completeness row per close 872ms
     ✓ leaves out the previous run's rows that share a second with this run's start 477ms
     ✓ still closes when the completeness check throws 602ms
     ✓ still closes when the completeness row write throws 905ms
     ✓ ship: run.pr, size of the squash commit, and coverage 693ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1009ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 600ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 574ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 616ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 650ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 991ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 706ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 691ms
     ✓ --record-step writes the close step's row before workflow-done 506ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 524ms
     ✓ --number without --outbox is a usage error 519ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 719ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 631ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 948ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 741ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 522ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1599ms
     ✓ --flush with nothing to record commits and pushes nothing 832ms
     ✓ --flush carries the named worktree's logs into the dev commit 1774ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1722ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2037ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2365ms
     ✓ closePr titles the PR by the record it carries 2027ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14190ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3196ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3671ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2393ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2045ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2062ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2270ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2290ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3470ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13419ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2450ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2292ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3424ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2202ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2499ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2434ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2549ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2650ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2159ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2708ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2194ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3621ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3550ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3622ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2771ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2315ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3602ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2304ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2379ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 656ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 496ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 758ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 680ms
       ✓ --ref, no push → route stop, no message 374ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 578ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2024ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2123ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1879ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2183ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1830ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2107ms
     ✓ --push on dev never carries a row whose references name another feature 1804ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1666ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3374ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1879ms
     ✓ --push commits in the named worktree, not the checkout it runs from 850ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2398ms
     ✓ preserves unlanded file deletions and ledger additions on close 4538ms
     ✓ preserves dirty work and uncertain branch evidence during close 4400ms
     ✓ preserves a local feature ref changed after its cleanup proof 4171ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2260ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1571ms
     ✓ a close that landed releases the lock 2111ms
     ✓ removes the worktree before it releases the lock 2075ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2627ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13473ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4206ms
       ✓ closePr refuses when the PR base is unknown 2142ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1919ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 487ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 324ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 599ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 319ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 995ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 382ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 379ms
     ✓ a second run's record does not let this FID's close commit 406ms
     ✓ record is present after workflows close and before the push 819ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1641ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1799ms
       ✓ a run closed by workflow-failed keeps no parked copy 1951ms
       ✓ a run closed by workflow-done keeps no parked copy 1762ms
       ✓ a FAILED run gets no row 1881ms
       ✓ a DONE run gets no row 1731ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1730ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 402ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 327ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 645ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 564ms
     ✓ puts each --line after the summary, in flag order 545ms
     ✓ --summary prints the file and keeps a copy in --outbox 523ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 532ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 378ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (11 tests) 21936ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 448ms
     ✓ stops the step when the command crashed or was misused 499ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 1856ms
     ✓ ship gates on CI and merges the pinned head 3372ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (6)
     ✓ the build, debug and design lines end in summaries listing every choice 3180ms
     ✓ the comment body and the final message carry the same section 3048ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 3818ms
     ✓ CLI decision provenance survives persistence and resume 3559ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1513ms
     ✓ a status file written before the change still produces a summary 380ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 279080ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 358ms
     ✓ rejects missing explicit and ambiguous existing branch selections 327ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 586ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 599ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 727ms
     ✓ a refused --continue carries git's own reason 576ms
     ✓ --file records nothing for a refused rebase 488ms
     ✓ refuses a code conflict and aborts the rebase on the spot 423ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 683ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 426ms
     ✓ produces byte-identical output to merge=union 937ms
     ✓ restores a trailing newline so the next append starts on its own line 538ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 549ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1057ms
     ✓ refuses a union that leaves a line which is not JSON 472ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 686ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 623ms
     ✓ refuses a lockfile whose regenerate command fails 525ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 890ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 861ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 774ms
     ✓ refuses and aborts when both sides changed the hand-written region 734ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 589ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 726ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 831ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 482ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 669ms
     ✓ refuses and aborts when a side deleted the install record 495ms
     ✓ refuses a conflicted doc the repo's script does not list 452ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 450ms
     ✓ removes a stale sentinel when the rebase succeeds 757ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 797ms
     ✓ resolves a conflict in each of two replayed commits across rounds 701ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 650ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 870ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 678ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 740ms
     ✓ refuses another feature's plan log and names the rule in the reason 620ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 508ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 634ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 574ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 447ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 615ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 465ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 626ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 422ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 591ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 824ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 694ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 796ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 359ms
       ✓ skips (12) with no anchor 375ms
       ✓ skips (12) when the base is unreachable in this clone 403ms
       ✓ skips (12) when nothing landed since the base 393ms
       ✓ runs (0) with the landed path count once dev moved 710ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 410ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 699ms
         ✓ compares with origin/dev when local dev is behind it 731ms
         ✓ names the ref it skipped on when local dev and origin/dev match 352ms
         ✓ errors (2) when --against is given as well 341ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 729ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 414ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 562ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 859ms
     ✓ runs exactly one git push 857ms
     ✓ --set-upstream records the upstream 634ms
     ✓ refuses with no branch checked out 425ms
     ✓ --mode=dev refuses a feature checkout 382ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1040ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1523ms
     ✓ --require-ci pushes as-is when dev has not moved 693ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1486ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1825ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 482ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 633ms
     ✓ --mode=abort pushes when the branch has no open PR 555ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 450ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 626ms
     ✓ --open-pr carries the MCP answer and skips gh 604ms
     ✓ --mode=abort on dev pushes plainly without probing 549ms
     ✓ rejects an unknown mode 394ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1746ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 998ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1315ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2339ms
     ✓ skip-ci HEAD on the replay is refused 699ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1781ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2414ms
     ✓ a level local dev is a plain push, recording nothing extra 847ms
     ✓ a record with no commits pushes nothing 626ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 448ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 824ms
     ✓ a rewritten branch is refused, never forced 909ms
     ✓ refuses dev and main with exit 21 and pushes nothing 454ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1003ms
     ✓ refuses a detached HEAD (exit 5) 397ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 911ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 785ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 815ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1232ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 443ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 966ms
     ✓ an up-to-date branch is a no-op 643ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 909ms
     ✓ a fetch that fails exits 10 411ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 518ms
     ✓ scan-diff still reports a new skip when its test … 551ms
     ✓ scan-diff reports a skip moved onto a different t… 686ms
     ✓ scan-diff does not cancel a skip moved between am… 511ms
     ✓ scan-diff does not spend an unchanged duplicate t… 491ms
     ✓ scan-diff recognizes a renamed test file 515ms
     ✓ scan-diff recognizes a suite moved into a differe… 490ms
     ✓ scan-diff does not let unrelated additions hide a… 501ms
     ✓ scan-diff attributes deletion to its old test ins… 516ms
     ✓ scan-diff consumes each moved assertion once and … 509ms
     ✓ scan-diff does not match identical assertions fro… 528ms
     ✓ scan-diff does not match the same leaf test name … 754ms
     ✓ scan-diff does not match a same-named test with d… 580ms
     ✓ scan-diff does not match a same-named test with c… 521ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 511ms
     ✓ --paths with no match exits 1 507ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 416ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 711ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 733ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 562ms
     ✓ --marker reads a diff over 1 MiB 678ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 858ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 620ms
     ✓ scan-diff finds an added skip 644ms
     ✓ scan-diff ignores a skip predating the base 583ms
     ✓ scan-diff reports a disabled test with its line 560ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 622ms
     ✓ scan-diff ignores a removed comment in a test file 585ms
     ✓ scan-diff ignores an assertion moved within the file 534ms
     ✓ scan-diff still reports a removed assertion 833ms
     ✓ scan-diff reports an assertion re-added only outside the test file 567ms
     ✓ scan-diff finds an added pytest mark skip 630ms
     ✓ scan-diff finds an added unittest skip 571ms
     ✓ scan-diff finds an added bare skip call 562ms
     ✓ scan-diff ignores a quoted skip in a documentation file 572ms
     ✓ scan-diff ignores a marker literal in a non-test source file 577ms
     ✓ scan-diff ignores an assertion whose expectation changed 562ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 554ms
     ✓ scan-diff reports a deleted test file 765ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 439ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1126ms
     ✓ a title that already carries the marker is left alone 848ms
     ✓ with no open PR: pushes the marker commit and edits no title 852ms
     ✓ a re-run is deduped: no second marker commit 1033ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1390ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 465ms
     ✓ --title-set skips gh entirely 687ms
     ✓ refuses dev and main (exit 21) 333ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1455ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2548ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1270ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2855ms
     ✓ continues only the explicitly recorded target through the public merge command 2176ms
     ✓ fetches the unseen feature head before classifying the base 1378ms
     ✓ fast forwards the feature before either base path is chosen 3424ms
     ✓ merges divergent feature tips without rebasing either side 1936ms
     ✓ continues the feature merge before starting a dev merge 3445ms
     ✓ publishes local code with a CI running head before bookkeeping 3385ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4562ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3161ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2217ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1561ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2929ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1408ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2041ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2477ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1499ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1730ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1004ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1095ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 561ms
     ✓ Path B once dev moved; --head checks a given commit 868ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 809ms
     ✓ --merge-docs merges dev when docs/ is behind 1277ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1174ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1456ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1404ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1366ms
     ✓ --merge-docs skips an empty bkit:generate script 1020ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 901ms
     ✓ --merge-docs never merges on dev itself 818ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1091ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1374ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1082ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1142ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 656ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1504ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1502ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1689ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1246ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1587ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2042ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1407ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1591ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1262ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 500ms
     ✓ exits 10 when the fetch fails 502ms
     ✓ refuses --merge-docs with --head, and an unknown --head 506ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1286ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1240ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1234ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1037ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1166ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1162ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 634ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 523ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3448ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 976ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1079ms
     ✓ a failed install stops ship (16) 1153ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1041ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1029ms
     ✓ exits 10 when the fetch fails 748ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 580ms
     ✓ preserves unlanded file type changes in the shared landed comparison 545ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1406ms
     ✓ names only the file whose branch version never reached dev 1232ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1113ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1335ms
     ✓ a path under a directory named : that dev never touched is not reported landed 607ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 400ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 548ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2141ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2336ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2209ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2008ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3964ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4651ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 646ms
     ✓ local: names unpushed dev as the cause when the branch carries it 755ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 865ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1574ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1673ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1491ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6652ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1712ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1712ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1607ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 804ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2806ms
     ✓ land removes the worktree when only the copied .env is untracked 2434ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2125ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2313ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3236ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2107ms
     ✓ landPr refuses a main-based PR without retrying 617ms
     ✓ landPr refuses when the PR base is unknown 608ms
     ✓ PR not open (closed): stops (17) at once, no retry 838ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 842ms
     ✓ --attempt names the merge round in a fix commit 810ms
     ✓ commits a rewritten and a deleted tracked file 839ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 662ms
     ✓ reports undeclared and runs nothing with no scripts 512ms
     ✓ reports undeclared and runs nothing with an empty script 495ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 604ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 750ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 513ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 701ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 670ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 660ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 706ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1388ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 317ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 391ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 19013ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 367ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 344ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 356ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 400ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 783ms
     ✓ counts files committed since --base 442ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 556ms
     ✓ runs nothing and exits 0 when no file changed 358ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 392ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 648ms
     ✓ runs the --fallback gate even when no file changed, as it did before 650ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 380ms
     ✓ exits 4 when the gate could not run 580ms
     ✓ changed-since exits 81 with the holder read from the status file 592ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 587ms
     ✓ exits 1 when the gate exits 75 and writes no status file 565ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1248ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1783ms
     ✓ lists a file the subagent committed after the last step-done commit 534ms
     ✓ lists the same file when it is left uncommitted 513ms
     ✓ leaves out a file only the previous step's own commit touched 539ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 572ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 749ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 602ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 754ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 791ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 8652ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 546ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 318ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 807ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 371ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 6483ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 549ms
     ✓ claude: agent-read file gets § All Agent-Read Files 325ms
     ✓ claude: files no agent reads get no authoring advisory 356ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 544ms
     ✓ cursor: agent-read file gets § All Agent-Read Files 325ms
     ✓ cursor: files no agent reads get no authoring advisory 388ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 556ms
     ✓ codex: agent-read file gets § All Agent-Read Files 330ms
     ✓ codex: files no agent reads get no authoring advisory 374ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 591ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 366ms
     ✓ opencode: files no agent reads get no authoring advisory 435ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (87 tests) 4291ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 398ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2019ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 358ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 775ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (92 tests) 5821ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 441ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 759ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 310ms
     ✓ challenge gate without --base sizes only the branch's own lines 419ms
   ✓ bkit challenge merge — shared findings integration (14)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 303ms
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (20 tests) 645ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 394ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 327ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (114 tests) 112ms
(node:46234) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 373ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (15 tests) 3027ms
   ✓ bkit review unit (15)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 364ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 511ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 478ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 195ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 250ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (79 tests) 127ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 378ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 315ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 27ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 66ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 18900ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 546ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 641ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 402ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 323ms
     ✓ completes missing subagent attribution before a real append 338ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 418ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2381ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 451ms
     ✓ resolves a pending ledger intent after its invocation is stale 447ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6757ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1154ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1472ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 306ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1121ms

 Test Files  31 passed (31)
      Tests  3608 passed (3608)
   Start at  02:26:51
   Duration  290.88s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797351657014-46767-b6deadb929e1-XS5uK1/reports/vitest-57538.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.test.ts .bkit/core/engine/commands/workflow/challenge.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review-findings.ts .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/summary-findings.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/challenge.js dist/commands/workflow/decisions.js dist/commands/workflow/review-findings.js dist/commands/workflow/review.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/commands/workflow/summary-findings.js dist/commands/workflow/summary.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
