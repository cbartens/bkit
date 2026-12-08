Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1104-ship-conflict-failure-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2" | red | failure: ENOTDIR: not a directory, lstat '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-branches-sync-sentinel-enotdir-eloop-clone-WdzoH4/src.txt/.rebase-failed' |
| 9 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root" | red | failure: [bkit-branches] --sentinel must resolve inside /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-branches-sync-sentinel-symlink-root-clone-6RGMay : expected 2 to be 24 // Object.is equality |
| 10 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository" | red | failure: expected true to be false // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

Found 0 warnings and 0 errors.
Finished in 333ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests | 2 failed) 212714ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 283ms
     ✓ rejects missing explicit and ambiguous existing branch selections 280ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 2ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 1ms
     ✓ refuses src.txt 1ms
     ✓ refuses package.json 1ms
     ✓ refuses .bkit/config.json 0ms
     ✓ refuses docs/testing.md 0ms
     ✓ refuses docs/plans/202608/234-plan.md 1ms
     ✓ refuses apps/web/data.jsonl 0ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 0ms
     ✓ refuses packages/a/Cargo.lock 1ms
     ✓ classifies only the feature's own plan files as the plan-log shape 1ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 102ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 563ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 657ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 501ms
     ✓ a refused --continue carries git's own reason 605ms
     ✓ --file records nothing for a refused rebase 445ms
     ✓ refuses a code conflict and aborts the rebase on the spot 465ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 881ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 404ms
     ✓ produces byte-identical output to merge=union 976ms
     ✓ restores a trailing newline so the next append starts on its own line 664ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 654ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 923ms
     ✓ refuses a union that leaves a line which is not JSON 484ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 566ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 926ms
     ✓ refuses a lockfile whose regenerate command fails 913ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1345ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 985ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 983ms
     ✓ refuses and aborts when both sides changed the hand-written region 504ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 566ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 513ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 672ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 359ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 525ms
     ✓ refuses and aborts when a side deleted the install record 426ms
     ✓ refuses a conflicted doc the repo's script does not list 327ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 309ms
     ✓ removes a stale sentinel when the rebase succeeds 407ms
     ✓ exits 4 when no rebase is in progress 108ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 684ms
     ✓ resolves a conflict in each of two replayed commits across rounds 575ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 509ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 746ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 549ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 637ms
     ✓ refuses another feature's plan log and names the rule in the reason 366ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 400ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 583ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 465ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 345ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 545ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 415ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 551ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 356ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 536ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 557ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 794ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 956ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 42ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 87ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 54ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 30ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 23ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 40ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 45ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 42ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 42ms
     ✓ fails closed on an empty --base-sha and writes nothing 2ms
     ✓ fails closed on a missing file 1ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 37ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 0ms
     ✓ stampAnchor: two blocks (both removed) 0ms
     ✓ stampAnchor: close on the line after open (body line kept) 0ms
     ✓ stampAnchor: inline lookalike marker is not a block 0ms
     ✓ stampAnchor: empty field block 0ms
   ✓ branches anchor-read (15)
     ✓ round-trips every field 42ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 2ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 1ms
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 321ms
       ✓ skips (12) with no anchor 334ms
       ✓ skips (12) when the base is unreachable in this clone 364ms
       ✓ skips (12) when nothing landed since the base 324ms
       ✓ runs (0) with the landed path count once dev moved 667ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 336ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 0ms
     ✓ readAnchor: an empty field reads as the empty string 0ms
     ✓ readAnchor: an empty file has no fields 0ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 624ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 363ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 483ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 987ms
     ✓ runs exactly one git push 825ms
     ✓ --set-upstream records the upstream 337ms
     ✓ refuses with no branch checked out 252ms
     ✓ --mode=dev refuses a feature checkout 263ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 685ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1151ms
     ✓ --require-ci pushes as-is when dev has not moved 473ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 848ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1296ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 324ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 679ms
     ✓ --mode=abort pushes when the branch has no open PR 740ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 789ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 489ms
     ✓ --open-pr carries the MCP answer and skips gh 495ms
     ✓ --mode=abort on dev pushes plainly without probing 542ms
     ✓ rejects an unknown mode 289ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1706ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1439ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1253ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2847ms
     ✓ skip-ci HEAD on the replay is refused 592ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1392ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2111ms
     ✓ a level local dev is a plain push, recording nothing extra 685ms
     ✓ a record with no commits pushes nothing 529ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 459ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1076ms
     ✓ a rewritten branch is refused, never forced 547ms
     ✓ refuses dev and main with exit 21 and pushes nothing 329ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 791ms
     ✓ refuses a detached HEAD (exit 5) 357ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 970ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1055ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 737ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 827ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 349ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 847ms
     ✓ an up-to-date branch is a no-op 504ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 798ms
     ✓ a fetch that fails exits 10 382ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 448ms
     ✓ scan-diff still reports a new skip when its test … 563ms
     ✓ scan-diff reports a skip moved onto a different t… 552ms
     ✓ scan-diff does not cancel a skip moved between am… 515ms
     ✓ scan-diff does not spend an unchanged duplicate t… 531ms
     ✓ scan-diff recognizes a renamed test file 542ms
     ✓ scan-diff recognizes a suite moved into a differe… 499ms
     ✓ scan-diff does not let unrelated additions hide a… 892ms
     ✓ scan-diff attributes deletion to its old test ins… 751ms
     ✓ scan-diff consumes each moved assertion once and … 615ms
     ✓ scan-diff does not match identical assertions fro… 521ms
     ✓ scan-diff does not match the same leaf test name … 539ms
     ✓ scan-diff does not match a same-named test with d… 509ms
     ✓ scan-diff does not match a same-named test with c… 536ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 458ms
     ✓ --paths with no match exits 1 376ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 291ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 567ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 610ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 370ms
     ✓ --marker reads a diff over 1 MiB 434ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 521ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 457ms
     ✓ scan-diff finds an added skip 473ms
     ✓ scan-diff ignores a skip predating the base 405ms
     ✓ scan-diff reports a disabled test with its line 453ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 445ms
     ✓ scan-diff ignores a removed comment in a test file 465ms
     ✓ scan-diff ignores an assertion moved within the file 479ms
     ✓ scan-diff still reports a removed assertion 412ms
     ✓ scan-diff reports an assertion re-added only outside the test file 393ms
     ✓ scan-diff finds an added pytest mark skip 489ms
     ✓ scan-diff finds an added unittest skip 441ms
     ✓ scan-diff finds an added bare skip call 405ms
     ✓ scan-diff ignores a quoted skip in a documentation file 426ms
     ✓ scan-diff ignores a marker literal in a non-test source file 408ms
     ✓ scan-diff ignores an assertion whose expectation changed 424ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 397ms
     ✓ scan-diff reports a deleted test file 419ms
     ✓ scan-diff never opens a symlinked test file's outside target 3ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 321ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 951ms
     ✓ a title that already carries the marker is left alone 583ms
     ✓ with no open PR: pushes the marker commit and edits no title 624ms
     ✓ a re-run is deduped: no second marker commit 835ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 909ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 267ms
     ✓ --title-set skips gh entirely 479ms
     ✓ refuses dev and main (exit 21) 217ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 861ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1524ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 873ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2104ms
     ✓ continues only the explicitly recorded target through the public merge command 1221ms
     ✓ fetches the unseen feature head before classifying the base 880ms
     ✓ fast forwards the feature before either base path is chosen 1968ms
     ✓ merges divergent feature tips without rebasing either side 1346ms
     ✓ continues the feature merge before starting a dev merge 1975ms
     ✓ publishes local code with a CI running head before bookkeeping 2495ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2762ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1624ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1249ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 912ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1854ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 988ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1263ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2262ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 1240ms
   ❯ branches sync (34)
     ✓ Path A when origin/dev is an ancestor of HEAD 413ms
     ✓ Path B once dev moved; --head checks a given commit 651ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 648ms
     ✓ --merge-docs merges dev when docs/ is behind 742ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 759ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1011ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1109ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1054ms
     ✓ --merge-docs skips an empty bkit:generate script 773ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 684ms
     ✓ --merge-docs never merges on dev itself 683ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 947ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 904ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 883ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 925ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 517ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1084ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1218ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1527ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1401ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1495ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1841ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1094ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1272ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 891ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 401ms
     ✓ exits 10 when the fetch fails 387ms
     ✓ refuses --merge-docs with --head, and an unknown --head 415ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1033ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 962ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 900ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 471ms
     × sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 367ms
     × sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 587ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 807ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1251ms
     ✓ a failed install stops ship (16) 963ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1119ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1146ms
     ✓ exits 10 when the fetch fails 661ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 501ms
     ✓ preserves unlanded file type changes in the shared landed comparison 442ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1259ms
     ✓ names only the file whose branch version never reached dev 961ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 895ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1160ms
     ✓ a path under a directory named : that dev never touched is not reported landed 544ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 397ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 583ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2400ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2201ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2240ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2339ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4367ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5540ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 823ms
     ✓ local: names unpushed dev as the cause when the branch carries it 965ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1071ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2281ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1648ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 935ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3945ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 988ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1018ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 933ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 630ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1426ms
     ✓ land removes the worktree when only the copied .env is untracked 1356ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1206ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1476ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1852ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1096ms
     ✓ landPr refuses a main-based PR without retrying 609ms
     ✓ landPr refuses when the PR base is unknown 553ms
     ✓ PR not open (closed): stops (17) at once, no retry 623ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 304ms
     ✓ --attempt names the merge round in a fix commit 294ms
     ✓ commits a rewritten and a deleted tracked file 305ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 244ms
     ✓ reports undeclared and runs nothing with no scripts 185ms
     ✓ reports undeclared and runs nothing with an empty script 186ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 236ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 271ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 190ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 265ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 249ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 274ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 273ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 126ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 155ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2
Error: ENOTDIR: not a directory, lstat '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-branches-sync-sentinel-enotdir-eloop-clone-WdzoH4/src.txt/.rebase-failed'
 ❯ resolveSentinelPath .bkit/core/engine/commands/workflow/branches.ts:2493:19
    2491|   let cur = candidate;
    2492|   for (;;) {
    2493|     const st = fs.lstatSync(cur, { throwIfNoEntry: false });
       |                   ^
    2494|     if (st !== undefined && !st.isSymbolicLink() && st.isDirectory()) {
    2495|       if (fs.realpathSync(cur) === realTop) break;
 ❯ Object.syncVerb [as run] .bkit/core/engine/commands/workflow/branches.ts:2825:42
 ❯ Module.runCommand .bkit/core/engine/commands/lib.ts:982:29
 ❯ run .bkit/core/engine/commands/workflow/branches.test.ts:80:24
 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4216:34

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root
AssertionError: [bkit-branches] --sentinel must resolve inside /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-branches-sync-sentinel-symlink-root-clone-6RGMay
: expected 2 to be 24 // Object.is equality

- Expected
+ Received

- 24
+ 2

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4244:39
    4242|
    4243|     const pending = await run(alias, ["sync", "--merge", `--sentinel=$…
    4244|     expect(pending.code, pending.err).toBe(24);
       |                                       ^
    4245|     expect(pending.json).toMatchObject({ outcome: "pending", sentinel:…
    4246|     expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 318 passed (320)
   Start at  09:52:04
   Duration  213.48s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0tpbFn/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-invariants.test.ts

Found 0 warnings and 0 errors.
Finished in 135ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-invariants.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (77 tests | 1 failed) 82ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 1ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 0ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 0ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 2ms
     ✓ routes stale bases and refused merges through the bounded integration or validation loop 1ms
     ✓ routes late revalidation code and gate seventeen through reconciliation before merge 1ms
     ✓ ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close 1ms
     ✓ routes MCP safety facts through engine decisions with transport accounting 2ms
     ✓ refreshes merge-aware feature coverage immediately before both reuse decisions 1ms
     ✓ ties deferred sweep and docs reuse to the recorded feature code state 1ms
   ✓ bkit-ship.md — staging hygiene (banned patterns) (2)
     ✓ has no `git add -A` anywhere (full content) 0ms
     ✓ has no literal `git add` anywhere — every stage goes through bkit ledgers 1ms
   ✓ bkit-ship.md — push-timing invariant (feature-branch pushes before merge) (7)
     ✓ pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes 1ms
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 0ms
     ✓ never force-pushes, with or without lease 1ms
     ✓ the Integrate push is a plain push of the locally merged branch 0ms
     ✓ the pre-merge bookkeeping push is a plain push — never forced 0ms
     ✓ the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row 0ms
     ✓ pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open 0ms
   ✓ bkit-ship.md — bookkeeping and status writes (4)
     ✓ Step 1 resolves the status log through bkit status path, inside the worktree 0ms
     ✓ Step 1 opens the run in the worktree straight after the lock, before any tracker write 0ms
     ✓ no fence reassigns STATUS — every status write takes the resolved {STATUS} 1ms
     ✓ every ship audit row is written through a command, into {STATUS} 1ms
   ✓ every workflow writes its own workflow-started row (#492) (5)
     ✓ bkit-design.md opens its run with bkit workflows start --workflow=design 1ms
     ✓ bkit-plan.md opens its run with bkit workflows start --workflow=plan 1ms
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 1ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 1ms
     ✓ bkit-ship.md opens its run with bkit workflows start --workflow=ship 0ms
   ✓ no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467) (6)
     ✓ bkit-design.md 0ms
     ✓ bkit-plan.md 0ms
     ✓ bkit-build.md 0ms
     ✓ bkit-debug.md 0ms
     ✓ bkit-ship.md 0ms
     ✓ RED-PROOF: the hand-append shapes are caught 0ms
   ✓ bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380) (2)
     ✓ appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt 1ms
     ✓ a row that did not land stops the step — no re-grep of the ledger 0ms
   ✓ bkit-ship.md — canonical 12 ship-* step-key set (1)
     ✓ bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names) 1ms
   ✓ bkit-ship.md — the merge is pinned to the head the gate passed (3)
     ✓ never merges through raw gh pr merge 0ms
     ✓ the merge gate runs before bkit prs merge, which is pinned to the gate's head 0ms
     ✓ F4a: the merge gate is handed the run's status log, and snapshots before deciding 0ms
   ✓ bkit-ship.md — dev writes live in commands (1)
     ✓ no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do 1ms
   ✓ bkit-ship.md — build-challenge remediation regressions (4)
     ✓ F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand 0ms
     ✓ F2: no single-quoted jq program carries a shell ${...} expansion 0ms
     ✓ F3: ship never requests a server-side update-branch, through bkit or raw gh 0ms
     ✓ F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14 0ms
   ✓ bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge (2)
     ✓ no cross-Bash-tool-call handoff survives anywhere in the workflow 0ms
     ✓ Step 10 re-reads the labels through the tracker and passes them to the merge 0ms
   ✓ bkit-ship.md — Failure Path single-write contract (9)
     ✓ records the failure through bkit workflows fail, booked where the runtime books 0ms
     ✓ flushes through bkit workflows handover --flush, once 0ms
     ✓ runs no git push, commit or second write of its own 0ms
     ✓ the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal 0ms
     ✓ does not route any step back into the Failure Path 1ms
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 0ms
     ✓ gitignores routing sentinels in the rendered file and the template source 0ms
     ✓ wires bkit ledgers into exactly 1 bash region 0ms
     ✓ every bkit ledgers stage / commit stops the step on a non-zero exit 0ms
   ✓ bkit-ship.md — issue-less runs and the main guard (5)
     ✓ Step 10 label re-read skips when ISSUE_ID is empty 1ms
     ✓ naming warning comes from worktrees setup, which reads the issue only when there is one 0ms
     ✓ Step 10 MCP merge asserts base dev 0ms
     ✓ Step 12.3 labels skip when ISSUE_ID is empty 0ms
     ✓ a ship on dev or main prints the engine refusal and stops 0ms
   ✓ bkit-ship.md — red CI names /bkit-debug (10)
     ✓ Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other 1ms
     ✓ Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened 0ms
     ✓ Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81 0ms
     ✓ Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug 0ms
     ✓ Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug 0ms
     ✓ Step 2's exit-80 arm reads check-run conclusions, not the combined commit status 0ms
     ✓ the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it 0ms
     ✓ Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP 0ms
     ✓ the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it 0ms
     ✓ the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit 0ms
   ✓ ship PR conflict check switch (1)
     ✓ ship switches the PR conflict check off for every push 0ms
   ❯ ship conflict sentinel coverage (4)
     ✓ bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 0ms
     ✓ bkit-ship passes --sentinel on every branches sync --reconcile-feature call 1ms
     ✓ bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure 0ms
     × bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository 43ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > ship conflict sentinel coverage > bkit-ship-conflict-resolve Step 11 refuses to follow a symlink at .rebase-failed outside the repository
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:1265:46
    1263|       fs.symlinkSync(externalMissing, path.join(logDir, ".rebase-faile…
    1264|       execStep11(validStatus);
    1265|       expect(fs.existsSync(externalMissing)).toBe(false);
       |                                              ^
    1266|       expect(fs.lstatSync(path.join(logDir, ".rebase-failed")).isSymbo…
    1267|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 76 passed (77)
   Start at  09:55:39
   Duration  222ms (tests 56%, transform 25%, setup 13%, import 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-slAvmE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
