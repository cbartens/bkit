Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202701/1403-fresh-checkouts-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a debug setup goes on when the declared script fails and logs its output" | red | failure: [bkit-worktrees] worktree copy: .env.local is not in the main checkout — skipped [bkit-worktrees] setup-script-output [bkit-worktrees] bkit:worktree:setup failed (exit 1) : expected 5 to be +0 // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a build resumed in its own worktree goes on when the declared script fails" | red | failure: [bkit-worktrees] worktree copy: .env.local is not in the main checkout — skipped [bkit-worktrees] setup-script-output [bkit-worktrees] bkit:worktree:setup failed (exit 1) : expected 5 to be +0 // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup runs the declared script with the variables of the project's .envrc" | red | failure: expected [ …(2) ] to deeply equal [ …(2) ] |
| 8 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees does not leave a dev that another live run works on" | red | failure: expected +0 to be 13 // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (135 tests | 4 failed | 3 skipped) 46663ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 373ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 2911ms
   ✓ bkit worktrees setup — mint (create) (27)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 155ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 121ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 110ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 164ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 144ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 354ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 147ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 87ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 113ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 111ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 102ms
     ✓ design installs dependencies like build and debug 98ms
     ✓ plan installs dependencies like build and debug 100ms
     ✓ design stops on a failed install (5) 107ms
     ✓ plan stops on a failed install (5) 99ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 90ms
     ✓ tracks origin/feat/{fid} when only the remote has it 123ms
     ✓ fails without minting when origin cannot be reached 49ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 90ms
     ✓ setup removes its own node_modules and repeats the install without CI when pnpm has no terminal 89ms
     ✓ setup exits 5 when the repeated install fails too 85ms
     ✓ an install with a time limit repeats once inside the same limit 5042ms
     ✓ reports a package manager that could not run (127) apart from a failed install 111ms
     ✓ an install does not repeat when the worktree has no node_modules 5ms
     ✓ setup does not repeat the install when node_modules is a link 86ms
     ✓ removing node_modules keeps a file outside the worktree that a link inside it points to 14ms
     ✓ an install does not repeat when node_modules cannot be removed 5ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 314ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 630ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 662ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 422ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 406ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 406ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 562ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 382ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 259ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 307ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 273ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 258ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 408ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 416ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 377ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 396ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 393ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 365ms
     ✓ build: a leftover in a path with a space is set aside 393ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 330ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 314ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 408ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 401ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 384ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 407ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 400ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 298ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 299ms
     ✓ build: restoring a file over a fully saved directory succeeds 323ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 282ms
     ✓ build: saves an ignored submodule commit alone 555ms
     ✓ build: saves an ignored submodule commit beside a source edit 514ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 668ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 513ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 518ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 239ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 247ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 305ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 269ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 381ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 323ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 327ms
     ↓ build: honors a stable excludes file with different case in the config 92ms [requires a case-insensitive filesystem]
     ↓ build: refuses a changed excludes file when Git and disk spell it differently 94ms [requires a case-insensitive filesystem]
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 359ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 375ms
     ↓ build: preserves directory spelling and ignored siblings of a case-only directory rename 94ms [requires a case-insensitive filesystem]
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 306ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 309ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 516ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 315ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 357ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 273ms
     ✓ build: a submodule with a changed commit survives resume 517ms
     ✓ build: a submodule with an inner edit survives resume 423ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 326ms
     ✓ build: a staged edit outside the record never rides into the carry commit 417ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 389ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 344ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 415ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 100ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 349ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 322ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 335ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 455ms
     ✓ commits leftovers when a copy entry points outside the checkout 387ms
     ✓ never commits the entries setup copies in from the main checkout 344ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 381ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 282ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 278ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 303ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 272ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 255ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 257ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 245ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 282ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 375ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 91ms
     ✓ leaves a clean worktree's history alone 311ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 350ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 390ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 369ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 380ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 429ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 391ms
     ✓ does not mark a resumed worktree it did not create 177ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 147ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 137ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 85ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 74ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 72ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 66ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 144ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 266ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 135ms
   ❯ bkit worktrees setup — the project's own setup script (4)
     ✓ setup runs the declared script and reports its failure 803ms
     × a debug setup goes on when the declared script fails and logs its output 135ms
     × a build resumed in its own worktree goes on when the declared script fails 380ms
     × setup runs the declared script with the variables of the project's .envrc 210ms
   ❯ bkit worktrees setup — no worktrees, starting on dev (7)
     ✓ a run without worktrees leaves a clean dev for its branch 581ms
     ✓ a run without worktrees on a dev with uncommitted changes refuses and names the files 138ms
     ✓ a run without worktrees takes the feature branch that origin holds 337ms
     ✓ a design run without worktrees cuts its branch off origin/dev while local dev is ahead 121ms
     × a run without worktrees does not leave a dev that another live run works on 288ms
     ✓ a run without worktrees leaves a dev that holds only the files of its own first step 944ms
     ✓ a run without worktrees refuses one more untracked file in tmp and names only that file 65ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — the project's own setup script > a debug setup goes on when the declared script fails and logs its output
AssertionError: [bkit-worktrees] worktree copy: .env.local is not in the main checkout — skipped
[bkit-worktrees] setup-script-output
[bkit-worktrees] bkit:worktree:setup failed (exit 1)
: expected 5 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 5

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2676:41
    2674|       vi.stubEnv("SCRIPT_EXIT", "1");
    2675|       const created = await setup(f.repo, "debug", "--worktrees");
    2676|       expect(created.code, created.err).toBe(0);
       |                                         ^
    2677|       expect(created.json).toMatchObject({ mode: "created", installed:…
    2678|       expect(created.err).toContain("setup-script-output");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — the project's own setup script > a build resumed in its own worktree goes on when the declared script fails
AssertionError: [bkit-worktrees] worktree copy: .env.local is not in the main checkout — skipped
[bkit-worktrees] setup-script-output
[bkit-worktrees] bkit:worktree:setup failed (exit 1)
: expected 5 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 5

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2709:41
    2707|       vi.stubEnv("SCRIPT_EXIT", "1");
    2708|       const resumed = await setup(f.repo, "build", "--worktrees");
    2709|       expect(resumed.code, resumed.err).toBe(0);
       |                                         ^
    2710|       expect(resumed.json).toMatchObject({ mode: "resumed", installed:…
    2711|       expect(resumed.err).toContain("setup-script-output");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — the project's own setup script > setup runs the declared script with the variables of the project's .envrc
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/tmp/bkit-wt-TC6Op8/repo/.worktrees/42-thing install --frozen-lockfile seen=unset",
-   "/tmp/bkit-wt-TC6Op8/repo/.worktrees/42-thing bkit:worktree:setup seen=loaded",
+   "/tmp/bkit-wt-TC6Op8/repo/.worktrees/42-thing bkit:worktree:setup seen=unset",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2749:27
    2747|       const r = await setup(f.repo, "build", "--worktrees");
    2748|       expect(r.code, r.err).toBe(0);
    2749|       expect(takeCalls()).toEqual([`${installed(f)} seen=unset`, `${sc…
       |                           ^
    2750|
    2751|       // Variables that cannot be loaded: the script does not start.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a run without worktrees does not leave a dev that another live run works on
AssertionError: expected +0 to be 13 // Object.is equality

- Expected
+ Received

- 13
+ 0

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2902:31
    2900|       for (const workflow of WORKFLOWS_THAT_SWITCH) {
    2901|         const r = await setup(f.repo, workflow);
    2902|         expect(r.code, r.err).toBe(13);
       |                               ^
    2903|         expect(r.err).toContain(OTHER);
    2904|         expect(current(f)).toBe("dev");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 128 passed | 3 skipped (135)
   Start at  21:36:00
   Duration  47.22s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-sLoa5V/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
