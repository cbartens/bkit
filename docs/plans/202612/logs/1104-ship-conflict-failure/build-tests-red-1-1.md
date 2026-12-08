Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1104-ship-conflict-failure-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge leaves a code conflict for a hand resolution (24) and completes once it is staged" | red | failure: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'pending', …(5) } (8 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)" | red | failure: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'pending', …(6) } (8 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused" | red | failure: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'refused', …(6) } (8 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature clears a stale --sentinel and emits sentinel null when clean" | red | failure: [bkit-branches] feature branch has uncommitted work — commit that work before reconciliation : expected 3 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict" | red | failure: expected { row: null, …(12) } to match object { rebaseAborted: true, …(2) } (14 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve passes --sentinel on branches sync --merge" | red | failure: expected '"$BKIT" branches sync --merge --targe…' to contain '--sentinel="$(dirname "{STATUS}")/.re…' |
| 2 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship passes --sentinel on every branches sync --reconcile-feature call" | red | failure: expected '"{BKIT}" branches sync --reconcile-fe…' to contain '--sentinel="docs/plans/{YYYYMM}/logs/…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

Found 0 warnings and 0 errors.
Finished in 260ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (311 tests | 4 failed) 271338ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 290ms
     ✓ rejects missing explicit and ambiguous existing branch selections 305ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 5ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 2ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 1ms
     ✓ refuses src.txt 1ms
     ✓ refuses package.json 1ms
     ✓ refuses .bkit/config.json 1ms
     ✓ refuses docs/testing.md 1ms
     ✓ refuses docs/plans/202608/234-plan.md 1ms
     ✓ refuses apps/web/data.jsonl 1ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 0ms
     ✓ refuses packages/a/Cargo.lock 0ms
     ✓ classifies only the feature's own plan files as the plan-log shape 1ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 98ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 494ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 726ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 396ms
     ✓ a refused --continue carries git's own reason 443ms
     ✓ --file records nothing for a refused rebase 302ms
     ✓ refuses a code conflict and aborts the rebase on the spot 319ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 835ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 356ms
     ✓ produces byte-identical output to merge=union 655ms
     ✓ restores a trailing newline so the next append starts on its own line 420ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 412ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 781ms
     ✓ refuses a union that leaves a line which is not JSON 558ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 563ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 953ms
     ✓ refuses a lockfile whose regenerate command fails 647ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 657ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 608ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 934ms
     ✓ refuses and aborts when both sides changed the hand-written region 437ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 473ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 485ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 694ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 430ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 576ms
     ✓ refuses and aborts when a side deleted the install record 602ms
     ✓ refuses a conflicted doc the repo's script does not list 410ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 477ms
     ✓ removes a stale sentinel when the rebase succeeds 559ms
     ✓ exits 4 when no rebase is in progress 134ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 702ms
     ✓ resolves a conflict in each of two replayed commits across rounds 571ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 528ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 944ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 706ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 760ms
     ✓ refuses another feature's plan log and names the rule in the reason 690ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 490ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 590ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 585ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 429ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 952ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 549ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 867ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 556ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 968ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 719ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 788ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1154ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 28ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 87ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 64ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 24ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 24ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 44ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 47ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 51ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 52ms
     ✓ fails closed on an empty --base-sha and writes nothing 2ms
     ✓ fails closed on a missing file 1ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 51ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 1ms
     ✓ stampAnchor: two blocks (both removed) 1ms
     ✓ stampAnchor: close on the line after open (body line kept) 1ms
     ✓ stampAnchor: inline lookalike marker is not a block 1ms
     ✓ stampAnchor: empty field block 1ms
   ✓ branches anchor-read (15)
     ✓ round-trips every field 45ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 2ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 2ms
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 363ms
       ✓ skips (12) with no anchor 351ms
       ✓ skips (12) when the base is unreachable in this clone 412ms
       ✓ skips (12) when nothing landed since the base 429ms
       ✓ runs (0) with the landed path count once dev moved 721ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 458ms
     ✓ readAnchor: two blocks: the first block's value wins 3ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 1ms
     ✓ readAnchor: an empty field reads as the empty string 1ms
     ✓ readAnchor: an empty file has no fields 2ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 878ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 787ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 642ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1806ms
     ✓ runs exactly one git push 1626ms
     ✓ --set-upstream records the upstream 541ms
     ✓ refuses with no branch checked out 426ms
     ✓ --mode=dev refuses a feature checkout 439ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1152ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1878ms
     ✓ --require-ci pushes as-is when dev has not moved 938ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1158ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1588ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 387ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1140ms
     ✓ --mode=abort pushes when the branch has no open PR 819ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 671ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 404ms
     ✓ --open-pr carries the MCP answer and skips gh 529ms
     ✓ --mode=abort on dev pushes plainly without probing 502ms
     ✓ rejects an unknown mode 375ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2417ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 760ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 934ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3292ms
     ✓ skip-ci HEAD on the replay is refused 577ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2097ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2930ms
     ✓ a level local dev is a plain push, recording nothing extra 688ms
     ✓ a record with no commits pushes nothing 756ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 458ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1433ms
     ✓ a rewritten branch is refused, never forced 491ms
     ✓ refuses dev and main with exit 21 and pushes nothing 346ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1051ms
     ✓ refuses a detached HEAD (exit 5) 428ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 800ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 703ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 727ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1239ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 667ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1050ms
     ✓ an up-to-date branch is a no-op 749ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1216ms
     ✓ a fetch that fails exits 10 668ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 522ms
     ✓ scan-diff still reports a new skip when its test … 894ms
     ✓ scan-diff reports a skip moved onto a different t… 614ms
     ✓ scan-diff does not cancel a skip moved between am… 530ms
     ✓ scan-diff does not spend an unchanged duplicate t… 516ms
     ✓ scan-diff recognizes a renamed test file 521ms
     ✓ scan-diff recognizes a suite moved into a differe… 483ms
     ✓ scan-diff does not let unrelated additions hide a… 668ms
     ✓ scan-diff attributes deletion to its old test ins… 769ms
     ✓ scan-diff consumes each moved assertion once and … 1069ms
     ✓ scan-diff does not match identical assertions fro… 727ms
     ✓ scan-diff does not match the same leaf test name … 746ms
     ✓ scan-diff does not match a same-named test with d… 742ms
     ✓ scan-diff does not match a same-named test with c… 748ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 671ms
     ✓ --paths with no match exits 1 622ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 466ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1280ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1169ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 642ms
     ✓ --marker reads a diff over 1 MiB 763ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 890ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 719ms
     ✓ scan-diff finds an added skip 954ms
     ✓ scan-diff ignores a skip predating the base 835ms
     ✓ scan-diff reports a disabled test with its line 815ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 779ms
     ✓ scan-diff ignores a removed comment in a test file 683ms
     ✓ scan-diff ignores an assertion moved within the file 805ms
     ✓ scan-diff still reports a removed assertion 679ms
     ✓ scan-diff reports an assertion re-added only outside the test file 704ms
     ✓ scan-diff finds an added pytest mark skip 1198ms
     ✓ scan-diff finds an added unittest skip 1068ms
     ✓ scan-diff finds an added bare skip call 995ms
     ✓ scan-diff ignores a quoted skip in a documentation file 873ms
     ✓ scan-diff ignores a marker literal in a non-test source file 536ms
     ✓ scan-diff ignores an assertion whose expectation changed 729ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 836ms
     ✓ scan-diff reports a deleted test file 661ms
     ✓ scan-diff never opens a symlinked test file's outside target 5ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 853ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1678ms
     ✓ a title that already carries the marker is left alone 1170ms
     ✓ with no open PR: pushes the marker commit and edits no title 1067ms
     ✓ a re-run is deduped: no second marker commit 1380ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1363ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 427ms
     ✓ --title-set skips gh entirely 659ms
     ✓ refuses dev and main (exit 21) 312ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1528ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2386ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1579ms
   ❯ branches sync feature reconciliation (13)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3477ms
     ✓ continues only the explicitly recorded target through the public merge command 2331ms
     ✓ fetches the unseen feature head before classifying the base 1682ms
     ✓ fast forwards the feature before either base path is chosen 3431ms
     ✓ merges divergent feature tips without rebasing either side 1852ms
     ✓ continues the feature merge before starting a dev merge 3433ms
     ✓ publishes local code with a CI running head before bookkeeping 3464ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4339ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2914ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1987ms
     × --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1744ms
     × --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1520ms
     × --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1226ms
   ❯ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 726ms
     ✓ Path B once dev moved; --head checks a given commit 761ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 722ms
     ✓ --merge-docs merges dev when docs/ is behind 839ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 848ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1405ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1223ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1061ms
     ✓ --merge-docs skips an empty bkit:generate script 965ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1023ms
     ✓ --merge-docs never merges on dev itself 788ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1013ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1075ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1165ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1008ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 566ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1244ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1522ms
     × --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1024ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1197ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1692ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1548ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1133ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1770ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 980ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 662ms
     ✓ exits 10 when the fetch fails 495ms
     ✓ refuses --merge-docs with --head, and an unknown --head 439ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 775ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1320ms
     ✓ a failed install stops ship (16) 1189ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 857ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 778ms
     ✓ exits 10 when the fetch fails 813ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 478ms
     ✓ preserves unlanded file type changes in the shared landed comparison 463ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1018ms
     ✓ names only the file whose branch version never reached dev 972ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1162ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1179ms
     ✓ a path under a directory named : that dev never touched is not reported landed 554ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 411ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 585ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2948ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3168ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 4135ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3254ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5616ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5372ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 791ms
     ✓ local: names unpushed dev as the cause when the branch carries it 892ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1242ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2913ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2512ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1695ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6906ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1808ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1773ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1868ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1092ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2608ms
     ✓ land removes the worktree when only the copied .env is untracked 2022ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1795ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2018ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3504ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2105ms
     ✓ landPr refuses a main-based PR without retrying 891ms
     ✓ landPr refuses when the PR base is unknown 712ms
     ✓ PR not open (closed): stops (17) at once, no retry 1470ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 675ms
     ✓ --attempt names the merge round in a fix commit 711ms
     ✓ commits a rewritten and a deleted tracked file 776ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 584ms
     ✓ reports undeclared and runs nothing with no scripts 453ms
     ✓ reports undeclared and runs nothing with an empty script 471ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 562ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 595ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 488ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 526ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 548ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 502ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 565ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 251ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 305ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24)
AssertionError: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'pending', …(6) }
(8 matching properties omitted from actual)

- Expected
+ Received

@@ -4,8 +4,7 @@
    "outcome": "pending",
    "pending": [
      "src.txt",
    ],
    "remoteHead": "2f09dd8a80df915c832f9a2babeeb28d83c2b09d",
-   "sentinel": "docs/plans/202611/logs/1-x/.rebase-failed",
-   "target": "2f09dd8a80df915c832f9a2babeeb28d83c2b09d",
+   "target": "origin/feat/1-x",
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3444:26
    3442|     const pending = await reconcile(clone, `--sentinel=${FEATURE_SENTI…
    3443|     expect(pending.code).toBe(24);
    3444|     expect(pending.json).toMatchObject({
       |                          ^
    3445|       outcome: "pending",
    3446|       merged: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused
AssertionError: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'refused', …(6) }
(8 matching properties omitted from actual)

- Expected
+ Received

@@ -2,8 +2,7 @@
    "aborted": true,
    "head": "779c3bbc1c95fe186c3f54625b368d7e29317eb6",
    "merged": false,
    "outcome": "refused",
    "remoteHead": "a13006467c7dab8968a85d371016b48f50e820cc",
-   "sentinel": "docs/plans/202611/logs/1-x/.rebase-failed",
-   "target": "a13006467c7dab8968a85d371016b48f50e820cc",
+   "target": "origin/feat/1-x",
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3471:31
    3469|     );
    3470|     expect(refusedMerge.code).toBe(11);
    3471|     expect(refusedMerge.json).toMatchObject({
       |                               ^
    3472|       outcome: "refused",
    3473|       merged: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature clears a stale --sentinel and emits sentinel null when clean
AssertionError: [bkit-branches] feature branch has uncommitted work — commit that work before reconciliation
: expected 3 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 3

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3498:37
    3496|     write(clone, FEATURE_SENTINEL, "");
    3497|     const result = await reconcile(clone, `--sentinel=${FEATURE_SENTIN…
    3498|     expect(result.code, result.err).toBe(0);
       |                                     ^
    3499|     expect(result.json).toMatchObject({
    3500|       head: remote,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > --merge leaves a code conflict for a hand resolution (24) and completes once it is staged
AssertionError: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'pending', …(5) }
(8 matching properties omitted from actual)

- Expected
+ Received

@@ -9,7 +9,7 @@
      {
        "how": "union",
        "path": "docs/knowledge.jsonl",
      },
    ],
-   "sentinel": "docs/plans/202610/logs/1-x/.rebase-failed",
+   "sentinel": null,
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3796:24
    3794|     const first = await run(clone, ["sync", "--merge", `--sentinel=${S…
    3795|     expect(first.code).toBe(24);
    3796|     expect(first.json).toMatchObject({
       |                        ^
    3797|       outcome: "pending",
    3798|       merged: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 307 passed (311)
   Start at  23:55:13
   Duration  271.86s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-akzNvw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 350ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (251 tests | 1 failed) 179343ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 207ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 688ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 152ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 158ms
     ✓ writes no limits for a workflow with no ask point 126ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 140ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 165ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 181ms
       ✓ a new run in the same chat gets its own session row 222ms
       ✓ writes none outside Claude Code 152ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 167ms
     ✓ opens the next run after a finished one, and after another workflow's run 197ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 240ms
     ✓ design / plan / build / debug book in the current worktree 242ms
     ✓ refuses when the lock is live, writing no row 152ms
     ✓ --lock-held checks the lock is ours 204ms
     ✓ rejects an unknown workflow 132ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 173ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 340ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 173ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 162ms
     ✓ an OPEN decision of an earlier run never resurfaces 206ms
     ✓ an OPEN decision mid-build prints its header fields 179ms
     ✓ openDecision carries the Gate header 184ms
     ✓ openDecision carries the Source changed header 185ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 181ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 531ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 210ms
     ✓ openDecision gate is null without the header 166ms
     ✓ openDecision gate ignores a Gate line below the header 150ms
     ✓ reads Test attempt from a tests pause 146ms
   ❯ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 237ms
     ✓ writes no row when status.jsonl does not exist 229ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 267ms
     ✓ aborts a rebase only when one is in progress 478ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 381ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 463ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 239ms
     × reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 824ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 237ms
     ✓ --max-exceeded says a handover is due without any sentinel 238ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 168ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 248ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 257ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 121ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 131ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 128ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 125ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 124ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 229ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 345ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 666ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 399ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 273ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 248ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 376ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 467ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 864ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 717ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 369ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 315ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 263ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 287ms
     ✓ skips an error file in the log folder that is a directory 287ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 286ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 327ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 260ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 204ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 176ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 179ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 176ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 152ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 161ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 182ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 175ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 307ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 142ms
     ✓ bkit workflows fail treats an empty --next-step as absent 153ms
     ✓ a debug run in SOAK mode always needs a handover 209ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 377ms
       ✓ counts subagents of an earlier chat the run's session rows name 407ms
       ✓ records no context block, and still closes, outside a Claude Code session 451ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 413ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 448ms
     ✓ records ending held and publish false on the workflow-done row 420ms
     ✓ defaults the close row to ending done 404ms
     ✓ refuses an unknown ending 176ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 411ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 370ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 334ms
     ✓ always writes the telemetry, whatever the runtime 297ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 249ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 377ms
     ✓ an unwritable stats path is logged and never fails the close 327ms
     ✓ appends the completeness row before the workflow-done row 442ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 380ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 450ms
     ✓ writes one completeness row per close 873ms
     ✓ leaves out the previous run's rows that share a second with this run's start 512ms
     ✓ still closes when the completeness check throws 437ms
     ✓ still closes when the completeness row write throws 455ms
     ✓ refuses without status.jsonl and writes nothing 121ms
     ✓ ship: run.pr, size of the squash commit, and coverage 441ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 598ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 382ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 369ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 497ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 479ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 522ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 515ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 474ms
     ✓ --record-step writes the close step's row before workflow-done 307ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 366ms
     ✓ --number without --outbox is a usage error 342ms
     ✓ --flush is ship only 148ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 505ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 493ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 553ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 559ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 423ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 206ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 181ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1518ms
     ✓ --flush with nothing to record commits and pushes nothing 656ms
     ✓ --flush carries the named worktree's logs into the dev commit 1352ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1737ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2026ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2045ms
     ✓ closePr titles the PR by the record it carries 2012ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14846ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3033ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3147ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1978ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2297ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2302ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2428ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2172ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3698ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13328ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2005ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1977ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2275ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1596ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1590ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1925ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1858ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2197ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2310ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2474ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1994ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2125ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2327ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1689ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 981ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1021ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2235ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 987ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 916ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 236ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 181ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 367ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 245ms
       ✓ --ref, no push → route stop, no message 148ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 340ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 708ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 854ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 665ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 930ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 712ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 678ms
     ✓ --push on dev never carries a row whose references name another feature 671ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 670ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1425ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 835ms
     ✓ --push commits in the named worktree, not the checkout it runs from 321ms
     ✓ rejects --push with --flush, and --flush outside ship 63ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 774ms
     ✓ preserves unlanded file deletions and ledger additions on close 1501ms
     ✓ preserves dirty work and uncertain branch evidence during close 1516ms
     ✓ preserves a local feature ref changed after its cleanup proof 1831ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 839ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 824ms
     ✓ a close that landed releases the lock 1231ms
     ✓ removes the worktree before it releases the lock 883ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1337ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11824ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2175ms
       ✓ closePr refuses when the PR base is unknown 1155ms
     ✓ leaves a worktree no workflow created, and its branch, in place 576ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 46ms
     ✓ exits 12 when there is no versioned draft 46ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 47ms
     ✓ stamps the anchor from the runtime-resolved base commit 60ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 74ms
     ✓ promote copies the plan only 51ms
     ✓ rejects a workflow other than design or plan 44ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 88ms
     ✓ names the branch, not the remote-tracking ref, in each URL 82ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 81ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 86ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 210ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 108ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 306ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 142ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 139ms
     ✓ a second run's record does not let this FID's close commit 166ms
     ✓ record is present after workflows close and before the push 314ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 760ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 733ms
       ✓ a run closed by workflow-failed keeps no parked copy 755ms
       ✓ a run closed by workflow-done keeps no parked copy 711ms
       ✓ a FAILED run gets no row 692ms
       ✓ a DONE run gets no row 676ms
     ✓ failed handover from dev removes the record and keeps recorded paths 627ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 65ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 65ms
     ✓ a run with no issue holds the prompt alone 69ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 149ms
     ✓ --plan is appended when the file exists and skipped when it does not 95ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 151ms
     ✓ a missing prompt file exits 13 65ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 86ms
     ✓ a grill file that was never appended is appended once, after a blank line 67ms
     ✓ a workflow with no grill file writes exactly the sections 65ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 245ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 195ms
     ✓ puts each --line after the summary, in flag order 196ms
     ✓ refuses --final-return without --summary-file 52ms
     ✓ --summary prints the file and keeps a copy in --outbox 185ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 197ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 53ms
     ✓ a missing summary file exits 13 before anything is written 53ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 69ms
     ✓ a folder outside the outbox sessions folder is kept 63ms
     ✓ without --session-dir prints no sessionRemoved 57ms
   ✓ bkit workflows summary (13)
     ✓ passes publish into the summary input 18ms
     ✓ lists ship-failure rows from a run started before their removal 6ms
     ✓ counts an assumed item in an engine file once 16ms
     ✓ summary is FAIL when a plan task is not done 7ms
     ✓ summary is CONCERNS when a deferral was written 7ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 6ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 7ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 7ms
     ✓ summary recommends /bkit-debug on FAIL 13ms
     ✓ summary reports the last attempt 6ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 6ms
     ✓ a design summary carries the organised design's open questions 7ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 83ms
     ✓ a resumed start with another session keeps the run's first link 107ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 93ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict
AssertionError: expected { row: null, …(12) } to match object { rebaseAborted: true, …(2) }
(14 matching properties omitted from actual)

- Expected
+ Received

  {
-   "handoverNeeded": true,
+   "handoverNeeded": false,
    "rebaseAborted": true,
-   "sentinels": [
-     {
-       "name": ".rebase-failed",
-       "path": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-workflows-cAtCOj/.worktrees/12-export-csv/docs/plans/202607/logs/12-export-csv/.rebase-failed",
-     },
-   ],
+   "sentinels": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:929:20
    927|     const r = await run(wt, wf("fail", "ship", `--month=${M}`, "--toke…
    928|     expect(r.code).toBe(0);
    929|     expect(r.json).toMatchObject({
       |                    ^
    930|       rebaseAborted: true,
    931|       sentinels: [{ name: ".rebase-failed", path: path.join(wt, sentin…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 250 passed (251)
   Start at  23:59:47
   Duration  179.90s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-l0YtLT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-invariants.test.ts

Found 0 warnings and 0 errors.
Finished in 123ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-invariants.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (75 tests | 2 failed) 41ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 1ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 0ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 0ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 1ms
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
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 1ms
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
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 0ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 0ms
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
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 1ms
     ✓ gitignores routing sentinels in the rendered file and the template source 1ms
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
   ❯ ship conflict sentinel coverage (2)
     × bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 4ms
     × bkit-ship passes --sentinel on every branches sync --reconcile-feature call 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > ship conflict sentinel coverage > bkit-ship-conflict-resolve passes --sentinel on branches sync --merge
AssertionError: expected '"$BKIT" branches sync --merge --targe…' to contain '--sentinel="$(dirname "{STATUS}")/.re…'

Expected: "--sentinel="$(dirname "{STATUS}")/.rebase-failed""
Received: ""$BKIT" branches sync --merge --target="{MERGE_TARGET}" --file="{STATUS}""

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:1172:27
    1170|     expect(mergeCalls[0]).toContain('branches sync --merge --target="{…
    1171|     expect(mergeCalls[0]).toContain('--file="{STATUS}"');
    1172|     expect(mergeCalls[0]).toContain('--sentinel="$(dirname "{STATUS}")…
       |                           ^
    1173|   });
    1174|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > ship conflict sentinel coverage > bkit-ship passes --sentinel on every branches sync --reconcile-feature call
AssertionError: expected '"{BKIT}" branches sync --reconcile-fe…' to contain '--sentinel="docs/plans/{YYYYMM}/logs/…'

Expected: "--sentinel="docs/plans/{YYYYMM}/logs/{FID}/.rebase-failed""
Received: ""{BKIT}" branches sync --reconcile-feature --fid="{FID}" --file="{STATUS}""

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:1186:20
    1184|       expect(line).toContain('--fid="{FID}"');
    1185|       expect(line).toContain('--file="{STATUS}"');
    1186|       expect(line).toContain('--sentinel="docs/plans/{YYYYMM}/logs/{FI…
       |                    ^
    1187|     }
    1188|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 73 passed (75)
   Start at  00:02:48
   Duration  159ms (tests 58%, setup 24%, import 8%, transform 7%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Mm1xkR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
