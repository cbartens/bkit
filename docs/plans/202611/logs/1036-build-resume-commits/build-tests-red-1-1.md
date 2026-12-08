Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1036-build-resume-commits-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a resume after a refused step commits the run record only and sets the source edits aside" | red | failure: expected 'docs/plans/202610/logs/42-thing/build…' to be 'docs/plans/202610/logs/42-thing/build…' // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: an untracked source file left by a failed run is set aside and removed from the tree" | red | failure: expected undefined to deeply equal [ 'fresh.ts' ] |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree" | red | failure: expected false to be true // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases" | red | failure: expected { …(18) } to match object { mode: 'resumed', …(3) } (15 matching properties omitted from actual) |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover binary file is held byte for byte in the patch and restored" | red | failure: Cannot read properties of undefined (reading 'slice') |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed" | red | failure: expected undefined to deeply equal [ 'newdir/sub/file.ts' ] |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover in a path with a space is set aside" | red | failure: Cannot read properties of undefined (reading 'slice') |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a resume with no leftover outside the record writes no patch and says so" | red | failure: expected undefined to deeply equal [] |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a patch that cannot be written stops the resume with the tree as it found it" | red | failure: expected +0 to be 9 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "works in the main checkout on its own branch: no worktree, no copy, no install" | red | failure: expected { …(18) } to deeply equal { …(20) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits

(node:49733) [DEP0187] DeprecationWarning: Passing invalid argument types to fs.existsSync is deprecated
(Use `node --trace-deprecation ...` to show where the warning was created)
 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (77 tests | 9 failed) 179685ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2863ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 17123ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1754ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1315ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1131ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1451ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 3176ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2877ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1115ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 951ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 418ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 865ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 861ms
     ✓ design installs dependencies like build and debug 879ms
     ✓ plan installs dependencies like build and debug 1041ms
     ✓ design stops on a failed install (5) 950ms
     ✓ plan stops on a failed install (5) 1045ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 957ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1139ms
     ✓ fails without minting when origin cannot be reached 221ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 864ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1290ms
   ❯ bkit worktrees setup — mint (resume) (46)
     ✓ rebases onto origin/dev and clears a stale sentinel 2050ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3839ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3032ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2974ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3762ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2777ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3476ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2323ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1669ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1727ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2197ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1811ms
     × build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2627ms
     × build: a resume after a refused step commits the run record only and sets the source edits aside 2859ms
     × build: an untracked source file left by a failed run is set aside and removed from the tree 3103ms
     × build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3374ms
     × build: a leftover binary file is held byte for byte in the patch and restored 3073ms
     × build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3019ms
     × build: a leftover in a path with a space is set aside 2823ms
     × build: a resume with no leftover outside the record writes no patch and says so 3002ms
     × build: a patch that cannot be written stops the resume with the tree as it found it 3106ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 3037ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2583ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3289ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2904ms
     ✓ commits leftovers when a copy entry points outside the checkout 2490ms
     ✓ never commits the entries setup copies in from the main checkout 2761ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2867ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1692ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1819ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 2128ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 2195ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 2379ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 2097ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2012ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2448ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2553ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1027ms
     ✓ leaves a clean worktree's history alone 2700ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3055ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3387ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3990ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3407ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3643ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 3494ms
     ✓ does not mark a resumed worktree it did not create 1578ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1595ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 910ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 680ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 655ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 475ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 993ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1643ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2468ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1345ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 9 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases
AssertionError: expected { …(18) } to match object { mode: 'resumed', …(3) }
(15 matching properties omitted from actual)

- Expected
+ Received

@@ -1,9 +1,6 @@
  {
-   "carriedAside": [
-     "a.txt",
-   ],
    "carriedDropped": [
      "docs/plans/202610/logs/42-thing/ship-summary.md",
    ],
    "mode": "resumed",
    "sentinel": null,

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:834:22
    832|       const r = await setup(f.repo, workflow, "--worktrees");
    833|       expect(r.code).toBe(0);
    834|       expect(r.json).toMatchObject({
       |                      ^
    835|         mode: "resumed",
    836|         sentinel: null,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a resume after a refused step commits the run record only and sets the source edits aside
AssertionError: expected 'docs/plans/202610/logs/42-thing/build…' to be 'docs/plans/202610/logs/42-thing/build…' // Object.is equality

- Expected
+ Received

  docs/plans/202610/logs/42-thing/build-notes.md
+ src/app.test.ts
+ src/app.ts

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:899:70
    897|     const r = await setup(f.repo, "build", "--worktrees");
    898|     expect(r.code).toBe(0);
    899|     expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).t…
       |                                                                      ^
    900|       `${recordRel}/build-notes.md`,
    901|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: an untracked source file left by a failed run is set aside and removed from the tree
AssertionError: expected undefined to deeply equal [ 'fresh.ts' ]

- Expected:
[
  "fresh.ts",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:926:33
    924|     const r = await setup(f.repo, "build", "--worktrees");
    925|     expect(r.code).toBe(0);
    926|     expect(r.json.carriedAside).toEqual(["fresh.ts"]);
       |                                 ^
    927|     expect(fs.existsSync(path.join(wtOf(f), "fresh.ts"))).toBe(false);
    928|     expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).n…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:946:46
    944|     const r = await setup(f.repo, "build", "--worktrees");
    945|     expect(r.code).toBe(0);
    946|     expect(fs.existsSync(r.json.asidePatch)).toBe(true);
       |                                              ^
    947|     // The deletion is undone in the tree as well.
    948|     expect(fs.readFileSync(path.join(wtOf(f), "src/gone.ts"), "utf-8")…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a leftover binary file is held byte for byte in the patch and restored
TypeError: Cannot read properties of undefined (reading 'slice')
 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:970:32
    968|     const r = await setup(f.repo, "build", "--worktrees");
    969|     expect(r.code).toBe(0);
    970|     expect(r.json.carriedAside.slice().sort()).toEqual(["assets/fresh.…
       |                                ^
    971|     expect(fs.readFileSync(path.join(wtOf(f), "assets/tracked.bin")).e…
    972|     expect(fs.existsSync(path.join(wtOf(f), "assets/fresh.bin"))).toBe…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed
AssertionError: expected undefined to deeply equal [ 'newdir/sub/file.ts' ]

- Expected:
[
  "newdir/sub/file.ts",
]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:987:33
    985|     const r = await setup(f.repo, "build", "--worktrees");
    986|     expect(r.code).toBe(0);
    987|     expect(r.json.carriedAside).toEqual(["newdir/sub/file.ts"]);
       |                                 ^
    988|     expect(fs.existsSync(path.join(wtOf(f), "newdir/sub/file.ts"))).to…
    989|     expect(fs.existsSync(path.join(wtOf(f), "newdir"))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a leftover in a path with a space is set aside
TypeError: Cannot read properties of undefined (reading 'slice')
 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1005:32
    1003|     const r = await setup(f.repo, "build", "--worktrees");
    1004|     expect(r.code).toBe(0);
    1005|     expect(r.json.carriedAside.slice().sort()).toEqual(["src/my file.t…
       |                                ^
    1006|     expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).t…
    1007|       `${recordRel}/build-notes.md`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a resume with no leftover outside the record writes no patch and says so
AssertionError: expected undefined to deeply equal []

- Expected:
[]

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1023:33
    1021|     const r = await setup(f.repo, "build", "--worktrees");
    1022|     expect(r.code).toBe(0);
    1023|     expect(r.json.carriedAside).toEqual([]);
       |                                 ^
    1024|     expect(r.json.asidePatch).toBeNull();
    1025|     expect(r.json.carriedSha).toBe(git(wtOf(f), "rev-parse", "HEAD"));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/9]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a patch that cannot be written stops the resume with the tree as it found it
AssertionError: expected +0 to be 9 // Object.is equality

- Expected
+ Received

- 9
+ 0

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1050:20
    1048|
    1049|     const r = await setup(f.repo, "build", "--worktrees");
    1050|     expect(r.code).toBe(9);
       |                    ^
    1051|     expect(r.json.carriedSha).toBeNull();
    1052|     expect(r.err).toMatch(/set-aside/);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/9]⎯


 Test Files  1 failed (1)
      Tests  9 failed | 68 passed (77)
   Start at  06:49:11
   Duration  180.53s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-45YOmP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1036-build-resume-commits

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests | 1 failed) 104197ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 97ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 117ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 109ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 81ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 80ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 97ms
     ✓ refuses ["--workflow=build","--month=202610"] 89ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 85ms
     ✓ refuses outside a git repository 18ms
   ❯ bkit worktrees setup — adopt in place (10)
     × works in the main checkout on its own branch: no worktree, no copy, no install 361ms
     ✓ adopts the main checkout even when called from a linked worktree 517ms
     ✓ design refuses to work in place on dev 429ms
     ✓ plan refuses to work in place on dev 313ms
     ✓ build refuses to work in place on dev 245ms
     ✓ ship refuses to work in place on dev 449ms
     ✓ build in place on main is refused 286ms
     ✓ design and plan in place on main are refused 440ms
     ✓ still adopts a cloud session branch whose upstream is main 449ms
     ✓ refuses a detached HEAD 204ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1900ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 512ms
     ✓ the adopted linked worktree holds the log directory 479ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 505ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2226ms
     ✓ says so when the adopted worktree has no hooks directory 1079ms
     ✓ does not report a ~ hooks directory that exists 882ms
     ✓ names no package install for a missing hooks directory outside the checkout 907ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 930ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1103ms
     ✓ may debug in place on dev 591ms
     ✓ never in place on main 142ms
     ✓ refuses a detached HEAD before anything else 143ms
     ✓ adopts in place when the session is already on feat/{fid} 320ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1466ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1457ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1173ms
     ✓ a new run of the same FID rewrites startSha 1961ms
     ✓ a resume of the same FID reuses the record 2213ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 3002ms
       ✓ drops a commit id that is not on the branch 2680ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2038ms
       ✓ writes an empty commit list when the run has no run-commits row 2010ms
       ✓ ignores a row from before the open run started 1943ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2831ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2772ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3045ms
       ✓ ignores the row on origin/dev when the run there is closed 3492ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2899ms
         ✓ wins over the row on origin/dev, which is then not needed 2830ms
         ✓ wins over the row in the checkout's own log while the run is open 2423ms
         ✓ still drops a commit id that is not on the branch 2522ms
         ✓ is ignored and removed when the checkout's log shows the run closed 3454ms
         ✓ is ignored when it was parked for another workflow 3182ms
         ✓ is removed once the record is rebuilt 2309ms
         ✓ is removed when the live record already stands for the open run 2015ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 962ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 991ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1142ms
     ✓ a stale record without a lock is replaced 1241ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 998ms
     ✓ refuses inherited unpublished dev commits in every ship mode 3859ms
     ✓ names inherited commits and ship recovery in the refusal 804ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 1193ms
     ✓ ship names a missing feat branch 512ms
     ✓ ship on dev refuses with the releases-stay-manual text 196ms
     ✓ refuses dev / main as the ship branch 171ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1379ms
     ✓ --issue is ship only 102ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 525ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 243ms
     ✓ fails with a fetch error when there is no origin to rebase onto 373ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 256ms
       ✓ checks no disk when there are no cleanup step files 353ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 467ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 453ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 308ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 267ms
     ✓ never commits an entry only the main checkout's copy list names 432ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 120ms
     ✓ resolves the same marker from inside the worktree 196ms
   ✓ bkit worktrees remove (20)
     ✓ answers absent when there is no worktree 159ms
     ✓ leaves a worktree without the marker in place 258ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 484ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 296ms
     ✓ tells a caller inside the removed worktree where to cd 422ms
     ✓ fails with its own exit code when git cannot remove a marked path 332ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 1125ms
       ✓ preserves staged-only mode during landed cleanup 1150ms
       ✓ preserves staged-only type during landed cleanup 1019ms
       ✓ preserves staged-only deletion during landed cleanup 913ms
       ✓ removes landed staged content when both index and working contents are on dev 1075ms
       ✓ deletes the proved local and remote branch at their landed tips 1410ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1478ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2051ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2095ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 578ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 433ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 221ms
       ✓ refuses to delete dev (2) 97ms
       ✓ refuses to delete main (2) 66ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 123ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 301ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 651ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — adopt in place > works in the main checkout on its own branch: no worktree, no copy, no install
AssertionError: expected { …(18) } to deeply equal { …(20) }

- Expected
+ Received

@@ -1,13 +1,11 @@
  {
-   "asidePatch": null,
    "baseRef": "origin/dev",
    "baseSha": null,
    "bkitEnv": null,
    "branch": "claude/session",
    "branchWarning": null,
-   "carriedAside": [],
    "carriedDropped": [],
    "carriedSha": null,
    "copied": [],
    "copyMissing": [],
    "direnvAllowed": false,

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:123:20
    121|     const r = await setup(cwd, "build");
    122|     expect(r.code).toBe(0);
    123|     expect(r.json).toEqual({
       |                    ^
    124|       worktreePath: cwd,
    125|       repoRoot: cwd,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 102 passed (103)
   Start at  06:52:13
   Duration  105.00s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-vEt4ie/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
