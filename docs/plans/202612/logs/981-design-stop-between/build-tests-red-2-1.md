Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 7 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "does not report a landing when the merged commit's document is missing on origin/dev" | red | failure: feat/12-x: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=4 err='') [bkit-branches] canonical design missing on origin/dev: docs/plans/202610/12-x-design.md, docs/plans/202610/12-x-design.md : expected 18 to be 17 // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "does not report a landing when the merge commit is not on origin/dev" | red | failure: a02e970ebf8b6756199a00de867af19f828effdb: [bkit-branches] runtime-resolved logged runtimeGithubCli=false and this close used transport mcp, but no transport-fallback row exists in /tmp/bkit-branches-land-repo-h1vENq/docs/plans/202610/logs/12-x/status.jsonl [bkit-branches] close transport cross-check failed : expected 18 to be 17 // Object.is equality |
| 7 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "reports the given merge commit on a --pr re-run only when the branch is gone" | red | failure: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=4 err='') [bkit-branches] close-transport row not written — the main checkout is never written to; shape=pr sha=975cb452e53ba618718e2d7dd35df9e9c7dc89e0 scan=clean [bkit-branches] feat/999-close-squash carries work origin/dev does not — feat/999-close-squash and its worktree kept: feat/999-close-squash: no common history with origin/dev : expected 18 to be 17 // Object.is equality |
| 8 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "a --pr re-run after exit 81 pushes the merge of dev that the first run committed" | red | failure: [bkit-branches] gh pr merge 5 failed: not mergeable [bkit-branches] PR 5 not merged on try 1 of 3 — trying again in 0.0s [bkit-branches] gh pr merge 5 failed: not mergeable [bkit-branches] PR 5 not merged on try 2 of 3 — trying again in 0.0s [bkit-branches] gh pr merge 5 failed: not mergeable [bkit-branches] PR 5 still not merged after 3 tries — left open; merge it, then re-run with --pr=5 --merged-sha=<merge commit> [bkit-branches] To repeat the landing: cd '/tmp/bkit-branches-land-repo-KixKoI' && '/home/user/bkit/node_modules/.bin/bkit' branches land --workflow='design' --fid='12-x' --month='202610' --pr='5' --branch='feat/12-x' : expected false to be true // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts (117 tests | 3 failed) 38069ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 246ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 417ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 219ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 495ms
     ✓ continues only the explicitly recorded target through the public merge command 346ms
     ✓ fetches the unseen feature head before classifying the base 228ms
     ✓ fast forwards the feature before either base path is chosen 477ms
     ✓ merges divergent feature tips without rebasing either side 301ms
     ✓ continues the feature merge before starting a dev merge 482ms
     ✓ publishes local code with a CI running head before bookkeeping 531ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 677ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 424ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 308ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 241ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 394ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 215ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 291ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 371ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 227ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 229ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 0ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 82ms
     ✓ Path B once dev moved; --head checks a given commit 126ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 132ms
     ✓ --merge-docs merges dev when docs/ is behind 154ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 154ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 250ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 244ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 207ms
     ✓ --merge-docs skips an empty bkit:generate script 158ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 132ms
     ✓ --merge-docs never merges on dev itself 120ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 177ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 176ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 164ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 172ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 94ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 225ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 180ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 281ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 183ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 256ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 281ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 200ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 249ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 162ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 80ms
     ✓ exits 10 when the fetch fails 72ms
     ✓ refuses --merge-docs with --head, and an unknown --head 78ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 229ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 193ms
     ✓ sync writes --sentinel under a linked folder inside the repository 175ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 177ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 169ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 111ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 91ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 513ms
   ✓ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 148ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 151ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 191ms
     ✓ a failed install stops ship (16) 150ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 158ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 151ms
     ✓ exits 10 when the fetch fails 118ms
     ✓ emits localDev and keeps exit 16 when the install fails 160ms
     ✓ ahead: reports the counts and no git pull --rebase advice 94ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 85ms
     ✓ preserves unlanded file type changes in the shared landed comparison 82ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 171ms
     ✓ names only the file whose branch version never reached dev 163ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 159ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 188ms
     ✓ a path under a directory named : that dev never touched is not reported landed 82ms
   ❯ branches land (42)
     ✓ refuses a workflow other than design or plan 56ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 137ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 613ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 555ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 700ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 193ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 559ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 561ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 632ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 597ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 603ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 979ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1035ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 292ms
     ✓ local: names unpushed dev as the cause when the branch carries it 309ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 296ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 308ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 384ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 405ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 224ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1134ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 582ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 563ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 272ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 242ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 135ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 771ms
     ✓ land removes the worktree when only the copied .env is untracked 652ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 603ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 603ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 707ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 655ms
     ✓ landPr refuses a main-based PR without retrying 73ms
     ✓ landPr refuses when the PR base is unknown 73ms
     ✓ PR not open (closed): stops (17) at once, no retry 117ms
     ✓ returns exit 81 when the direct landing waits on the tests lock 462ms
     ✓ returns exit 81 when a PR-close push waits on the tests lock 600ms
     ✓ returns exit 19 when removing the workflow lock throws after the landing 576ms
     ✓ prints the command to repeat when nothing landed, and not on exit 18 3453ms
     × does not report a landing when the merged commit's document is missing on origin/dev 110ms
     × does not report a landing when the merge commit is not on origin/dev 145ms
     × a --pr re-run after exit 81 pushes the merge of dev that the first run committed 279ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > does not report a landing when the merged commit's document is missing on origin/dev
AssertionError: feat/12-x: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=4 err='')
[bkit-branches] canonical design missing on origin/dev: docs/plans/202610/12-x-design.md, docs/plans/202610/12-x-design.md
: expected 18 to be 17 // Object.is equality

- Expected
+ Received

- 17
+ 18

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2591:42
    2589|       const given = sha(repo, ref);
    2590|       const r = await landGiven(repo, given);
    2591|       expect(r.code, `${ref}: ${r.err}`).toBe(17);
       |                                          ^
    2592|       const cause = causeOf(r.err);
    2593|       expect(cause, ref).toMatch(named(given));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > does not report a landing when the merge commit is not on origin/dev
AssertionError: a02e970ebf8b6756199a00de867af19f828effdb: [bkit-branches] runtime-resolved logged runtimeGithubCli=false and this close used transport mcp, but no transport-fallback row exists in /tmp/bkit-branches-land-repo-h1vENq/docs/plans/202610/logs/12-x/status.jsonl
[bkit-branches] close transport cross-check failed
: expected 18 to be 17 // Object.is equality

- Expected
+ Received

- 17
+ 18

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2618:44
    2616|     for (const given of [sha(repo, "HEAD"), "0".repeat(40)]) {
    2617|       const r = await landGiven(repo, given);
    2618|       expect(r.code, `${given}: ${r.err}`).toBe(17);
       |                                            ^
    2619|       const cause = causeOf(r.err);
    2620|       expect(cause).toContain(given.slice(0, 7));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > a --pr re-run after exit 81 pushes the merge of dev that the first run committed
AssertionError: [bkit-branches] gh pr merge 5 failed: not mergeable
[bkit-branches] PR 5 not merged on try 1 of 3 — trying again in 0.0s
[bkit-branches] gh pr merge 5 failed: not mergeable
[bkit-branches] PR 5 not merged on try 2 of 3 — trying again in 0.0s
[bkit-branches] gh pr merge 5 failed: not mergeable
[bkit-branches] PR 5 still not merged after 3 tries — left open; merge it, then re-run with --pr=5 --merged-sha=<merge commit>
[bkit-branches] To repeat the landing: cd '/tmp/bkit-branches-land-repo-KixKoI' && '/home/user/bkit/node_modules/.bin/bkit' branches land --workflow='design' --fid='12-x' --month='202610' --pr='5' --branch='feat/12-x'
: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2664:41
    2662|     const again = await rerun();
    2663|
    2664|     expect(remoteHoldsDev(), again.err).toBe(true);
       |                                         ^
    2665|     expect(again.code, again.err).toBe(0);
    2666|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 114 passed (117)
   Start at  09:09:03
   Duration  38.36s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-JtkXeA/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/close-squash.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/close-squash.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts (27 tests | 1 failed) 36671ms
   ✓ bkit-design.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 873ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 877ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 948ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 909ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 936ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 598ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 903ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 896ms
     ✓ a second run of the land line after its landing reports the landing and exits 0 1923ms
   ✓ bkit-plan.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 888ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 878ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 902ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 916ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 921ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 599ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 961ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 941ms
     ✓ a second run of the land line after its landing reports the landing and exits 0 1715ms
   ❯ bkit-plan.md close run again after its landing (5)
     ✓ lands a kept branch with nothing new again, and keeps it and its uncommitted file 1450ms
     ✓ still lands a kept branch that gained a row, a doc or a hand-written line since its landing 6204ms
     × reports the given merge commit on a --pr re-run only when the branch is gone 1442ms
     ✓ recognises a landing under the PR title, with or without GitHub's number suffix 1870ms
     ✓ takes no other title for this workflow's landing 2346ms
   ✓ bkit-design.md close with no issue (1)
     ✓ lands an issue-less run with a FID-only marker 618ms
   ✓ bkit-build.md held close (2)
     ✓ held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock 1491ms
     ✓ held close records the rows, summary and worktree-only roadmap row 1666ms
   ✓ ship close stopped during the local dev install (1)
     ✓ a ship close stopped during the local dev install is run again and finishes 1997ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-plan.md close run again after its landing > reports the given merge commit on a --pr re-run only when the branch is gone
AssertionError: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=4 err='')
[bkit-branches] close-transport row not written — the main checkout is never written to; shape=pr sha=975cb452e53ba618718e2d7dd35df9e9c7dc89e0 scan=clean
[bkit-branches] feat/999-close-squash carries work origin/dev does not — feat/999-close-squash and its worktree kept:
feat/999-close-squash: no common history with origin/dev
: expected 18 to be 17 // Object.is equality

- Expected
+ Received

- 17
+ 18

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:465:42
    463|     ] as const) {
    464|       const wrong = rerun(fx, { args: `--pr=7 --merged-sha=${sha}`, en…
    465|       expect(wrong.status, wrong.stderr).toBe(status);
       |                                          ^
    466|     }
    467|     expect(remoteDev(fx.repo)).toBe(devAfter);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 26 passed (27)
   Start at  09:09:43
   Duration  36.81s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-TPT00K/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
