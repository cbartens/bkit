Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 1

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "prints the command to repeat when nothing landed, and not on exit 18" | vacuous | "prints the command to repeat when nothing landed, and not on exit 18" passes at its red, so it proves nothing |

## Gaps

- TASK 5 `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "prints the command to repeat when nothing landed, and not on exit 18" `vacuous` — "prints the command to repeat when nothing landed, and not on exit 18" passes at its red, so it proves nothing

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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (114 tests) 38851ms
   ✓ branches sync feature coverage (3)
     ✓ retains coverage across proven automatic dev integration and bookkeeping 480ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 540ms
     ✓ continues only the explicitly recorded target through the public merge command 358ms
     ✓ fast forwards the feature before either base path is chosen 515ms
     ✓ merges divergent feature tips without rebasing either side 304ms
     ✓ continues the feature merge before starting a dev merge 499ms
     ✓ publishes local code with a CI running head before bookkeeping 610ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 688ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 464ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 320ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 413ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 310ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 393ms
   ✓ branches sync (37)
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 308ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 335ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 557ms
   ✓ branches land (39)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 649ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 583ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 716ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 573ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 584ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 541ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 575ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 591ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 954ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1107ms
     ✓ local: names unpushed dev as the cause when the branch carries it 339ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 304ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 357ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 395ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1105ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 579ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 571ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 762ms
     ✓ land removes the worktree when only the copied .env is untracked 682ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 576ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 619ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 681ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 647ms
     ✓ returns exit 81 when the direct landing waits on the tests lock 434ms
     ✓ returns exit 81 when a PR-close push waits on the tests lock 532ms
     ✓ returns exit 19 when removing the workflow lock throws after the landing 551ms
     ✓ prints the command to repeat when nothing landed, and not on exit 18 3683ms

 Test Files  1 passed (1)
      Tests  114 passed (114)
   Start at  08:08:39
   Duration  39.20s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-XKumaX/junit.xml
```
