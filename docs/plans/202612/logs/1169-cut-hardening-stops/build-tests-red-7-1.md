Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link" | red | failure: expected './payload' to be undefined |
| 18 | `.bkit/core/engine/commands/launch.integration.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks under another letter case" | red | failure: expected './payload' to be undefined |
| 19 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel" | red | failure: expected '' to be 'precious content\n' // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel" | red | failure: expected '' to be 'precious content\n' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/launch.integration.test.ts (2 tests | 2 failed) 370ms
   ❯ loadBkitEnv with real git (2)
     × loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link 192ms
     × loadBkitEnv ignores a .bkit/.env that git tracks under another letter case 175ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > loadBkitEnv ignores a .bkit/.env that git tracks through a committed .bkit folder link
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:58:33
     56|     const env = loadBkitEnv(repo, {});
     57|
     58|     expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                 ^
     59|   });
     60|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/launch.integration.test.ts > loadBkitEnv with real git > loadBkitEnv ignores a .bkit/.env that git tracks under another letter case
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.integration.test.ts:73:35
     71|       const env = loadBkitEnv(repo, {});
     72|
     73|       expect(env.BKIT_CURSOR_BIN).toBeUndefined();
       |                                   ^
     74|     },
     75|   );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed (2)
   Start at  16:12:27
   Duration  765ms (tests 75%, setup 11%, transform 7%, import 6%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-0odjGk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (326 tests | 2 failed) 299918ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 344ms
     ✓ rejects missing explicit and ambiguous existing branch selections 378ms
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
     ✓ refuses .bkit/config.json 1ms
     ✓ refuses docs/testing.md 0ms
     ✓ refuses docs/plans/202608/234-plan.md 0ms
     ✓ refuses apps/web/data.jsonl 0ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 0ms
     ✓ refuses packages/a/Cargo.lock 0ms
     ✓ classifies only the feature's own plan files as the plan-log shape 1ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 135ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 910ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 954ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 556ms
     ✓ a refused --continue carries git's own reason 723ms
     ✓ --file records nothing for a refused rebase 540ms
     ✓ refuses a code conflict and aborts the rebase on the spot 582ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1151ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 674ms
     ✓ produces byte-identical output to merge=union 1693ms
     ✓ restores a trailing newline so the next append starts on its own line 913ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 793ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1092ms
     ✓ refuses a union that leaves a line which is not JSON 627ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 895ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1056ms
     ✓ refuses a lockfile whose regenerate command fails 617ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 661ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1249ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1505ms
     ✓ refuses and aborts when both sides changed the hand-written region 870ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 932ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 962ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1402ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1002ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 785ms
     ✓ refuses and aborts when a side deleted the install record 492ms
     ✓ refuses a conflicted doc the repo's script does not list 418ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 377ms
     ✓ removes a stale sentinel when the rebase succeeds 503ms
     ✓ exits 4 when no rebase is in progress 144ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1013ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1039ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 821ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1008ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 616ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 579ms
     ✓ refuses another feature's plan log and names the rule in the reason 352ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 347ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 525ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 604ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 406ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 659ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 486ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 620ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 418ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 598ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 556ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 513ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 518ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 18ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 50ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 29ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 17ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 20ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 29ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 31ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 45ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 35ms
     ✓ fails closed on an empty --base-sha and writes nothing 1ms
     ✓ fails closed on a missing file 1ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 33ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 0ms
     ✓ stampAnchor: empty file 0ms
     ✓ stampAnchor: no trailing newline (kept as-is) 0ms
     ✓ stampAnchor: two blocks (both removed) 0ms
     ✓ stampAnchor: close on the line after open (body line kept) 0ms
     ✓ stampAnchor: inline lookalike marker is not a block 0ms
     ✓ stampAnchor: empty field block 0ms
   ✓ branches anchor-read (15)
     ✓ round-trips every field 35ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 1ms
     ✓ matches only inside the block, and the first occurrence wins 0ms
     ✓ exits 13 on a missing file and 2 on an unknown field 1ms
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 263ms
       ✓ skips (12) with no anchor 273ms
       ✓ skips (12) when the base is unreachable in this clone 289ms
       ✓ skips (12) when nothing landed since the base 307ms
       ✓ runs (0) with the landed path count once dev moved 513ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 280ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 1ms
     ✓ readAnchor: an empty field reads as the empty string 0ms
     ✓ readAnchor: an empty file has no fields 0ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 575ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 381ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 565ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 897ms
     ✓ runs exactly one git push 971ms
     ✓ --set-upstream records the upstream 470ms
     ✓ refuses with no branch checked out 385ms
     ✓ --mode=dev refuses a feature checkout 365ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1147ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1730ms
     ✓ --require-ci pushes as-is when dev has not moved 1038ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1398ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2589ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 342ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 467ms
     ✓ --mode=abort pushes when the branch has no open PR 524ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 472ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 327ms
     ✓ --open-pr carries the MCP answer and skips gh 442ms
     ✓ --mode=abort on dev pushes plainly without probing 412ms
     ✓ rejects an unknown mode 292ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1484ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1233ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1245ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2187ms
     ✓ skip-ci HEAD on the replay is refused 609ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1808ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1820ms
     ✓ a level local dev is a plain push, recording nothing extra 621ms
     ✓ a record with no commits pushes nothing 473ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 324ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 804ms
     ✓ a rewritten branch is refused, never forced 466ms
     ✓ refuses dev and main with exit 21 and pushes nothing 293ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 799ms
     ✓ refuses a detached HEAD (exit 5) 345ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1118ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1803ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 921ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 976ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 405ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 853ms
     ✓ an up-to-date branch is a no-op 468ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 808ms
     ✓ a fetch that fails exits 10 366ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 523ms
     ✓ scan-diff still reports a new skip when its test … 464ms
     ✓ scan-diff reports a skip moved onto a different t… 517ms
     ✓ scan-diff does not cancel a skip moved between am… 603ms
     ✓ scan-diff does not spend an unchanged duplicate t… 729ms
     ✓ scan-diff recognizes a renamed test file 720ms
     ✓ scan-diff recognizes a suite moved into a differe… 697ms
     ✓ scan-diff does not let unrelated additions hide a… 650ms
     ✓ scan-diff attributes deletion to its old test ins… 655ms
     ✓ scan-diff consumes each moved assertion once and … 761ms
     ✓ scan-diff does not match identical assertions fro… 659ms
     ✓ scan-diff does not match the same leaf test name … 664ms
     ✓ scan-diff does not match a same-named test with d… 645ms
     ✓ scan-diff does not match a same-named test with c… 554ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 574ms
     ✓ --paths with no match exits 1 580ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 461ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1008ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 912ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 539ms
     ✓ --marker reads a diff over 1 MiB 635ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 809ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 715ms
     ✓ scan-diff finds an added skip 739ms
     ✓ scan-diff ignores a skip predating the base 863ms
     ✓ scan-diff reports a disabled test with its line 754ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 676ms
     ✓ scan-diff ignores a removed comment in a test file 614ms
     ✓ scan-diff ignores an assertion moved within the file 641ms
     ✓ scan-diff still reports a removed assertion 644ms
     ✓ scan-diff reports an assertion re-added only outside the test file 696ms
     ✓ scan-diff finds an added pytest mark skip 763ms
     ✓ scan-diff finds an added unittest skip 662ms
     ✓ scan-diff finds an added bare skip call 665ms
     ✓ scan-diff ignores a quoted skip in a documentation file 751ms
     ✓ scan-diff ignores a marker literal in a non-test source file 721ms
     ✓ scan-diff ignores an assertion whose expectation changed 689ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 713ms
     ✓ scan-diff reports a deleted test file 764ms
     ✓ scan-diff never opens a symlinked test file's outside target 3ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 640ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1423ms
     ✓ a title that already carries the marker is left alone 1116ms
     ✓ with no open PR: pushes the marker commit and edits no title 1117ms
     ✓ a re-run is deduped: no second marker commit 1391ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1503ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 497ms
     ✓ --title-set skips gh entirely 835ms
     ✓ refuses dev and main (exit 21) 395ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1818ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3225ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1760ms
   ❯ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3433ms
     ✓ continues only the explicitly recorded target through the public merge command 2396ms
     ✓ fetches the unseen feature head before classifying the base 1687ms
     ✓ fast forwards the feature before either base path is chosen 3465ms
     ✓ merges divergent feature tips without rebasing either side 2075ms
     ✓ continues the feature merge before starting a dev merge 3925ms
     ✓ publishes local code with a CI running head before bookkeeping 4042ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3478ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3368ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1529ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1081ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1977ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1183ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1879ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1993ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1291ms
     × --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1948ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1177ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1307ms
   ❯ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 537ms
     ✓ Path B once dev moved; --head checks a given commit 756ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 716ms
     ✓ --merge-docs merges dev when docs/ is behind 842ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 744ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1063ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1160ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 994ms
     ✓ --merge-docs skips an empty bkit:generate script 815ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 510ms
     ✓ --merge-docs never merges on dev itself 365ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 510ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 522ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 475ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 503ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 287ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 679ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1434ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2133ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1785ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1782ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2072ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1322ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2000ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1298ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 616ms
     ✓ exits 10 when the fetch fails 576ms
     ✓ refuses --merge-docs with --head, and an unknown --head 635ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1619ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1595ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1503ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1341ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1412ms
     × --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1601ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 808ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 765ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4474ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1219ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1520ms
     ✓ a failed install stops ship (16) 1494ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1305ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1148ms
     ✓ exits 10 when the fetch fails 724ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 503ms
     ✓ preserves unlanded file type changes in the shared landed comparison 417ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 825ms
     ✓ names only the file whose branch version never reached dev 975ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 869ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1360ms
     ✓ a path under a directory named : that dev never touched is not reported landed 368ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 197ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 293ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1060ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1046ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1087ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1122ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2207ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2845ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 460ms
     ✓ local: names unpushed dev as the cause when the branch carries it 906ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1007ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2288ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2032ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1990ms
     ✓ uses tree entry equivalence for design and plan land cleanup 9914ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2808ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2654ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2720ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1798ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 5484ms
     ✓ land removes the worktree when only the copied .env is untracked 2926ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1764ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2919ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5650ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3905ms
     ✓ landPr refuses a main-based PR without retrying 1092ms
     ✓ landPr refuses when the PR base is unknown 1081ms
     ✓ PR not open (closed): stops (17) at once, no retry 1606ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1556ms
     ✓ --attempt names the merge round in a fix commit 1693ms
     ✓ commits a rewritten and a deleted tracked file 1436ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1403ms
     ✓ reports undeclared and runs nothing with no scripts 1032ms
     ✓ reports undeclared and runs nothing with an empty script 1064ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1789ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1245ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 819ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1172ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 915ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 937ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 914ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 392ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 389ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel
AssertionError: expected '' to be 'precious content\n' // Object.is equality

- Expected
+ Received

- precious content
-

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3596:69
    3594|
    3595|     expect(pending.code, pending.err).toBe(24);
    3596|     expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).to…
       |                                                                     ^
    3597|   });
    3598|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel
AssertionError: expected '' to be 'precious content\n' // Object.is equality

- Expected
+ Received

- precious content
-

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4295:69
    4293|
    4294|     expect(pending.code, pending.err).toBe(24);
    4295|     expect(fs.readFileSync(path.join(clone, "local.env"), "utf-8")).to…
       |                                                                     ^
    4296|   });
    4297|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 324 passed (326)
   Start at  16:12:29
   Duration  300.36s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-OUa0mH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
