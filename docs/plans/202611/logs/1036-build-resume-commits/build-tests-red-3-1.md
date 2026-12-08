Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202611/1036-build-resume-commits-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 8 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry" | red | failure: expected 'diff --git a/.env b/.env\nnew file mo…' not to contain 'SECRET=1' |
| 9 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a failed index listing stops the set-aside before any unstaged edit is lost" | red | failure: expected +0 to be 9 // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended" | red | failure: expected 9 to be +0 // Object.is equality |
| 11 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside" | red | failure: expected 9 to be 10 // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (88 tests | 4 failed) 87541ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 943ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 6394ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 689ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 593ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 795ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 703ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1049ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1540ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 638ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 545ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 164ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 532ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 529ms
     ✓ design installs dependencies like build and debug 545ms
     ✓ plan installs dependencies like build and debug 922ms
     ✓ design stops on a failed install (5) 555ms
     ✓ plan stops on a failed install (5) 527ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 549ms
     ✓ tracks origin/feat/{fid} when only the remote has it 640ms
     ✓ fails without minting when origin cannot be reached 88ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 528ms
     ✓ reports a package manager that could not run (127) apart from a failed install 571ms
   ❯ bkit worktrees setup — mint (resume) (57)
     ✓ rebases onto origin/dev and clears a stale sentinel 1000ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1506ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1564ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1083ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1180ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1165ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1484ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1191ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 857ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 949ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 882ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 877ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1572ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1250ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1142ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1351ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1776ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1094ms
     ✓ build: a leftover in a path with a space is set aside 1151ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1120ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1184ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1200ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1238ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1277ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1183ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1231ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1449ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1327ms
     × build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1085ms
     × build: a failed index listing stops the set-aside before any unstaged edit is lost 1426ms
     × build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1596ms
     × build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 554ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 968ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 994ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 968ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1229ms
     ✓ commits leftovers when a copy entry points outside the checkout 1045ms
     ✓ never commits the entries setup copies in from the main checkout 1104ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1089ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 462ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 406ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 430ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 438ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 435ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 438ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 837ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 964ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1226ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 598ms
     ✓ leaves a clean worktree's history alone 993ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1249ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1539ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1585ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1646ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1776ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1517ms
     ✓ does not mark a resumed worktree it did not create 647ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 333ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 233ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 177ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 146ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 126ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 472ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 777ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 938ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 595ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry
AssertionError: expected 'diff --git a/.env b/.env\nnew file mo…' not to contain 'SECRET=1'

- Expected
+ Received

- SECRET=1
+ diff --git a/.env b/.env
+ new file mode 100644
+ index 0000000..65ec267
+ --- /dev/null
+ +++ b/.env
+ @@ -0,0 +1 @@
+ +SECRET=1
+ diff --git a/docs/plans/202610/logs/42-thing/build-notes.md b/docs/plans/202610/logs/42-thing/build-notes.md
+ new file mode 100644
+ index 0000000..d4141f0
+ --- /dev/null
+ +++ b/docs/plans/202610/logs/42-thing/build-notes.md
+ @@ -0,0 +1 @@
+ +record
+ diff --git a/src/staged.ts b/src/staged.ts
+ new file mode 100644
+ index 0000000..19d9cc8
+ --- /dev/null
+ +++ b/src/staged.ts
+ @@ -0,0 +1 @@
+ +staged
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1233:23
    1231|     const patch = fs.readFileSync(r.json.asidePatch, "utf-8");
    1232|     expect(patch).toContain("src/staged.ts");
    1233|     expect(patch).not.toContain("SECRET=1");
       |                       ^
    1234|     expect(patch).not.toContain("build-notes.md");
    1235|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a failed index listing stops the set-aside before any unstaged edit is lost
AssertionError: expected +0 to be 9 // Object.is equality

- Expected
+ Received

- 9
+ 0

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1258:20
    1256|     const r = await setup(f.repo, "build", "--worktrees");
    1257|     process.env.PATH = savedPath;
    1258|     expect(r.code).toBe(9);
       |                    ^
    1259|     expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8"))…
    1260|     expect(git(wtOf(f), "rev-parse", "HEAD")).toBe(head);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended
AssertionError: expected 9 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1295:20
    1293|
    1294|     const r = await setup(f.repo, "build", "--worktrees");
    1295|     expect(r.code).toBe(0);
       |                    ^
    1296|     expect(g(wtOf(f), "merge-base", "--is-ancestor", tip, "HEAD").stat…
    1297|     const lines = fs.readFileSync(status, "utf-8").trim().split("\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside
AssertionError: expected 9 to be 10 // Object.is equality

- Expected
+ Received

- 10
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1311:20
    1309|
    1310|     const r = await setup(f.repo, "build", "--worktrees");
    1311|     expect(r.code).toBe(10);
       |                    ^
    1312|     expect(fs.readFileSync(path.join(f.repo, "a.txt"), "utf-8")).toBe(…
    1313|     expect(fs.existsSync(path.join(outboxOf(f), "set-aside"))).toBe(fa…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 84 passed (88)
   Start at  16:00:05
   Duration  87.76s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Njth1z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
