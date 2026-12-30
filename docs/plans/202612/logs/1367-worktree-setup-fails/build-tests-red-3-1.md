Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1367-worktree-setup-fails-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup removes its own node_modules and repeats the install without CI when pnpm has no terminal" | red | failure: expected [ …(2) ] to deeply equal [ …(2) ] |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup exits 5 when the repeated install fails too" | red | failure: expected [ …(2) ] to deeply equal [ …(2) ] |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install with a time limit repeats once inside the same limit" | red | failure: expected [ …(2) ] to deeply equal [ …(2) ] |
| 5 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when the worktree has no node_modules" | red | failure: expected [ …(2) ] to deeply equal [ Array(1) ] |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "setup does not repeat the install when node_modules is a link" | red | failure: expected '[bkit-worktrees] install not repeated…' to match /\blink\b\|symlink/i |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "removing node_modules keeps a file outside the worktree that a link inside it points to" | red | failure: expected [ …(2) ] to deeply equal [ …(2) ] |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.integration.test.ts` "an install does not repeat when node_modules cannot be removed" | red | failure: expected [ …(2) ] to deeply equal [ Array(1) ] |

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

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (124 tests | 7 failed) 103868ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 782ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 5328ms
   ❯ bkit worktrees setup — mint (create) (27)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 524ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 477ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 429ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 519ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 705ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 934ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 451ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 376ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 155ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 392ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 379ms
     ✓ design installs dependencies like build and debug 400ms
     ✓ plan installs dependencies like build and debug 401ms
     ✓ design stops on a failed install (5) 397ms
     ✓ plan stops on a failed install (5) 397ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 387ms
     ✓ tracks origin/feat/{fid} when only the remote has it 442ms
     ✓ fails without minting when origin cannot be reached 87ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 387ms
     × setup removes its own node_modules and repeats the install without CI when pnpm has no terminal 402ms
     × setup exits 5 when the repeated install fails too 394ms
     × an install with a time limit repeats once inside the same limit 5038ms
     ✓ reports a package manager that could not run (127) apart from a failed install 482ms
     × an install does not repeat when the worktree has no node_modules 257ms
     × setup does not repeat the install when node_modules is a link 421ms
     × removing node_modules keeps a file outside the worktree that a link inside it points to 251ms
     × an install does not repeat when node_modules cannot be removed 261ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 782ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1362ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1374ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1010ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1031ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1011ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1488ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1028ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 716ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 830ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 807ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 818ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1027ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1013ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 965ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1030ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1060ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1033ms
     ✓ build: a leftover in a path with a space is set aside 1095ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 925ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 917ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1112ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1065ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1025ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1125ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1044ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 794ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 845ms
     ✓ build: restoring a file over a fully saved directory succeeds 816ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 790ms
     ✓ build: saves an ignored submodule commit alone 1236ms
     ✓ build: saves an ignored submodule commit beside a source edit 1331ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1489ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1102ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1052ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 641ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 656ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 703ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 685ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 900ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 801ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 823ms
     ✓ build: honors a stable excludes file with different case in the config 832ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 722ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 989ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 924ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 881ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 775ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 763ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1125ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 829ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 831ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 743ms
     ✓ build: a submodule with a changed commit survives resume 1412ms
     ✓ build: a submodule with an inner edit survives resume 1255ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1013ms
     ✓ build: a staged edit outside the record never rides into the carry commit 968ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 908ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 882ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1163ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 180ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 878ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 900ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 822ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 946ms
     ✓ commits leftovers when a copy entry points outside the checkout 860ms
     ✓ never commits the entries setup copies in from the main checkout 855ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 881ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 426ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 407ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 444ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 452ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 443ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 425ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 645ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 738ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 887ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 426ms
     ✓ leaves a clean worktree's history alone 799ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 895ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1174ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1100ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1157ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1246ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1532ms
     ✓ does not mark a resumed worktree it did not create 526ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 526ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 464ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 152ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 137ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 136ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 383ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 507ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 675ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 482ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > setup removes its own node_modules and repeats the install without CI when pnpm has no terminal
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-oUmzI6/repo/.worktrees/42-thing install --frozen-lockfile CI=unset node_modules=absent",
-   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-oUmzI6/repo/.worktrees/42-thing install --frozen-lockfile CI=unset node_modules=absent",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-oUmzI6/repo/.worktrees/42-thing install --frozen-lockfile CI=true node_modules=present",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:609:40
    607|     stubPnpmRecordingCi(`${repeated()} && exit 0\nmkdir -p node_module…
    608|     const r = await setup(f.repo, "build", "--worktrees");
    609|     expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cl…
       |                                        ^
    610|     expect(r.code).toBe(0);
    611|     expect(r.json).toMatchObject({ mode: "created", installed: true });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > setup exits 5 when the repeated install fails too
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-2qEEfc/repo/.worktrees/42-thing install --frozen-lockfile CI=unset node_modules=absent",
-   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-2qEEfc/repo/.worktrees/42-thing install --frozen-lockfile CI=unset node_modules=absent",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-2qEEfc/repo/.worktrees/42-thing install --frozen-lockfile CI=true node_modules=present",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:626:40
    624|     expect(r.code).toBe(5);
    625|     expect(r.json).toMatchObject({ mode: "created", installed: false }…
    626|     expect(installCalls().split("\n")).toEqual([cleanCall(wtOf(f)), cl…
       |                                        ^
    627|     expect(r.err).toContain("ERR_PNPM_ABORTED_REMOVE_MODULES_DIR_NO_TT…
    628|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > an install with a time limit repeats once inside the same limit
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-limit-HWwzW7 install --frozen-lockfile CI=unset node_modules=absent",
-   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-limit-HWwzW7 install --frozen-lockfile CI=unset node_modules=absent",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-limit-HWwzW7 install --frozen-lockfile CI=true node_modules=present",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:640:40
    638|     const status = install(wt, () => {}, { timeoutMs: 5000 });
    639|     expect(status).toBe(124);
    640|     expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCa…
       |                                        ^
    641|     expect(process.env.CI).toBeUndefined();
    642|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > an install does not repeat when the worktree has no node_modules
AssertionError: expected [ …(2) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-bare-bGyTrS install --frozen-lockfile CI=unset node_modules=absent",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-bare-bGyTrS install --frozen-lockfile CI=true node_modules=absent",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:664:40
    662|     const logged: string[] = [];
    663|     const status = install(wt, (m) => logged.push(m));
    664|     expect(installCalls().split("\n")).toEqual([cleanCall(wt)]);
       |                                        ^
    665|     expect(status).toBe(1);
    666|     const notice = logged.filter((line) => /node_modules/.test(line)).…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > setup does not repeat the install when node_modules is a link
AssertionError: expected '[bkit-worktrees] install not repeated…' to match /\blink\b|symlink/i

- Expected:
/\blink\b|symlink/i

+ Received:
"[bkit-worktrees] install not repeated: /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-SuzgRL/repo/.worktrees/42-thing/node_modules points outside the worktree, and the repeat would empty folders there"

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:683:20
    681|       .filter((line) => /node_modules/.test(line))
    682|       .join("\n");
    683|     expect(notice).toMatch(/\blink\b|symlink/i);
       |                    ^
    684|     expect(fs.lstatSync(path.join(wtOf(f), "node_modules")).isSymbolic…
    685|     expect(fs.readFileSync(path.join(outside, "keep.txt"), "utf-8")).t…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > removing node_modules keeps a file outside the worktree that a link inside it points to
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-inner-m9yKrt install --frozen-lockfile CI=unset node_modules=absent",
-   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-inner-m9yKrt install --frozen-lockfile CI=unset node_modules=absent",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-inner-m9yKrt install --frozen-lockfile CI=true node_modules=present",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:707:40
    705|     );
    706|     const status = install(wt, () => {});
    707|     expect(installCalls().split("\n")).toEqual([cleanCall(wt), cleanCa…
       |                                        ^
    708|     expect(status).toBe(0);
    709|     expect(fs.readFileSync(file, "utf-8")).toBe("single\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.integration.test.ts > bkit worktrees setup — mint (create) > an install does not repeat when node_modules cannot be removed
AssertionError: expected [ …(2) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
    "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-stuck-xkbw8f install --frozen-lockfile CI=unset node_modules=absent",
+   "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-stuck-xkbw8f install --frozen-lockfile CI=true node_modules=present",
  ]

 ❯ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts:719:40
    717|     const logged: string[] = [];
    718|     const status = install(wt, (m) => logged.push(m));
    719|     expect(installCalls().split("\n")).toEqual([cleanCall(wt)]);
       |                                        ^
    720|     expect(status).toBe(1);
    721|     expect(logged.join("\n")).toContain("EPERM: operation not permitte…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 117 passed (124)
   Start at  07:28:39
   Duration  104.19s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-XfyZ3T/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
