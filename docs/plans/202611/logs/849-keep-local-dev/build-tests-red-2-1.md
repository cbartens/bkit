Enforced: true
Red: 13
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches sync-dev > emits localDev and keeps exit 16 when the install fails" | red | failure: expected { devLocal: 'fast-forwarded', …(2) } to match object { localDev: { …(3) }, …(2) } (1 matching property omitted from actual) |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches sync-dev > ahead: reports the counts and no git pull --rebase advice" | red | failure: expected '[bkit-branches] local dev has 1 commi…' not to contain 'git pull --rebase' |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev" | red | failure: expected 'bf507e9a31382a144a65a98082878ecec5714…' to be '0956d519d03ab2b263e883ca5488ed5ca123f…' // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > a runtime that cannot push dev emits localDev not-applicable" | red | failure: expected { shape: 'pr', transport: 'gh', …(7) } to match object { localDev: { …(2) } } (8 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false" | red | failure: expected { shape: 'local', …(8) } to match object { localDev: { …(2) } } (15 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > the landPr fallback on a runtime that pushes dev emits localDev" | red | failure: expected { shape: 'pr', transport: 'gh', …(7) } to match object { Object (localDev) } (15 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0" | red | failure: expected { shape: 'local', …(8) } to match object { Object (localDev) } (15 matching properties omitted from actual) |
| 3 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install" | red | failure: expected [] to deeply equal [ Array(1) ] |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > the own-commit replay log names a manual step, not git pull --rebase" | red | failure: expected '[bkit-branches] git hooks skipped in …' not to contain 'git pull --rebase' |
| 4 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | failure: expected '[bkit-branches] gh-preflight: runtime…' not to contain 'git push origin dev' |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | failure: expected 'HEAD carries unpublished dev work: a5…' not to contain 'git push origin dev' |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up" | red | failure: expected 'bkit worktrees setup — Create, resume…' not to contain 'publish dev, then re-run' |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev" | red | failure: expected '[bkit-worktrees] feat/42-thing carrie…' not to contain 'git push origin dev' |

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

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts (109 tests | 7 failed) 48257ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 383ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 654ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 355ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 751ms
     ✓ continues only the explicitly recorded target through the public merge command 529ms
     ✓ fetches the unseen feature head before classifying the base 322ms
     ✓ fast forwards the feature before either base path is chosen 667ms
     ✓ merges divergent feature tips without rebasing either side 383ms
     ✓ continues the feature merge before starting a dev merge 682ms
     ✓ publishes local code with a CI running head before bookkeeping 784ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 980ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 606ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 466ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 367ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 533ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 313ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 405ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 479ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 321ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 343ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 134ms
     ✓ Path B once dev moved; --head checks a given commit 192ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 189ms
     ✓ --merge-docs merges dev when docs/ is behind 222ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 206ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 388ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 397ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 287ms
     ✓ --merge-docs skips an empty bkit:generate script 228ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 201ms
     ✓ --merge-docs never merges on dev itself 166ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 243ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 264ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 301ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 302ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 164ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 368ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 301ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 453ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 298ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 448ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 456ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 348ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 403ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 248ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 131ms
     ✓ exits 10 when the fetch fails 126ms
     ✓ refuses --merge-docs with --head, and an unknown --head 129ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 376ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 305ms
     ✓ sync writes --sentinel under a linked folder inside the repository 270ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 273ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 283ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 189ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 147ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 797ms
   ❯ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 219ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 235ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 265ms
     ✓ a failed install stops ship (16) 218ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 255ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 277ms
     ✓ exits 10 when the fetch fails 180ms
     × emits localDev and keeps exit 16 when the install fails 235ms
     × ahead: reports the counts and no git pull --rebase advice 155ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 127ms
     ✓ preserves unlanded file type changes in the shared landed comparison 122ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 246ms
     ✓ names only the file whose branch version never reached dev 261ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 301ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 306ms
     ✓ a path under a directory named : that dev never touched is not reported landed 137ms
   ❯ branches land (34)
     ✓ refuses a workflow other than design or plan 91ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 489ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 886ms
     × fast-forwards local dev to the fetched origin/dev tip and emits localDev 1054ms
     × a runtime that cannot push dev emits localDev not-applicable 285ms
     × a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 871ms
     × the landPr fallback on a runtime that pushes dev emits localDev 757ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 896ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 912ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 879ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1378ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1692ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 454ms
     ✓ local: names unpushed dev as the cause when the branch carries it 484ms
     × unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 597ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 719ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 533ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 543ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 334ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1584ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 880ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 793ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 395ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 320ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 168ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1071ms
     ✓ land removes the worktree when only the copied .env is untracked 950ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 844ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 924ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 989ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 988ms
     ✓ landPr refuses a main-based PR without retrying 102ms
     ✓ landPr refuses when the PR base is unknown 113ms
     ✓ PR not open (closed): stops (17) at once, no retry 177ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches sync-dev > emits localDev and keeps exit 16 when the install fails
AssertionError: expected { devLocal: 'fast-forwarded', …(2) } to match object { localDev: { …(3) }, …(2) }
(1 matching property omitted from actual)

- Expected
+ Received

  {
    "branch": "dev",
    "installed": false,
-   "localDev": {
-     "installed": false,
-     "state": "fast-forwarded",
-     "target": "c48ceeef1f02faaa8a9c43e5664b60fe17421491",
-   },
  }

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1475:20
    1473|     });
    1474|     expect(r.code).toBe(16);
    1475|     expect(r.json).toMatchObject({
       |                    ^
    1476|       localDev: { state: "fast-forwarded", installed: false, target: s…
    1477|       branch: "dev",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches sync-dev > ahead: reports the counts and no git pull --rebase advice
AssertionError: expected '[bkit-branches] local dev has 1 commi…' not to contain 'git pull --rebase'

- Expected
+ Received

- git pull --rebase
+ [bkit-branches] local dev has 1 commit(s) origin/dev does not — not fast-forwarded:
+ [bkit-branches]   67748a5 feat: local code
+ [bkit-branches] to publish them, on dev in /tmp/bkit-branches-sync-localdev-ahead-clone-WJL7V1: git pull --rebase origin dev && git push origin dev
+

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1493:23
    1491|     const r = await run(clone, ["sync-dev"]);
    1492|     expect(r.code, r.err).toBe(0);
    1493|     expect(r.err).not.toContain("git pull --rebase");
       |                       ^
    1494|     expect(JSON.stringify(r.json)).not.toContain("git pull --rebase");
    1495|     expect(r.json).toMatchObject({ localDev: { state: "ahead", ahead: …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > fast-forwards local dev to the fetched origin/dev tip and emits localDev
AssertionError: expected 'bf507e9a31382a144a65a98082878ecec5714…' to be '0956d519d03ab2b263e883ca5488ed5ca123f…' // Object.is equality

Expected: "0956d519d03ab2b263e883ca5488ed5ca123fc94"
Received: "bf507e9a31382a144a65a98082878ecec5714702"

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1715:30
    1713|     const tip = sha(remote, "dev");
    1714|     expect(r.json?.landedSha).not.toBe(tip);
    1715|     expect(sha(repo, "dev")).toBe(tip);
       |                              ^
    1716|     expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded"…
    1717|     expect(r.json).toHaveProperty(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > a runtime that cannot push dev emits localDev not-applicable
AssertionError: expected { shape: 'pr', transport: 'gh', …(7) } to match object { localDev: { …(2) } }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "reason": "no-dev-push-runtime",
-     "state": "not-applicable",
-   },
+   "localDev": null,
  }

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1737:20
    1735|     );
    1736|     expect(r.code, r.err).toBe(0);
    1737|     expect(r.json).toMatchObject({
       |                    ^
    1738|       localDev: { state: "not-applicable", reason: "no-dev-push-runtim…
    1739|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false
AssertionError: expected { shape: 'local', …(8) } to match object { localDev: { …(2) } }
(15 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "installed": false,
-     "state": "fast-forwarded",
-   },
+   "localDev": "fast-forwarded",
  }

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1753:20
    1751|     const r = await land(repo, { BKIT_RUNTIME: "LOCAL", PATH: withBin(…
    1752|     expect(r.code, r.err).toBe(0);
    1753|     expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded"…
       |                    ^
    1754|     expect(r.json).toHaveProperty(
    1755|       "localDev.line",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > the landPr fallback on a runtime that pushes dev emits localDev
AssertionError: expected { shape: 'pr', transport: 'gh', …(7) } to match object { Object (localDev) }
(15 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "state": "fast-forwarded",
-   },
+   "localDev": "fast-forwarded",
  }

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1782:20
    1780|     expect(r.code, r.err).toBe(0);
    1781|     expect(r.json).toMatchObject({ shape: "pr", transport: "gh", prNum…
    1782|     expect(r.json).toMatchObject({ localDev: { state: "fast-forwarded"…
       |                    ^
    1783|     expect(sha(repo, "dev")).toBe(sha(remote, "dev"));
    1784|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev
AssertionError: expected '[bkit-branches] gh-preflight: runtime…' not to contain 'git push origin dev'

- Expected
+ Received

- git push origin dev
+ [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=1 err='  - The token in GH_TOKEN is invalid.')
+ [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
+ [bkit-branches] design close staged non-doc files:
+ src/app.ts
+ all of them are local dev's content (tip 55fab84, 1 commit(s) ahead of origin/dev): this branch carries unpushed dev work — publish dev (git push origin dev), then re-run the close.
+

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:1884:23
    1882|     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    1883|     expect(r.code).toBe(17);
    1884|     expect(r.err).not.toContain("git push origin dev");
       |                       ^
    1885|     expect(r.err).toContain("git log --oneline origin/dev..dev");
    1886|     expect(r.err).toMatch(/by hand/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 102 passed (109)
   Start at  03:56:42
   Duration  48.75s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-zir5CF/junit.xml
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

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts (19 tests | 4 failed) 23980ms
   ❯ bkit-design.md local close squash (8)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 1300ms
     × the close JSON reports localDev blocked: edited-files and exits 0 1231ms
     × a close that moves local dev under the main checkout runs one frozen install 1284ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 1178ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1203ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 884ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1255ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 1237ms
   ❯ bkit-plan.md local close squash (8)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 1240ms
     × the close JSON reports localDev blocked: edited-files and exits 0 1326ms
     × a close that moves local dev under the main checkout runs one frozen install 1209ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 1288ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1330ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 757ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1392ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 1344ms
   ✓ bkit-design.md close with no issue (1)
     ✓ lands an issue-less run with a FID-only marker 856ms
   ✓ bkit-build.md held close (2)
     ✓ held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock 1849ms
     ✓ held close records the rows, summary and worktree-only roadmap row 1814ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-design.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0
 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-plan.md local close squash > the close JSON reports localDev blocked: edited-files and exits 0
AssertionError: expected { shape: 'local', …(8) } to match object { Object (localDev) }
(15 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "reason": "edited-files",
-     "state": "blocked",
-   },
+   "localDev": "skipped",
  }

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:176:36
    174|
    175|     expect(res.status, res.stderr).toBe(0);
    176|     expect(JSON.parse(res.stdout)).toMatchObject({
       |                                    ^
    177|       localDev: { state: "blocked", reason: "edited-files" },
    178|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-design.md local close squash > a close that moves local dev under the main checkout runs one frozen install
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   "/tmp/bkit-close-squash-wWosI7/repo",
- ]
+ []

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:195:48
    193|     const main = fs.realpathSync(fx.repo);
    194|     const runs = gateLog(fx.repo, "fixture-install-runs");
    195|     expect(runs.filter((cwd) => cwd === main)).toEqual([main]);
       |                                                ^
    196|     // The main checkout's install follows the landing, so its args ar…
    197|     expect(runs.at(-1)).toBe(main);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > bkit-plan.md local close squash > a close that moves local dev under the main checkout runs one frozen install
AssertionError: expected [] to deeply equal [ Array(1) ]

- Expected
+ Received

- [
-   "/tmp/bkit-close-squash-x5WGKj/repo",
- ]
+ []

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:195:48
    193|     const main = fs.realpathSync(fx.repo);
    194|     const runs = gateLog(fx.repo, "fixture-install-runs");
    195|     expect(runs.filter((cwd) => cwd === main)).toEqual([main]);
       |                                                ^
    196|     // The main checkout's install follows the landing, so its args ar…
    197|     expect(runs.at(-1)).toBe(main);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 15 passed (19)
   Start at  03:57:32
   Duration  24.21s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-5cl49W/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (233 tests | 1 failed) 28843ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 139ms
     ✓ rejects missing explicit and ambiguous existing branch selections 117ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 4ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 2ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 1ms
     ✓ refuses src.txt 1ms
     ✓ refuses package.json 1ms
     ✓ refuses .bkit/config.json 1ms
     ✓ refuses docs/testing.md 1ms
     ✓ refuses docs/plans/202608/234-plan.md 1ms
     ✓ refuses apps/web/data.jsonl 1ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 1ms
     ✓ refuses packages/a/Cargo.lock 1ms
     ✓ classifies only the feature's own plan files as the plan-log shape 1ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 31ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 175ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 172ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 118ms
     ✓ a refused --continue carries git's own reason 151ms
     ✓ --file records nothing for a refused rebase 109ms
     ✓ refuses a code conflict and aborts the rebase on the spot 112ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 115ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 108ms
     ✓ produces byte-identical output to merge=union 260ms
     ✓ restores a trailing newline so the next append starts on its own line 157ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 156ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 230ms
     ✓ refuses a union that leaves a line which is not JSON 122ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 177ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 170ms
     ✓ refuses a lockfile whose regenerate command fails 140ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 242ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 234ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 237ms
     ✓ refuses and aborts when both sides changed the hand-written region 143ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 167ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 196ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 244ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 132ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 160ms
     ✓ refuses and aborts when a side deleted the install record 136ms
     ✓ refuses a conflicted doc the repo's script does not list 106ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 101ms
     ✓ removes a stale sentinel when the rebase succeeds 162ms
     ✓ exits 4 when no rebase is in progress 40ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 188ms
     ✓ resolves a conflict in each of two replayed commits across rounds 158ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 148ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 230ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 169ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 204ms
     ✓ refuses another feature's plan log and names the rule in the reason 116ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 104ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 201ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 176ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 119ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 198ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 146ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 189ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 124ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 181ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 197ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 191ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 254ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 11ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 30ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 73ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 12ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 12ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 19ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 21ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 23ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 22ms
     ✓ fails closed on an empty --base-sha and writes nothing 3ms
     ✓ fails closed on a missing file 2ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 21ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 1ms
     ✓ stampAnchor: two blocks (both removed) 1ms
     ✓ stampAnchor: close on the line after open (body line kept) 1ms
     ✓ stampAnchor: inline lookalike marker is not a block 1ms
     ✓ stampAnchor: empty field block 0ms
   ✓ branches anchor-read (19)
     ✓ round-trips every field 22ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 4ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 3ms
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 102ms
       ✓ skips (12) with no anchor 90ms
       ✓ skips (12) when the base is unreachable in this clone 106ms
       ✓ skips (12) when nothing landed since the base 104ms
       ✓ runs (0) with the landed path count once dev moved 183ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 98ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 135ms
         ✓ compares with origin/dev when local dev is behind it 172ms
         ✓ names the ref it skipped on when local dev and origin/dev match 106ms
         ✓ errors (2) when --against is given as well 99ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 1ms
     ✓ readAnchor: an empty field reads as the empty string 1ms
     ✓ readAnchor: an empty file has no fields 1ms
   ❯ branches push (23)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 207ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 133ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 152ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 144ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 370ms
     ✓ runs exactly one git push 147ms
     ✓ --set-upstream records the upstream 140ms
     ✓ refuses with no branch checked out 111ms
     ✓ --mode=dev refuses a feature checkout 95ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 250ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 387ms
     ✓ --require-ci pushes as-is when dev has not moved 170ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 267ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 369ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 98ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 103ms
     ✓ --mode=abort pushes when the branch has no open PR 132ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 95ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 97ms
     ✓ --open-pr carries the MCP answer and skips gh 130ms
     ✓ --mode=abort on dev pushes plainly without probing 130ms
     ✓ rejects an unknown mode 105ms
     × the own-commit replay log names a manual step, not git pull --rebase 502ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 472ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 260ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 328ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 521ms
     ✓ skip-ci HEAD on the replay is refused 188ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 479ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 559ms
     ✓ a level local dev is a plain push, recording nothing extra 237ms
     ✓ a record with no commits pushes nothing 171ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 114ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 145ms
     ✓ a rewritten branch is refused, never forced 171ms
     ✓ refuses dev and main with exit 21 and pushes nothing 100ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 251ms
     ✓ refuses a detached HEAD (exit 5) 106ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 225ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 208ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 187ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 237ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 96ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 194ms
     ✓ an up-to-date branch is a no-op 124ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 211ms
     ✓ a fetch that fails exits 10 106ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 125ms
     ✓ scan-diff still reports a new skip when its test … 124ms
     ✓ scan-diff reports a skip moved onto a different t… 115ms
     ✓ scan-diff does not cancel a skip moved between am… 131ms
     ✓ scan-diff does not spend an unchanged duplicate t… 131ms
     ✓ scan-diff recognizes a renamed test file 127ms
     ✓ scan-diff recognizes a suite moved into a differe… 118ms
     ✓ scan-diff does not let unrelated additions hide a… 110ms
     ✓ scan-diff attributes deletion to its old test ins… 117ms
     ✓ scan-diff consumes each moved assertion once and … 128ms
     ✓ scan-diff does not match identical assertions fro… 129ms
     ✓ scan-diff does not match the same leaf test name … 187ms
     ✓ scan-diff does not match a same-named test with d… 124ms
     ✓ scan-diff does not match a same-named test with c… 126ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 119ms
     ✓ --paths with no match exits 1 103ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 87ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 149ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 168ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 111ms
     ✓ --marker reads a diff over 1 MiB 134ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 139ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 134ms
     ✓ scan-diff finds an added skip 133ms
     ✓ scan-diff ignores a skip predating the base 126ms
     ✓ scan-diff reports a disabled test with its line 123ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 116ms
     ✓ scan-diff ignores a removed comment in a test file 117ms
     ✓ scan-diff ignores an assertion moved within the file 112ms
     ✓ scan-diff still reports a removed assertion 117ms
     ✓ scan-diff reports an assertion re-added only outside the test file 111ms
     ✓ scan-diff finds an added pytest mark skip 128ms
     ✓ scan-diff finds an added unittest skip 113ms
     ✓ scan-diff finds an added bare skip call 117ms
     ✓ scan-diff ignores a quoted skip in a documentation file 110ms
     ✓ scan-diff ignores a marker literal in a non-test source file 113ms
     ✓ scan-diff ignores an assertion whose expectation changed 110ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 114ms
     ✓ scan-diff reports a deleted test file 117ms
     ✓ scan-diff never opens a symlinked test file's outside target 2ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 86ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 187ms
     ✓ a title that already carries the marker is left alone 154ms
     ✓ with no open PR: pushes the marker commit and edits no title 164ms
     ✓ a re-run is deduped: no second marker commit 204ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 233ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 92ms
     ✓ --title-set skips gh entirely 152ms
     ✓ refuses dev and main (exit 21) 78ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 256ms
     ✓ --attempt names the merge round in a fix commit 217ms
     ✓ commits a rewritten and a deleted tracked file 226ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 187ms
     ✓ reports undeclared and runs nothing with no scripts 111ms
     ✓ reports undeclared and runs nothing with an empty script 112ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 172ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 217ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 119ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 160ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 145ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 171ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 172ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 346ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 81ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 95ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches push > the own-commit replay log names a manual step, not git pull --rebase
AssertionError: expected '[bkit-branches] git hooks skipped in …' not to contain 'git pull --rebase'

- Expected
+ Received

- git pull --rebase
+ [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
+ [bkit-branches] installing frozen dependencies in the throwaway dev checkout
+ [bkit-branches] running pnpm bkit:gate:static-unit
+ [bkit-branches] recorded full push gate for 37450d22198c92e7449b90c00695b016cbbe1bd5
+ [bkit-branches] pushed 1 commit(s) of the run to dev as copies on a fresh origin/dev (37450d22198c); local dev still holds the originals beside other commits — resync with: git pull --rebase origin dev
+

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:1978:23
    1976|     expect(r.code, r.err).toBe(0);
    1977|     expect(r.json).toMatchObject({ pushed: true, replayed: true, sha: …
    1978|     expect(r.err).not.toContain("git pull --rebase");
       |                       ^
    1979|     expect(r.err).toContain("still holds the originals");
    1980|     expect(r.err).toContain("localDev");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 232 passed (233)
   Start at  03:57:59
   Duration  29.41s (tests 99%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-9nDhl3/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (139 tests | 3 failed) 22150ms
   ✓ the engine skips a target that excludes activate_project and explains the worktree search fallback 91ms
   ✓ serena-check refuses local overrides and ambiguous eligibility while allowing comment-only local files 53ms
   ✓ serena-check refuses a worktree project.yml that sets activation_command or ls_path / ls_base_cmd 95ms
   ✓ serena-check refuses targets outside the repository and project.yml with non-empty initial_prompt 74ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 17ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 15ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 15ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 13ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 12ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 16ms
     ✓ refuses ["--workflow=build","--month=202610"] 14ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 15ms
     ✓ refuses outside a git repository 4ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 49ms
     ✓ adopts the main checkout even when called from a linked worktree 72ms
     ✓ design refuses to work in place on dev 30ms
     ✓ plan refuses to work in place on dev 32ms
     ✓ build refuses to work in place on dev 36ms
     ✓ ship refuses to work in place on dev 27ms
     ✓ build in place on main is refused 26ms
     ✓ design and plan in place on main are refused 52ms
     ✓ still adopts a cloud session branch whose upstream is main 55ms
     ✓ refuses a detached HEAD 31ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 307ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 78ms
     ✓ the adopted linked worktree holds the log directory 87ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 107ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 336ms
     ✓ says so when the adopted worktree has no hooks directory 213ms
     ✓ does not report a ~ hooks directory that exists 165ms
     ✓ names no package install for a missing hooks directory outside the checkout 173ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 157ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 200ms
     ✓ may debug in place on dev 92ms
     ✓ never in place on main 27ms
     ✓ refuses a detached HEAD before anything else 24ms
     ✓ adopts in place when the session is already on feat/{fid} 49ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 185ms
     ✓ debug in place on dev from a linked worktree records its own checkout 194ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 166ms
     ✓ a new run of the same FID rewrites startSha 281ms
     ✓ a resume of the same FID reuses the record 256ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 341ms
       ✓ drops a commit id that is not on the branch 345ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 322ms
       ✓ writes an empty commit list when the run has no run-commits row 327ms
       ✓ ignores a row from before the open run started 328ms
       ✓ restores the commits from the row on origin/dev when the handover landed 400ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 421ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 375ms
       ✓ ignores the row on origin/dev when the run there is closed 398ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 370ms
         ✓ wins over the row on origin/dev, which is then not needed 426ms
         ✓ wins over the row in the checkout's own log while the run is open 395ms
         ✓ still drops a commit id that is not on the branch 404ms
         ✓ is ignored and removed when the checkout's log shows the run closed 386ms
         ✓ is ignored when it was parked for another workflow 412ms
         ✓ is removed once the record is rebuilt 397ms
         ✓ is removed when the live record already stands for the open run 331ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 178ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 181ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 216ms
     ✓ a stale record without a lock is replaced 243ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 177ms
     ✓ refuses inherited unpublished dev commits in every ship mode 598ms
     ✓ names inherited commits and ship recovery in the refusal 136ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 176ms
     ✓ ship names a missing feat branch 54ms
     ✓ ship on dev refuses with the releases-stay-manual text 25ms
     ✓ refuses dev / main as the ship branch 25ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 189ms
     ✓ --issue is ship only 16ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 68ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 69ms
     ✓ fails with a fetch error when there is no origin to rebase onto 106ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 75ms
       ✓ checks no disk when there are no cleanup step files 101ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 105ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 104ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 58ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 38ms
     ✓ never commits an entry only the main checkout's copy list names 60ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 16ms
     ✓ resolves the same marker from inside the worktree 33ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 26ms
     ✓ leaves a worktree without the marker in place 35ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 76ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 47ms
     ✓ tells a caller inside the removed worktree where to cd 64ms
     ✓ fails with its own exit code when git cannot remove a marked path 46ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 212ms
       ✓ preserves staged-only mode during landed cleanup 215ms
       ✓ preserves staged-only type during landed cleanup 210ms
       ✓ preserves staged-only deletion during landed cleanup 210ms
       ✓ removes landed staged content when both index and working contents are on dev 225ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 256ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 422ms
         ✓ still refuses appended friction rows as uncommitted 229ms
         ✓ still refuses friction rows alone as uncommitted 195ms
         ✓ still refuses another dirty path as uncommitted 252ms
         ✓ still refuses an edited committed row as uncommitted 235ms
         ✓ still refuses a removed committed row as uncommitted 253ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 207ms
       ✓ deletes the proved local and remote branch at their landed tips 223ms
       ✓ retains the remote branch when origin refuses its conditional deletion 211ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 314ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 313ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 230ms
       ✓ still refuses as not-landed when a branch file differs from local dev 220ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 103ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 97ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 52ms
       ✓ refuses to delete dev (2) 14ms
       ✓ refuses to delete main (2) 15ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 20ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 386ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 672ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 64ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 31ms
     ✓ resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk 36ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 390ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 77ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 52ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 108ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 148ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 235ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 54ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 87ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 328ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 130ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 52ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 84ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 188ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 53ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 54ms
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in 56ms
   ❯ assertShipEligible (1)
     × advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 88ms
   ❯ bkit worktrees setup --help (1)
     × EXIT_REFUSED help drops publish dev, then re-run for manual level-up 19ms
   ❯ worktrees setup (1)
     × inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 162ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > assertShipEligible > advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev
AssertionError: expected 'HEAD carries unpublished dev work: a5…' not to contain 'git push origin dev'

Expected: "git push origin dev"
Received: "HEAD carries unpublished dev work: a54a2d4 unpushed dev commit. Publish dev separately (git push origin dev), then re-run ship; these commits must not be squashed into the feature."

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:2180:25
    2178|     }
    2179|     expect(refusal).toContain("unpushed dev commit");
    2180|     expect(refusal).not.toContain("git push origin dev");
       |                         ^
    2181|     expect(refusal).toContain("git log --oneline origin/dev..dev");
    2182|     expect(refusal).toMatch(/by hand/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup --help > EXIT_REFUSED help drops publish dev, then re-run for manual level-up
AssertionError: expected 'bkit worktrees setup — Create, resume…' not to contain 'publish dev, then re-run'

Expected: "publish dev, then re-run"
Received: "bkit worktrees setup — Create, resume or adopt the feature's worktree (Step 2 — Worktree Setup). Usage: bkit worktrees setup [flags] Flags: --workflow=<value> workflow name: design, plan, build, debug, ship (required) --fid=<value> feature id (required) --month=<value> month bucket, YYYYMM (required) --worktrees this runtime mints worktrees (runtimeWorktrees=true); absent = adopt the current branch in place --detect detect runtimeWorktrees here (`bkit runtime detect`) instead of passing --worktrees --branch=<value> ship or debug: an existing branch the session prompt names; debug refuses a conflicting checkout --issue=<value> ship only: the issue id; a branch naming it (or the FID) prints no branchWarning Output (one object on stdout: `key: value` text, JSON with --json): worktreePath directory the workflow must cd into repoRoot the main checkout branch branch checked out at worktreePath mode created | resumed | adopted branchWarning ship: the warning printed when the branch names neither the FID nor --issue, else null owned the .worktree-owned marker is present (a workflow created this worktree) rebaseConflict a resume rebase onto baseRef stopped on a conflict and is left in progress sentinel the .rebase-failed sentinel written on a failed rebase, else null logDir docs/plans/{month}/logs/{fid} under worktreePath (created) baseRef dev when local dev is a fast-forward of origin/dev (unpushed commits), else origin/dev baseSha git merge-base baseRef HEAD at worktreePath, or null carriedSha resume: the commit holding the earlier run's remaining record and untracked .gitignore files needed to keep existing files ignored, or null carriedDropped resume: untracked feature logs dropped after set-aside because baseRef already holds them. Differing copies and symbolic links are saved under dropped-logs/ in the feature's outbox carriedAside resume: paths saved in asidePatch, including any whose cleanup stopped partway. Empty when there is no recovery patch to report asidePatch resume: the verified patch at .git/bkit-outbox/{fid}/set-aside/{time}/leftovers.patch, also reported when cleanup stops with exit 9, or null. Its header gives the base commit and recovery commands copied worktree copy entries copied from the main checkout copyMissing worktree copy entries absent from the main checkout bkitEnv bkit's own .bkit/.env: linked to the main checkout's copy, or copied where a symlink is refused (a copy bkit made is refreshed on the next setup); unchanged when already linked, differs when a differing file was left to read, none when the main checkout holds none, failed when neither the link nor the copy could be written, null in adopt mode direnvAllowed direnv allow ran on the worktree's .envrc (present and identical to the main checkout's) installed dependencies were installed hooksMissing adopt mode: the hooks directory core.hooksPath names (for example .husky/_), as configured, when the directory it resolves to does not exist, so no git hook runs there; absent when set up or unset startSha in place on dev (debug): HEAD when the run started, recorded in the shared-checkout record; absent otherwise aheadAtStart in place on dev (debug): commits local dev held beyond origin/dev when the run started; absent otherwise Exit codes: 0 ok 1 the answer is no (gate failed, max attempts exceeded) 2 usage error or missing dependency 3 resume rebase stopped on a conflict, left in progress — run `bkit branches rebase`, then re-run setup; on its failure, Failure Path 4 could not fetch from origin 5 dependency install failed 6 the package manager could not run (exit 126 / 127) 7 refused: main as the working branch (dev too, except debug in place), ship of dev / main, detached HEAD, ship could not switch to its branch (a missing feat/{fid} is named), design / plan / build in the main checkout already on feat/{fid} under --worktrees, or a design / plan branch carrying unpushed dev commits (publish dev, then re-run) 8 git worktree add failed 9 resume rebase could not start, even after committing what an earlier run left (e.g. a commit hook refused that commit) 10 .worktrees/{fid} exists but is not a registered git worktree 12 free disk under bkit.workflows.worktrees.minFreeGb even after your max cleanup steps (`bkit disk prune`); nothing created 13 in place on dev: another feature's run holds this checkout (its shared-checkout record has a live workflow lock); nothing written 80 do this through MCP instead (gh unavailable in this runtime) 81 hand the wait back to the agent's turn loop 82 needs a human "

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:2196:22
    2194|     const help = out.join("").replace(/\s+/g, " ");
    2195|     expect(code).toBe(0);
    2196|     expect(help).not.toContain("publish dev, then re-run");
       |                      ^
    2197|     expect(help).toContain("bring local dev level with origin/dev by h…
    2198|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > worktrees setup > inheritedDevRefusal advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev
AssertionError: expected '[bkit-worktrees] feat/42-thing carrie…' not to contain 'git push origin dev'

- Expected
+ Received

- git push origin dev
+ [bkit-worktrees] feat/42-thing carries 1 commit(s) of unpushed dev (tip a54a2d4, 1 commit(s) ahead of origin/dev), and a design close lands docs and ledgers only — this branch cannot land. Publish dev (git push origin dev), then re-run.
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:2208:23
    2206|     expect(r.code, r.err).toBe(EXIT_REFUSED);
    2207|     expect(r.err).toContain("unpushed dev");
    2208|     expect(r.err).not.toContain("git push origin dev");
       |                       ^
    2209|     expect(r.err).toContain("git log --oneline origin/dev..dev");
    2210|     expect(r.err).toMatch(/by hand/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 136 passed (139)
   Start at  03:58:30
   Duration  22.85s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-xhnjyE/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
