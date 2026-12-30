Enforced: true
Red: 3
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup repeats the install with CI=true when pnpm has no terminal" | red | failure: expected 5 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup exits 5 when the repeated install fails too" | red | failure: expected [ Array(1) ] to deeply equal [ …(2) ] |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "reports a failed install with its own exit code, after the worktree is ready" | passed-accepted | passes; accepted by the tests step: install() in worktrees.ts runs the package manager once today, so the added one-install check already holds; it guards against repeating on other errors |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install with a time limit repeats once inside the same limit" | red | failure: expected 1 to be 124 // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (120 tests | 3 failed) 302809ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 4520ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 24430ms
   ❯ bkit worktrees setup — mint (create) (23)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1479ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1469ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 981ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1307ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1938ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2642ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1363ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 880ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 543ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 828ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 865ms
     ✓ design installs dependencies like build and debug 851ms
     ✓ plan installs dependencies like build and debug 946ms
     ✓ design stops on a failed install (5) 971ms
     ✓ plan stops on a failed install (5) 863ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1006ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1013ms
     ✓ fails without minting when origin cannot be reached 257ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 871ms
     × setup repeats the install with CI=true when pnpm has no terminal 1017ms
     × setup exits 5 when the repeated install fails too 852ms
     × an install with a time limit repeats once inside the same limit 2347ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1227ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2422ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 4987ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4167ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2634ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 4022ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3065ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3963ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3989ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2319ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2882ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1992ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2113ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3330ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3994ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 4238ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 4686ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 4141ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2783ms
     ✓ build: a leftover in a path with a space is set aside 2910ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2539ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2499ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2816ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2838ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2872ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2630ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2697ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2220ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2174ms
     ✓ build: restoring a file over a fully saved directory succeeds 1976ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1725ms
     ✓ build: saves an ignored submodule commit alone 3666ms
     ✓ build: saves an ignored submodule commit beside a source edit 3232ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4452ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2926ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3423ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1838ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2009ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2211ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1946ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2786ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2115ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2012ms
     ✓ build: honors a stable excludes file with different case in the config 2726ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2067ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2965ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2215ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2093ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1991ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2379ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3912ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2815ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 3398ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1953ms
     ✓ build: a submodule with a changed commit survives resume 3525ms
     ✓ build: a submodule with an inner edit survives resume 3158ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2588ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2764ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2583ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2833ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3182ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 772ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2133ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2612ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1877ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2703ms
     ✓ commits leftovers when a copy entry points outside the checkout 2136ms
     ✓ never commits the entries setup copies in from the main checkout 2177ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2147ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1478ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1447ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1426ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1602ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1580ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1528ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1761ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2563ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3194ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1216ms
     ✓ leaves a clean worktree's history alone 3234ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2731ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2745ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3157ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3493ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 4150ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 4150ms
     ✓ does not mark a resumed worktree it did not create 2019ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1877ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 1599ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 984ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 652ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 802ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 1039ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 2108ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2848ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1473ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > setup repeats the install with CI=true when pnpm has no terminal
AssertionError: expected 5 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 5

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:604:20
    602|     stubPnpmRecordingCi(`[ "\${CI-unset}" = "true" ] && exit 0\n${noTt…
    603|     const r = await setup(f.repo, "build", "--worktrees");
    604|     expect(r.code).toBe(0);
       |                    ^
    605|     expect(r.json).toMatchObject({ mode: "created", installed: true });
    606|     const call = `${wtOf(f)} install --frozen-lockfile`;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > setup exits 5 when the repeated install fails too
AssertionError: expected [ Array(1) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-I3NkCK/repo/.worktrees/42-thing install --frozen-lockfile CI=unset",
-   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-I3NkCK/repo/.worktrees/42-thing install --frozen-lockfile CI=true",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:623:40
    621|     expect(r.json).toMatchObject({ mode: "created", installed: false }…
    622|     const call = `${wtOf(f)} install --frozen-lockfile`;
    623|     expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `$…
       |                                        ^
    624|     expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TT…
    625|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > an install with a time limit repeats once inside the same limit
AssertionError: expected 1 to be 124 // Object.is equality

- Expected
+ Received

- 124
+ 1

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:636:20
    634|     );
    635|     const status = install(wt, () => {}, { timeoutMs: 5000 });
    636|     expect(status).toBe(124);
       |                    ^
    637|     const call = `${wt} install --frozen-lockfile`;
    638|     expect(installCalls().split("\n")).toEqual([`${call} CI=unset`, `$…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 117 passed (120)
   Start at  23:12:34
   Duration  304.15s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lEGZ9r/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
