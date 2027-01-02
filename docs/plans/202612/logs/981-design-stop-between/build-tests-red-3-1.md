Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 9 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds" | red | failure: the remote branch lost 1997dbe259a9746377d286264ace5da7a1bc1f4a: [bkit-branches] gh pr merge 5 failed: not mergeable [bkit-branches] pushed feat/12-x (--force-with-lease) [bkit-branches] pushed feat/12-x with its merge of origin/dev [bkit-branches] PR 5 not merged on try 1 of 3 — trying again in 0.0s [bkit-branches] Your work landed on origin/dev (814c4e8). Local dev: not applicable — this runtime does not push dev. : expected false to be true // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts (118 tests | 1 failed) 42817ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 278ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 508ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 278ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 599ms
     ✓ continues only the explicitly recorded target through the public merge command 421ms
     ✓ fetches the unseen feature head before classifying the base 250ms
     ✓ fast forwards the feature before either base path is chosen 550ms
     ✓ merges divergent feature tips without rebasing either side 340ms
     ✓ continues the feature merge before starting a dev merge 506ms
     ✓ publishes local code with a CI running head before bookkeeping 576ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 755ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 507ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 352ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 274ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 443ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 246ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 318ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 411ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 268ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 263ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 0ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 94ms
     ✓ Path B once dev moved; --head checks a given commit 145ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 149ms
     ✓ --merge-docs merges dev when docs/ is behind 180ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 169ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 303ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 327ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 237ms
     ✓ --merge-docs skips an empty bkit:generate script 190ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 171ms
     ✓ --merge-docs never merges on dev itself 143ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 226ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 199ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 221ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 219ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 122ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 273ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 238ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 337ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 225ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 366ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 386ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 253ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 304ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 200ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 108ms
     ✓ exits 10 when the fetch fails 101ms
     ✓ refuses --merge-docs with --head, and an unknown --head 93ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 281ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 222ms
     ✓ sync writes --sentinel under a linked folder inside the repository 194ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 197ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 202ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 140ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 110ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 601ms
   ✓ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 166ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 152ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 219ms
     ✓ a failed install stops ship (16) 160ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 164ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 155ms
     ✓ exits 10 when the fetch fails 125ms
     ✓ emits localDev and keeps exit 16 when the install fails 167ms
     ✓ ahead: reports the counts and no git pull --rebase advice 98ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 90ms
     ✓ preserves unlanded file type changes in the shared landed comparison 89ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 192ms
     ✓ names only the file whose branch version never reached dev 178ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 178ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 206ms
     ✓ a path under a directory named : that dev never touched is not reported landed 89ms
   ❯ branches land (43)
     ✓ refuses a workflow other than design or plan 59ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 133ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 645ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 584ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 775ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 230ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 662ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 590ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 668ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 625ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 606ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1037ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1104ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 296ms
     ✓ local: names unpushed dev as the cause when the branch carries it 295ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 326ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 336ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 389ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 411ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 218ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1127ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 616ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 617ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 270ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 253ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 137ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 706ms
     ✓ land removes the worktree when only the copied .env is untracked 680ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 594ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 659ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 745ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 698ms
     ✓ landPr refuses a main-based PR without retrying 92ms
     ✓ landPr refuses when the PR base is unknown 103ms
     ✓ PR not open (closed): stops (17) at once, no retry 147ms
     ✓ returns exit 81 when the direct landing waits on the tests lock 495ms
     ✓ returns exit 81 when a PR-close push waits on the tests lock 685ms
     ✓ returns exit 19 when removing the workflow lock throws after the landing 645ms
     ✓ prints the command to repeat when nothing landed, and not on exit 18 3696ms
     ✓ does not report a landing when the merged commit's document is missing on origin/dev 236ms
     ✓ does not report a landing when the merge commit is not on origin/dev 194ms
     ✓ a --pr re-run after exit 81 pushes the merge of dev that the first run committed 434ms
     × a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds 500ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > a --pr re-run after exit 81 keeps a commit that only the remote PR branch holds
AssertionError: the remote branch lost 1997dbe259a9746377d286264ace5da7a1bc1f4a: [bkit-branches] gh pr merge 5 failed: not mergeable
[bkit-branches] pushed feat/12-x (--force-with-lease)
[bkit-branches] pushed feat/12-x with its merge of origin/dev
[bkit-branches] PR 5 not merged on try 1 of 3 — trying again in 0.0s
[bkit-branches] Your work landed on origin/dev (814c4e8). Local dev: not applicable — this runtime does not push dev.
: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2712:7
    2710|       git(remote, "merge-base", "--is-ancestor", theirs, `feat/${FID}`…
    2711|       `the remote branch lost ${theirs}: ${again.err}`,
    2712|     ).toBe(true);
       |       ^
    2713|     expect(again.code, again.err).toBe(17);
    2714|     expect(causeOf(again.err)).toContain(`feat/${FID}`);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 117 passed (118)
   Start at  09:55:32
   Duration  43.21s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-etuMGw/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
