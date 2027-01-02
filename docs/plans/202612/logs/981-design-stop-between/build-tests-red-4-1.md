Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 10 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook" | red | failure: [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly [bkit-branches] installing frozen dependencies in the throwaway dev checkout [bkit-branches] running pnpm bkit:gate:min [bkit-branches] origin refused the dev push — closing through a PR instead: remote: dev is protected To /tmp/bkit-branches-land-remote-9AP6bS ! [remote rejected] HEAD -> dev (pre-receive hook declined) error: failed to push some refs to '/tmp/bkit-branches-land-remote-9AP6bS' [bkit-branches] git push --force-with-lease origin feat/12-x failed: [pre-push] BLOCKED: HEAD carries a CI-suppressing token and the push changes code error: failed to push some refs to '/tmp/bkit-branches-land-remote-9AP6bS' [bkit-branches] close-commit push failed — the PR would not carry the roadmap row or the close status rows [bkit-branches] To repeat the landing: cd '/tmp/bkit-branches-land-repo-x3hmo1' && '/home/user/bkit/node_modules/.bin/bkit' branches land --workflow='design' --fid='12-x' --month='202610' --issue='12' --branch='feat/12-x' : expected { code: 8, remoteHoldsDev: false } to deeply equal { code: +0, remoteHoldsDev: true } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/branches-sync.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches-sync.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches-sync.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches-sync.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts (120 tests | 1 failed) 42443ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 256ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 443ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 244ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 492ms
     ✓ continues only the explicitly recorded target through the public merge command 354ms
     ✓ fetches the unseen feature head before classifying the base 231ms
     ✓ fast forwards the feature before either base path is chosen 468ms
     ✓ merges divergent feature tips without rebasing either side 294ms
     ✓ continues the feature merge before starting a dev merge 465ms
     ✓ publishes local code with a CI running head before bookkeeping 533ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 731ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 479ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 342ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 311ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 441ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 266ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 358ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 459ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 249ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 240ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 0ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 89ms
     ✓ Path B once dev moved; --head checks a given commit 130ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 133ms
     ✓ --merge-docs merges dev when docs/ is behind 155ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 172ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 259ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 253ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 210ms
     ✓ --merge-docs skips an empty bkit:generate script 158ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 135ms
     ✓ --merge-docs never merges on dev itself 117ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 182ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 191ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 178ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 186ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 102ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 229ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 188ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 301ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 239ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 328ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 320ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 239ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 265ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 163ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 81ms
     ✓ exits 10 when the fetch fails 78ms
     ✓ refuses --merge-docs with --head, and an unknown --head 88ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 238ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 197ms
     ✓ sync writes --sentinel under a linked folder inside the repository 189ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 181ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 215ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 126ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 103ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 562ms
   ✓ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 188ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 168ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 203ms
     ✓ a failed install stops ship (16) 193ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 165ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 173ms
     ✓ exits 10 when the fetch fails 129ms
     ✓ emits localDev and keeps exit 16 when the install fails 192ms
     ✓ ahead: reports the counts and no git pull --rebase advice 96ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 113ms
     ✓ preserves unlanded file type changes in the shared landed comparison 103ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 179ms
     ✓ names only the file whose branch version never reached dev 212ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 220ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 258ms
     ✓ a path under a directory named : that dev never touched is not reported landed 109ms
   ❯ branches land (45)
     ✓ refuses a workflow other than design or plan 69ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 135ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 676ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 673ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 809ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 243ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 619ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 590ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 637ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 562ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 586ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 977ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1065ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 292ms
     ✓ local: names unpushed dev as the cause when the branch carries it 311ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 311ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 317ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 384ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 449ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 247ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1099ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 596ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 576ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 276ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 257ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 148ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 756ms
     ✓ land removes the worktree when only the copied .env is untracked 706ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 573ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 631ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 725ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 695ms
     ✓ landPr refuses a main-based PR without retrying 87ms
     ✓ landPr refuses when the PR base is unknown 85ms
     ✓ PR not open (closed): stops (17) at once, no retry 128ms
     ✓ returns exit 81 when the direct landing waits on the tests lock 519ms
     ✓ returns exit 81 when a PR-close push waits on the tests lock 616ms
     ✓ returns exit 19 when removing the workflow lock throws after the landing 614ms
     ✓ prints the command to repeat when nothing landed, and not on exit 18 3640ms
     ✓ does not report a landing when the merged commit's document is missing on origin/dev 215ms
     ✓ does not report a landing when the merge commit is not on origin/dev 198ms
     ✓ a --pr re-run after exit 81 pushes the merge of dev that the first run committed 472ms
     ✓ a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds 366ms
     × a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook 961ms
     ✓ a --pr run with nothing to push does not push the PR branch 207ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > a re-run without --pr after exit 81 pushes the merge of dev past the skip-token hook
AssertionError: [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
[bkit-branches] installing frozen dependencies in the throwaway dev checkout
[bkit-branches] running pnpm bkit:gate:min
[bkit-branches] origin refused the dev push — closing through a PR instead: remote: dev is protected        
To /tmp/bkit-branches-land-remote-9AP6bS
 ! [remote rejected] HEAD -> dev (pre-receive hook declined)
error: failed to push some refs to '/tmp/bkit-branches-land-remote-9AP6bS'
[bkit-branches] git push --force-with-lease origin feat/12-x failed: [pre-push] BLOCKED: HEAD carries a CI-suppressing token and the push changes code
error: failed to push some refs to '/tmp/bkit-branches-land-remote-9AP6bS'
[bkit-branches] close-commit push failed — the PR would not carry the roadmap row or the close status rows
[bkit-branches] To repeat the landing: cd '/tmp/bkit-branches-land-repo-x3hmo1' && '/home/user/bkit/node_modules/.bin/bkit' branches land --workflow='design' --fid='12-x' --month='202610' --issue='12' --branch='feat/12-x'
: expected { code: 8, remoteHoldsDev: false } to deeply equal { code: +0, remoteHoldsDev: true }

- Expected
+ Received

  {
-   "code": 0,
-   "remoteHoldsDev": true,
+   "code": 8,
+   "remoteHoldsDev": false,
  }

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2779:79
    2777|     const again = await rerun();
    2778|
    2779|     expect({ code: again.code, remoteHoldsDev: remoteHoldsDev() }, aga…
       |                                                                               ^
    2780|       code: 0,
    2781|       remoteHoldsDev: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 119 passed (120)
   Start at  12:35:10
   Duration  42.75s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-lmnQZC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
