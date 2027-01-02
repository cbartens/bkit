Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202701/1403-fresh-checkouts-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup runs the declared script and reports its failure" | red | failure: expected [ Array(1) ] to deeply equal [ …(2) ] |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees leaves a clean dev for its branch" | red | failure: [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev : expected 7 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees on a dev with uncommitted changes refuses and names the files" | red | failure: expected '[bkit-worktrees] adopt mode: current …' to contain 'a.txt' |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees takes the feature branch that origin holds" | red | failure: [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev : expected 7 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a design run without worktrees cuts its branch off origin/dev while local dev is ahead" | red | failure: [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev : expected 7 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (129 tests | 5 failed | 3 skipped) 44068ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 376ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 2960ms
   ✓ bkit worktrees setup — mint (create) (27)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 156ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 122ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 105ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 155ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 131ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 297ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 142ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 95ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 93ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 86ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 88ms
     ✓ design installs dependencies like build and debug 89ms
     ✓ plan installs dependencies like build and debug 87ms
     ✓ design stops on a failed install (5) 90ms
     ✓ plan stops on a failed install (5) 89ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 93ms
     ✓ tracks origin/feat/{fid} when only the remote has it 115ms
     ✓ fails without minting when origin cannot be reached 48ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 98ms
     ✓ setup removes its own node_modules and repeats the install without CI when pnpm has no terminal 112ms
     ✓ setup exits 5 when the repeated install fails too 112ms
     ✓ an install with a time limit repeats once inside the same limit 5033ms
     ✓ reports a package manager that could not run (127) apart from a failed install 115ms
     ✓ an install does not repeat when the worktree has no node_modules 5ms
     ✓ setup does not repeat the install when node_modules is a link 95ms
     ✓ removing node_modules keeps a file outside the worktree that a link inside it points to 13ms
     ✓ an install does not repeat when node_modules cannot be removed 5ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 317ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 690ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 693ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 415ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 436ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 440ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 570ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 444ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 306ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 375ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 301ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 317ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 458ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 451ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 430ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 439ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 444ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 428ms
     ✓ build: a leftover in a path with a space is set aside 456ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 383ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 352ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 483ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 455ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 444ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 491ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 487ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 338ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 342ms
     ✓ build: restoring a file over a fully saved directory succeeds 343ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 330ms
     ✓ build: saves an ignored submodule commit alone 609ms
     ✓ build: saves an ignored submodule commit beside a source edit 590ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 721ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 533ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 585ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 272ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 277ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 342ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 284ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 389ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 335ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 346ms
     ↓ build: honors a stable excludes file with different case in the config 95ms [requires a case-insensitive filesystem]
     ↓ build: refuses a changed excludes file when Git and disk spell it differently 92ms [requires a case-insensitive filesystem]
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 378ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 379ms
     ↓ build: preserves directory spelling and ignored siblings of a case-only directory rename 99ms [requires a case-insensitive filesystem]
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 333ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 331ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 536ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 321ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 351ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 270ms
     ✓ build: a submodule with a changed commit survives resume 502ms
     ✓ build: a submodule with an inner edit survives resume 434ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 318ms
     ✓ build: a staged edit outside the record never rides into the carry commit 410ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 384ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 331ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 380ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 83ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 333ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 323ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 313ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 385ms
     ✓ commits leftovers when a copy entry points outside the checkout 328ms
     ✓ never commits the entries setup copies in from the main checkout 324ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 339ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 236ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 228ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 243ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 245ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 240ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 244ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 231ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 273ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 379ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 93ms
     ✓ leaves a clean worktree's history alone 320ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 341ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 374ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 349ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 372ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 428ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 355ms
     ✓ does not mark a resumed worktree it did not create 166ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 137ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 119ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 77ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 65ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 66ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 59ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 132ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 246ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 119ms
   ❯ bkit worktrees setup — the project's own setup script (1)
     × setup runs the declared script and reports its failure 145ms
   ❯ bkit worktrees setup — no worktrees, starting on dev (4)
     × a run without worktrees leaves a clean dev for its branch 63ms
     × a run without worktrees on a dev with uncommitted changes refuses and names the files 27ms
     × a run without worktrees takes the feature branch that origin holds 46ms
     × a design run without worktrees cuts its branch off origin/dev while local dev is ahead 33ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — the project's own setup script > setup runs the declared script and reports its failure
AssertionError: expected [ Array(1) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/tmp/bkit-wt-ZsvtdM/repo/.worktrees/42-thing install --frozen-lockfile",
-   "/tmp/bkit-wt-ZsvtdM/repo/.worktrees/42-thing bkit:worktree:setup",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2630:27
    2628|       const passed = await setup(ok.repo, "build", "--worktrees");
    2629|       expect(passed.code, passed.err).toBe(0);
    2630|       expect(takeCalls()).toEqual([installed(ok), scripted(ok)]);
       |                           ^
    2631|
    2632|       const failing = declaring();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a run without worktrees leaves a clean dev for its branch
AssertionError: [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2684:31
    2682|         const tip = advanceDev(f, "b.txt", "new\n");
    2683|         const r = await setup(f.repo, workflow);
    2684|         expect(r.code, r.err).toBe(0);
       |                               ^
    2685|         expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH…
    2686|         expect(current(f)).toBe(BRANCH);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a run without worktrees on a dev with uncommitted changes refuses and names the files
AssertionError: expected '[bkit-worktrees] adopt mode: current …' to contain 'a.txt'

- Expected
+ Received

- a.txt
+ [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2714:23
    2712|         const r = await setup(f.repo, workflow);
    2713|         expect(r.code, r.err).toBe(7);
    2714|         expect(r.err).toContain("a.txt");
       |                       ^
    2715|         expect(r.err).toContain("untracked-note.txt");
    2716|         expect(current(f)).toBe("dev");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a run without worktrees takes the feature branch that origin holds
AssertionError: [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2739:31
    2737|         git(f.seed, "push", "-q", "origin", `HEAD:${BRANCH}`);
    2738|         const r = await setup(f.repo, workflow);
    2739|         expect(r.code, r.err).toBe(0);
       |                               ^
    2740|         expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH…
    2741|         expect(current(f)).toBe(BRANCH);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a design run without worktrees cuts its branch off origin/dev while local dev is ahead
AssertionError: [bkit-worktrees] adopt mode: current branch is dev — refusing to work in place on dev
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2756:27
    2754|
    2755|     const r = await setup(f.repo, "design");
    2756|     expect(r.code, r.err).toBe(0);
       |                           ^
    2757|     expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, ba…
    2758|     expect(current(f)).toBe(BRANCH);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 121 passed | 3 skipped (129)
   Start at  13:07:03
   Duration  44.60s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-u25D8g/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
