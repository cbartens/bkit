Enforced: true
Red: 0
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1216-holistic-fix-edits-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "scan-diff --since-step with --paths on the plan file finds a plan-only change" | passed-accepted | passes; accepted by the tests step: scanDiffVerb in .bkit/core/engine/commands/workflow/branches.ts:1766-1876 already combines --since-step with --paths (filtering the range diff without NOT_CODE exclusions when --code is not set) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

Found 0 warnings and 0 errors.
Finished in 466ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits

 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 402654ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 508ms
     ✓ rejects missing explicit and ambiguous existing branch selections 396ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 724ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 801ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 521ms
     ✓ a refused --continue carries git's own reason 615ms
     ✓ --file records nothing for a refused rebase 436ms
     ✓ refuses a code conflict and aborts the rebase on the spot 521ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 714ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 489ms
     ✓ produces byte-identical output to merge=union 1073ms
     ✓ restores a trailing newline so the next append starts on its own line 611ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 647ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 840ms
     ✓ refuses a union that leaves a line which is not JSON 498ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 856ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 761ms
     ✓ refuses a lockfile whose regenerate command fails 639ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 919ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1122ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 992ms
     ✓ refuses and aborts when both sides changed the hand-written region 636ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 710ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 836ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 933ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 583ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 736ms
     ✓ refuses and aborts when a side deleted the install record 783ms
     ✓ refuses a conflicted doc the repo's script does not list 797ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 977ms
     ✓ removes a stale sentinel when the rebase succeeds 1342ms
     ✓ exits 4 when no rebase is in progress 306ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1863ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1742ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 2455ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 2679ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 2550ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1632ms
     ✓ refuses another feature's plan log and names the rule in the reason 899ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 796ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1226ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 949ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 746ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 862ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 585ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 794ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 572ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 954ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 921ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 828ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 994ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 442ms
       ✓ skips (12) with no anchor 479ms
       ✓ skips (12) when the base is unreachable in this clone 956ms
       ✓ skips (12) when nothing landed since the base 622ms
       ✓ runs (0) with the landed path count once dev moved 1019ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 569ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1067ms
         ✓ compares with origin/dev when local dev is behind it 986ms
         ✓ names the ref it skipped on when local dev and origin/dev match 532ms
         ✓ errors (2) when --against is given as well 395ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 849ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 506ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 695ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1113ms
     ✓ runs exactly one git push 922ms
     ✓ --set-upstream records the upstream 775ms
     ✓ refuses with no branch checked out 592ms
     ✓ --mode=dev refuses a feature checkout 701ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1321ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2089ms
     ✓ --require-ci pushes as-is when dev has not moved 909ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1380ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2162ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 602ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1153ms
     ✓ --mode=abort pushes when the branch has no open PR 1380ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1392ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 958ms
     ✓ --open-pr carries the MCP answer and skips gh 1540ms
     ✓ --mode=abort on dev pushes plainly without probing 1297ms
     ✓ rejects an unknown mode 968ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 4374ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 2363ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2811ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4589ms
     ✓ skip-ci HEAD on the replay is refused 1723ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 4429ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3782ms
     ✓ a level local dev is a plain push, recording nothing extra 2156ms
     ✓ a record with no commits pushes nothing 1171ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 575ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 939ms
     ✓ a rewritten branch is refused, never forced 769ms
     ✓ refuses dev and main with exit 21 and pushes nothing 493ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1181ms
     ✓ refuses a detached HEAD (exit 5) 709ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1056ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 952ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1054ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1347ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 541ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1741ms
     ✓ an up-to-date branch is a no-op 3375ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2154ms
     ✓ a fetch that fails exits 10 868ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1725ms
     ✓ scan-diff still reports a new skip when its test … 1671ms
     ✓ scan-diff reports a skip moved onto a different t… 1670ms
     ✓ scan-diff does not cancel a skip moved between am… 1692ms
     ✓ scan-diff does not spend an unchanged duplicate t… 1019ms
     ✓ scan-diff recognizes a renamed test file 1437ms
     ✓ scan-diff recognizes a suite moved into a differe… 1160ms
     ✓ scan-diff does not let unrelated additions hide a… 974ms
     ✓ scan-diff attributes deletion to its old test ins… 766ms
     ✓ scan-diff consumes each moved assertion once and … 762ms
     ✓ scan-diff does not match identical assertions fro… 962ms
     ✓ scan-diff does not match the same leaf test name … 773ms
     ✓ scan-diff does not match a same-named test with d… 741ms
     ✓ scan-diff does not match a same-named test with c… 899ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 867ms
     ✓ --paths with no match exits 1 674ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 503ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1084ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1034ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 767ms
     ✓ --marker reads a diff over 1 MiB 839ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1365ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1051ms
     ✓ scan-diff finds an added skip 1000ms
     ✓ scan-diff ignores a skip predating the base 854ms
     ✓ scan-diff reports a disabled test with its line 1332ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1564ms
     ✓ scan-diff ignores a removed comment in a test file 1652ms
     ✓ scan-diff ignores an assertion moved within the file 932ms
     ✓ scan-diff still reports a removed assertion 859ms
     ✓ scan-diff reports an assertion re-added only outside the test file 849ms
     ✓ scan-diff finds an added pytest mark skip 752ms
     ✓ scan-diff finds an added unittest skip 586ms
     ✓ scan-diff finds an added bare skip call 570ms
     ✓ scan-diff ignores a quoted skip in a documentation file 609ms
     ✓ scan-diff ignores a marker literal in a non-test source file 648ms
     ✓ scan-diff ignores an assertion whose expectation changed 612ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 629ms
     ✓ scan-diff reports a deleted test file 627ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 485ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1252ms
     ✓ a title that already carries the marker is left alone 937ms
     ✓ with no open PR: pushes the marker commit and edits no title 1001ms
     ✓ a re-run is deduped: no second marker commit 1284ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1347ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 545ms
     ✓ --title-set skips gh entirely 837ms
     ✓ refuses dev and main (exit 21) 591ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1895ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3638ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1752ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3342ms
     ✓ continues only the explicitly recorded target through the public merge command 2255ms
     ✓ fetches the unseen feature head before classifying the base 1717ms
     ✓ fast forwards the feature before either base path is chosen 4257ms
     ✓ merges divergent feature tips without rebasing either side 2152ms
     ✓ continues the feature merge before starting a dev merge 4542ms
     ✓ publishes local code with a CI running head before bookkeeping 5073ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6927ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3766ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2441ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1785ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3977ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1900ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1891ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3443ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2057ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2449ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1908ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1518ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 859ms
     ✓ Path B once dev moved; --head checks a given commit 1296ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1260ms
     ✓ --merge-docs merges dev when docs/ is behind 2379ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1550ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2345ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2848ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2167ms
     ✓ --merge-docs skips an empty bkit:generate script 2795ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1788ms
     ✓ --merge-docs never merges on dev itself 1158ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1637ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1558ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1496ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1626ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 995ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1930ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1710ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2324ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1373ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1557ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2124ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1935ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1863ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1256ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 533ms
     ✓ exits 10 when the fetch fails 586ms
     ✓ refuses --merge-docs with --head, and an unknown --head 581ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1584ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1774ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1567ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1614ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1764ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2398ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 920ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 813ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 7123ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1786ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2316ms
     ✓ a failed install stops ship (16) 2353ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1778ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1783ms
     ✓ exits 10 when the fetch fails 1852ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 773ms
     ✓ preserves unlanded file type changes in the shared landed comparison 947ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 2214ms
     ✓ names only the file whose branch version never reached dev 2853ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 2900ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 2538ms
     ✓ a path under a directory named : that dev never touched is not reported landed 777ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 481ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 622ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2727ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2734ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 4449ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3397ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3747ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4429ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 780ms
     ✓ local: names unpushed dev as the cause when the branch carries it 822ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1092ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1986ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1613ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1249ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5835ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1212ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1005ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 940ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 518ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1446ms
     ✓ land removes the worktree when only the copied .env is untracked 1492ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1052ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1089ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4143ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3740ms
     ✓ landPr refuses a main-based PR without retrying 911ms
     ✓ landPr refuses when the PR base is unknown 827ms
     ✓ PR not open (closed): stops (17) at once, no retry 1813ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1883ms
     ✓ --attempt names the merge round in a fix commit 1326ms
     ✓ commits a rewritten and a deleted tracked file 1661ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1103ms
     ✓ reports undeclared and runs nothing with no scripts 1025ms
     ✓ reports undeclared and runs nothing with an empty script 1021ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1043ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1609ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1196ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1152ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 1072ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 1353ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 1723ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 2739ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 748ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 763ms

 Test Files  1 passed (1)
      Tests  331 passed (331)
   Start at  18:48:17
   Duration  403.31s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-j7NfzC/junit.xml
```
