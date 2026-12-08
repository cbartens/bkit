Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202611/1036-build-resume-commits-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)" | red | failure: expected 9 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover with a textconv diff driver is set aside byte for byte" | red | failure: expected 9 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged leftover deleted from the tree never rides into the carry commit" | red | failure: expected 9 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged edit whose tree copy is back at HEAD is set aside, not committed" | red | failure: expected 9 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a leftover nested git repository never crashes the resume and keeps its files" | red | failure: Path is a directory: rm returned EISDIR (is a directory) /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-jeJ4ZV/repo/.worktrees/42-thing/vendor/lib/ |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a failed HEAD listing stops the set-aside before any tracked file is touched" | red | failure: expected +0 to be 9 // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "build: a staged edit outside the record never rides into the carry commit" | red | failure: expected 9 to be +0 // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (84 tests | 7 failed) 254658ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 4934ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 32185ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 2668ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1694ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1685ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 3038ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 3033ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 6020ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 2824ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1788ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 1155ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1471ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1539ms
     ✓ design installs dependencies like build and debug 1808ms
     ✓ plan installs dependencies like build and debug 1427ms
     ✓ design stops on a failed install (5) 3474ms
     ✓ plan stops on a failed install (5) 1487ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1675ms
     ✓ tracks origin/feat/{fid} when only the remote has it 2256ms
     ✓ fails without minting when origin cannot be reached 437ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1903ms
     ✓ reports a package manager that could not run (127) apart from a failed install 2180ms
   ❯ bkit worktrees setup — mint (resume) (53)
     ✓ rebases onto origin/dev and clears a stale sentinel 4389ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 8554ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 8874ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 6066ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 5367ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 5982ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 7908ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 4455ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 3211ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3490ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 3011ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 3283ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 4240ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 4320ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 4891ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 4580ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4144ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4681ms
     ✓ build: a leftover in a path with a space is set aside 5089ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 4228ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 4200ms
     × build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3927ms
     × build: a leftover with a textconv diff driver is set aside byte for byte 6000ms
     × build: a staged leftover deleted from the tree never rides into the carry commit 4567ms
     × build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2417ms
     × build: a leftover nested git repository never crashes the resume and keeps its files 2406ms
     × build: a failed HEAD listing stops the set-aside before any tracked file is touched 4050ms
     × build: a staged edit outside the record never rides into the carry commit 2369ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2185ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1599ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1371ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1568ms
     ✓ commits leftovers when a copy entry points outside the checkout 1520ms
     ✓ never commits the entries setup copies in from the main checkout 1914ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1553ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1188ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1130ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 885ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1074ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 897ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 871ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1163ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1670ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1618ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 606ms
     ✓ leaves a clean worktree's history alone 1115ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1365ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1852ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1794ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1970ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2744ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2342ms
     ✓ does not mark a resumed worktree it did not create 926ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 800ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 577ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 449ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 400ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 264ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 576ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 792ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1044ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 706ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff)
AssertionError: expected 9 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1081:20
    1079|
    1080|     const r = await setup(f.repo, "build", "--worktrees");
    1081|     expect(r.code).toBe(0);
       |                    ^
    1082|     expect(r.json.carriedAside).toEqual(["src/app.ts"]);
    1083|     expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8"))…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a leftover with a textconv diff driver is set aside byte for byte
AssertionError: expected 9 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1109:20
    1107|
    1108|     const r = await setup(f.repo, "build", "--worktrees");
    1109|     expect(r.code).toBe(0);
       |                    ^
    1110|     expect(r.json.carriedAside).toEqual(["deps.lockb"]);
    1111|     expect(fs.readFileSync(path.join(wtOf(f), "deps.lockb"), "utf-8"))…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a staged leftover deleted from the tree never rides into the carry commit
AssertionError: expected 9 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1126:20
    1124|
    1125|     const r = await setup(f.repo, "build", "--worktrees");
    1126|     expect(r.code).toBe(0);
       |                    ^
    1127|     expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).t…
    1128|       `${recordRel}/build-notes.md`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a staged edit whose tree copy is back at HEAD is set aside, not committed
AssertionError: expected 9 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1143:20
    1141|
    1142|     const r = await setup(f.repo, "build", "--worktrees");
    1143|     expect(r.code).toBe(0);
       |                    ^
    1144|     expect(git(wtOf(f), "show", "HEAD:src/app.ts")).toBe("one");
    1145|     expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).t…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a leftover nested git repository never crashes the resume and keeps its files
SystemError: Path is a directory: rm returned EISDIR (is a directory) /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-jeJ4ZV/repo/.worktrees/42-thing/vendor/lib/
 ❯ setAside .bkit/core/engine/commands/workflow/worktrees.ts:725:10
    723|     for (const rel of paths.filter((p) => !inHead.has(p))) {
    724|       gitRaw(wt, ["rm", "--cached", "-q", "--ignore-unmatch", "--", re…
    725|       fs.rmSync(path.join(wt, rel), { force: true });
       |          ^
    726|       for (
    727|         let d = path.dirname(path.join(wt, rel));
 ❯ carryLeftovers .bkit/core/engine/commands/workflow/worktrees.ts:813:19
 ❯ Object.run .bkit/core/engine/commands/workflow/worktrees.ts:1631:23
 ❯ Module.runCommand .bkit/core/engine/commands/lib.ts:982:18
 ❯ run .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:161:16
 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1166:15

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a failed HEAD listing stops the set-aside before any tracked file is touched
AssertionError: expected +0 to be 9 // Object.is equality

- Expected
+ Received

- 9
+ 0

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1192:20
    1190|     const r = await setup(f.repo, "build", "--worktrees");
    1191|     process.env.PATH = savedPath;
    1192|     expect(r.code).toBe(9);
       |                    ^
    1193|     expect(fs.readFileSync(path.join(wtOf(f), "src/app.ts"), "utf-8"))…
    1194|     expect(git(wtOf(f), "ls-files", "src/app.ts")).not.toBe("");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (resume) > build: a staged edit outside the record never rides into the carry commit
AssertionError: expected 9 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 9

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:1211:20
    1209|
    1210|     const r = await setup(f.repo, "build", "--worktrees");
    1211|     expect(r.code).toBe(0);
       |                    ^
    1212|     expect(git(wtOf(f), "show", "--name-only", "--format=", "HEAD")).t…
    1213|       `${recordRel}/build-notes.md`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 77 passed (84)
   Start at  13:12:24
   Duration  255.78s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-VSbd88/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
