Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup does not repeat the install when the workspace file is only in the main checkout" | red | failure: expected [ …(2) ] to deeply equal [ Array(1) ] |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when a workspace package folder links outside the worktree" | red | failure: expected [ …(2) ] to deeply equal [ Array(1) ] |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "the folders pnpm would empty are the worktree's own node_modules and each workspace package's" | red | failure: purgedFolders is not a function |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1367-worktree-setup-fails

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (123 tests | 3 failed) 107134ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 666ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 4725ms
   ❯ bkit worktrees setup — mint (create) (26)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 596ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 456ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 428ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 570ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 737ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1003ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 510ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 398ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 141ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 437ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 381ms
     ✓ design installs dependencies like build and debug 421ms
     ✓ plan installs dependencies like build and debug 434ms
     ✓ design stops on a failed install (5) 426ms
     ✓ plan stops on a failed install (5) 406ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 428ms
     ✓ tracks origin/feat/{fid} when only the remote has it 492ms
     ✓ fails without minting when origin cannot be reached 94ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 423ms
     ✓ setup repeats the install with CI=true when pnpm has no terminal 440ms
     ✓ setup exits 5 when the repeated install fails too 437ms
     ✓ an install with a time limit repeats once inside the same limit 5048ms
     ✓ reports a package manager that could not run (127) apart from a failed install 507ms
     × setup does not repeat the install when the workspace file is only in the main checkout 441ms
     × an install does not repeat when a workspace package folder links outside the worktree 262ms
     × the folders pnpm would empty are the worktree's own node_modules and each workspace package's 3ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 843ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1341ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1363ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1090ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 990ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1003ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1218ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 988ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 714ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 816ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 766ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 721ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 998ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 962ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 941ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1011ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 969ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 929ms
     ✓ build: a leftover in a path with a space is set aside 994ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 876ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 829ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 985ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 969ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 959ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 991ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 975ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 808ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 827ms
     ✓ build: restoring a file over a fully saved directory succeeds 806ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 773ms
     ✓ build: saves an ignored submodule commit alone 1179ms
     ✓ build: saves an ignored submodule commit beside a source edit 1209ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1399ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1079ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1134ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 708ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 717ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 810ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 754ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 951ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 837ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 851ms
     ✓ build: honors a stable excludes file with different case in the config 855ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 671ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 920ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 904ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 867ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 808ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 807ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1208ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 824ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 881ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 762ms
     ✓ build: a submodule with a changed commit survives resume 1479ms
     ✓ build: a submodule with an inner edit survives resume 1387ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1860ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2803ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2062ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1516ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1242ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 179ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 906ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 888ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 863ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1004ms
     ✓ commits leftovers when a copy entry points outside the checkout 874ms
     ✓ never commits the entries setup copies in from the main checkout 867ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 860ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 428ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 428ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 418ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 425ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 433ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 438ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 668ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 760ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 897ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 424ms
     ✓ leaves a clean worktree's history alone 793ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 911ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1227ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1138ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1228ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1355ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1228ms
     ✓ does not mark a resumed worktree it did not create 550ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 547ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 493ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 141ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 118ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 119ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 382ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 538ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 730ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 495ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > setup does not repeat the install when the workspace file is only in the main checkout
AssertionError: expected [ …(2) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-Q5Cio0/repo/.worktrees/42-thing install --frozen-lockfile CI=unset",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-Q5Cio0/repo/.worktrees/42-thing install --frozen-lockfile CI=true",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:664:40
    662|     const r = await setup(f.repo, "build", "--worktrees");
    663|     expect(fs.existsSync(path.join(wtOf(f), "pnpm-workspace.yaml"))).t…
    664|     expect(installCalls().split("\n")).toEqual([`${wtOf(f)} install --…
       |                                        ^
    665|     expect(r.code).toBe(5);
    666|     expect(r.json).toMatchObject({ mode: "created", installed: false }…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > an install does not repeat when a workspace package folder links outside the worktree
AssertionError: expected [ …(2) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-purge-KWDtrE install --frozen-lockfile CI=unset",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-purge-KWDtrE install --frozen-lockfile CI=true",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:709:40
    707|     const logged: string[] = [];
    708|     const status = install(wt, (m) => logged.push(m));
    709|     expect(installCalls().split("\n")).toEqual([`${wt} install --froze…
       |                                        ^
    710|     expect(status).toBe(1);
    711|     expect(logged.join("\n")).toContain(path.join("packages", "app"));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > the folders pnpm would empty are the worktree's own node_modules and each workspace package's
TypeError: purgedFolders is not a function
 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:716:12
    714|   it("the folders pnpm would empty are the worktree's own node_modules…
    715|     const wt = workspaceWorktree(["packages/app", "packages/lib"]);
    716|     expect(purgedFolders(wt)).toEqual([
       |            ^
    717|       path.join(wt, "node_modules"),
    718|       path.join(wt, "packages", "app", "node_modules"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 120 passed (123)
   Start at  00:36:11
   Duration  107.41s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-WiFvfT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
