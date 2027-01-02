Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202701/1403-fresh-checkouts-fail-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees leaves a dev that holds only the files of its own first step" | red | failure: [bkit-worktrees] adopt mode: dev has uncommitted changes — commit, stash, or discard them first: ?? .bkit/ ?? tmp/ : expected 7 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "a run without worktrees refuses one more untracked file in tmp and names only that file" | red | failure: expected '[bkit-worktrees] adopt mode: dev has …' to contain 'tmp/other-note.md' |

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

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (131 tests | 2 failed | 3 skipped) 52217ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 395ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 3327ms
   ✓ bkit worktrees setup — mint (create) (27)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 176ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 132ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 116ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 177ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 150ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 330ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 142ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 104ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 115ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 102ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 101ms
     ✓ design installs dependencies like build and debug 97ms
     ✓ plan installs dependencies like build and debug 96ms
     ✓ design stops on a failed install (5) 106ms
     ✓ plan stops on a failed install (5) 111ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 109ms
     ✓ tracks origin/feat/{fid} when only the remote has it 141ms
     ✓ fails without minting when origin cannot be reached 62ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 113ms
     ✓ setup removes its own node_modules and repeats the install without CI when pnpm has no terminal 106ms
     ✓ setup exits 5 when the repeated install fails too 101ms
     ✓ an install with a time limit repeats once inside the same limit 5042ms
     ✓ reports a package manager that could not run (127) apart from a failed install 136ms
     ✓ an install does not repeat when the worktree has no node_modules 6ms
     ✓ setup does not repeat the install when node_modules is a link 98ms
     ✓ removing node_modules keeps a file outside the worktree that a link inside it points to 18ms
     ✓ an install does not repeat when node_modules cannot be removed 7ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 397ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 729ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 700ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 443ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 511ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 483ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 602ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 458ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 274ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 331ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 301ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 316ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 493ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 456ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 462ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 491ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 509ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 450ms
     ✓ build: a leftover in a path with a space is set aside 490ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 379ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 359ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 495ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 496ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 445ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 461ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 464ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 365ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 349ms
     ✓ build: restoring a file over a fully saved directory succeeds 367ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 366ms
     ✓ build: saves an ignored submodule commit alone 603ms
     ✓ build: saves an ignored submodule commit beside a source edit 649ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 747ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 587ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 600ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 278ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 318ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 384ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 300ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 466ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 409ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 386ms
     ↓ build: honors a stable excludes file with different case in the config 99ms [requires a case-insensitive filesystem]
     ↓ build: refuses a changed excludes file when Git and disk spell it differently 101ms [requires a case-insensitive filesystem]
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 401ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 407ms
     ↓ build: preserves directory spelling and ignored siblings of a case-only directory rename 112ms [requires a case-insensitive filesystem]
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 373ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 372ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 685ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 384ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 433ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 331ms
     ✓ build: a submodule with a changed commit survives resume 560ms
     ✓ build: a submodule with an inner edit survives resume 596ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 453ms
     ✓ build: a staged edit outside the record never rides into the carry commit 551ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 486ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 463ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 472ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 122ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 452ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 428ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 390ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 482ms
     ✓ commits leftovers when a copy entry points outside the checkout 442ms
     ✓ never commits the entries setup copies in from the main checkout 432ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 428ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 289ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 276ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 311ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 282ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 256ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 275ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 283ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 343ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 441ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 113ms
     ✓ leaves a clean worktree's history alone 429ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 425ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 473ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 440ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 437ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 527ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 414ms
     ✓ does not mark a resumed worktree it did not create 226ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 173ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 146ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 102ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 89ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 82ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 72ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 178ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 286ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 139ms
   ✓ bkit worktrees setup — the project's own setup script (1)
     ✓ setup runs the declared script and reports its failure 901ms
   ❯ bkit worktrees setup — no worktrees, starting on dev (6)
     ✓ a run without worktrees leaves a clean dev for its branch 606ms
     ✓ a run without worktrees on a dev with uncommitted changes refuses and names the files 150ms
     ✓ a run without worktrees takes the feature branch that origin holds 404ms
     ✓ a design run without worktrees cuts its branch off origin/dev while local dev is ahead 143ms
     × a run without worktrees leaves a dev that holds only the files of its own first step 1045ms
     × a run without worktrees refuses one more untracked file in tmp and names only that file 35ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a run without worktrees leaves a dev that holds only the files of its own first step
AssertionError: [bkit-worktrees] adopt mode: dev has uncommitted changes — commit, stash, or discard them first:
?? .bkit/
?? tmp/
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2819:29
    2817|
    2818|       const r = await setup(f.repo, "build");
    2819|       expect(r.code, r.err).toBe(0);
       |                             ^
    2820|       expect(r.json).toMatchObject({ mode: "adopted", branch: BRANCH, …
    2821|       expect(current(f)).toBe(BRANCH);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — no worktrees, starting on dev > a run without worktrees refuses one more untracked file in tmp and names only that file
AssertionError: expected '[bkit-worktrees] adopt mode: dev has …' to contain 'tmp/other-note.md'

- Expected
+ Received

- tmp/other-note.md
+ [bkit-worktrees] adopt mode: dev has uncommitted changes — commit, stash, or discard them first:
+ ?? .bkit/
+ ?? tmp/
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:2842:21
    2840|       const r = await setup(f.repo, "build");
    2841|       expect(r.code, r.err).toBe(7);
    2842|       expect(r.err).toContain("tmp/other-note.md");
       |                     ^
    2843|       expect(r.err).not.toContain(own);
    2844|       expect(r.err).not.toContain(friction);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 126 passed | 3 skipped (131)
   Start at  13:54:38
   Duration  52.74s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-LzSSOU/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
