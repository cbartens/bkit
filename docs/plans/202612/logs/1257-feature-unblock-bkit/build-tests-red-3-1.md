Enforced: true
Red: 5
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch" | red | failure: expected '[bkit-worktrees] could not fetch orig…' to contain '[permissions.bkit]' |
| 12 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid}" | red | failure: design: expected 'feat/42-thing' to be '' // Object.is equality |
| 13 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk" | passed-accepted | passes; accepted by the tests step: parseWorktreeHolding in .bkit/core/engine/commands/workflow/runtime.ts:254 already skips stanzas marked prunable (landed in Task 9) |
| 13 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable" | red | failure: [bkit-worktrees] adopt mode: cannot switch detached-HEAD linked worktree to feat/42-thing (fatal: 'feat/42-thing' is already used by worktree at '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-host-QDZz0j/42-thing') : expected 7 to be +0 // Object.is equality |
| 14 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in" | red | failure: expected 'Remove legacy sandbox_mode (and any […' to match /all.*repos\|every.*repo\|workstation-w…/i |
| 14 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in" | red | failure: expected '[bkit-worktrees] git worktree add fai…' to match /all.*repos\|every.*repo\|workstation-w…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 88ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (127 tests | 4 failed) 30953ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 27ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 25ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 24ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 27ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 28ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 28ms
     ✓ refuses ["--workflow=build","--month=202610"] 24ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 24ms
     ✓ refuses outside a git repository 5ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 69ms
     ✓ adopts the main checkout even when called from a linked worktree 97ms
     ✓ design refuses to work in place on dev 46ms
     ✓ plan refuses to work in place on dev 49ms
     ✓ build refuses to work in place on dev 48ms
     ✓ ship refuses to work in place on dev 42ms
     ✓ build in place on main is refused 41ms
     ✓ design and plan in place on main are refused 81ms
     ✓ still adopts a cloud session branch whose upstream is main 79ms
     ✓ refuses a detached HEAD 47ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 454ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 114ms
     ✓ the adopted linked worktree holds the log directory 117ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 150ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 572ms
     ✓ says so when the adopted worktree has no hooks directory 269ms
     ✓ does not report a ~ hooks directory that exists 209ms
     ✓ names no package install for a missing hooks directory outside the checkout 215ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 219ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 290ms
     ✓ may debug in place on dev 160ms
     ✓ never in place on main 54ms
     ✓ refuses a detached HEAD before anything else 44ms
     ✓ adopts in place when the session is already on feat/{fid} 80ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 303ms
     ✓ debug in place on dev from a linked worktree records its own checkout 308ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 269ms
     ✓ a new run of the same FID rewrites startSha 446ms
     ✓ a resume of the same FID reuses the record 407ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 501ms
       ✓ drops a commit id that is not on the branch 518ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 501ms
       ✓ writes an empty commit list when the run has no run-commits row 517ms
       ✓ ignores a row from before the open run started 517ms
       ✓ restores the commits from the row on origin/dev when the handover landed 659ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 671ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 662ms
       ✓ ignores the row on origin/dev when the run there is closed 726ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 614ms
         ✓ wins over the row on origin/dev, which is then not needed 756ms
         ✓ wins over the row in the checkout's own log while the run is open 627ms
         ✓ still drops a commit id that is not on the branch 631ms
         ✓ is ignored and removed when the checkout's log shows the run closed 613ms
         ✓ is ignored when it was parked for another workflow 630ms
         ✓ is removed once the record is rebuilt 629ms
         ✓ is removed when the live record already stands for the open run 531ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 303ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 337ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 381ms
     ✓ a stale record without a lock is replaced 413ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 293ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1175ms
     ✓ names inherited commits and ship recovery in the refusal 235ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 284ms
     ✓ ship names a missing feat branch 95ms
     ✓ ship on dev refuses with the releases-stay-manual text 38ms
     ✓ refuses dev / main as the ship branch 42ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 270ms
     ✓ --issue is ship only 26ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 94ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 94ms
     ✓ fails with a fetch error when there is no origin to rebase onto 147ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 77ms
       ✓ checks no disk when there are no cleanup step files 146ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 140ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 139ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 86ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 61ms
     ✓ never commits an entry only the main checkout's copy list names 97ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 30ms
     ✓ resolves the same marker from inside the worktree 56ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 39ms
     ✓ leaves a worktree without the marker in place 59ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 139ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 79ms
     ✓ tells a caller inside the removed worktree where to cd 107ms
     ✓ fails with its own exit code when git cannot remove a marked path 73ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 279ms
       ✓ preserves staged-only mode during landed cleanup 280ms
       ✓ preserves staged-only type during landed cleanup 278ms
       ✓ preserves staged-only deletion during landed cleanup 274ms
       ✓ removes landed staged content when both index and working contents are on dev 315ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 316ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 525ms
         ✓ still refuses appended friction rows as uncommitted 286ms
         ✓ still refuses friction rows alone as uncommitted 239ms
         ✓ still refuses another dirty path as uncommitted 300ms
         ✓ still refuses an edited committed row as uncommitted 331ms
         ✓ still refuses a removed committed row as uncommitted 296ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 270ms
       ✓ deletes the proved local and remote branch at their landed tips 327ms
       ✓ retains the remote branch when origin refuses its conditional deletion 627ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 486ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 480ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 335ms
       ✓ still refuses as not-landed when a branch file differs from local dev 306ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 125ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 120ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 70ms
       ✓ refuses to delete dev (2) 23ms
       ✓ refuses to delete main (2) 24ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 34ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 105ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 271ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 119ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 67ms
     ✓ resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk 89ms
   ❯ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (11)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 471ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 89ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 73ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 149ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 217ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 345ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 76ms
     × addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 142ms
     × setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 245ms
     × setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 127ms
     × addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 75ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch
AssertionError: expected '[bkit-worktrees] could not fetch orig…' to contain '[permissions.bkit]'

- Expected
+ Received

- [permissions.bkit]
+ [bkit-worktrees] could not fetch origin dev: error: cannot open '.git/FETCH_HEAD': Permission denied
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1819:21
    1817|       const r = await setup(cwd, "build", "--worktrees");
    1818|       expect(r.code).toBe(EXIT_FETCH);
    1819|       expect(r.err).toContain("[permissions.bkit]");
       |                     ^
    1820|       expect(r.err).toContain('extends = ":workspace"');
    1821|       expect(r.err).toContain('".git" = "write"');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid}
AssertionError: design: expected 'feat/42-thing' to be '' // Object.is equality

- Expected
+ Received

+ feat/42-thing

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1849:61
    1847|       expect(r.code, workflow).toBe(EXIT_REFUSED);
    1848|       expect(r.err, workflow).toContain("unpushed dev");
    1849|       expect(git(wt, "branch", "--show-current"), workflow).toBe("");
       |                                                             ^
    1850|       expect(git(cwd, "branch", "--list", `feat/${FID}`), workflow).to…
    1851|       expect(fs.existsSync(worktreeDir(cwd, FID)), workflow).toBe(fals…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable
AssertionError: [bkit-worktrees] adopt mode: cannot switch detached-HEAD linked worktree to feat/42-thing (fatal: 'feat/42-thing' is already used by worktree at '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-host-QDZz0j/42-thing')
: expected 7 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 7

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1863:27
    1861|     const freshWt = hostDetachedWorktree(cwd, FID);
    1862|     const r = await setup(freshWt, "build", "--worktrees");
    1863|     expect(r.code, r.err).toBe(0);
       |                           ^
    1864|     expect(r.json).toMatchObject({
    1865|       mode: "adopted",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in
AssertionError: expected '[bkit-worktrees] git worktree add fai…' to match /all.*repos|every.*repo|workstation-w…/i

- Expected:
/all.*repos|every.*repo|workstation-wide|across all/i

+ Received:
"[bkit-worktrees] git worktree add failed: Preparing worktree (checking out 'feat/42-thing')
fatal: could not create leading directories of '.git/worktrees/42-thing': Permission denied
If you are running in Codex, `.git` is read-only under `sandbox_mode = \"workspace-write\"`.
Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from `~/.codex/config.toml` and add:
default_permissions = \"bkit\"
[permissions.bkit]
extends = \":workspace\"
network.enabled = true
[permissions.bkit.filesystem.\":workspace_roots\"]
\".git\" = \"write\"
\".git/hooks\" = \"read\"
Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.
"

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1882:21
    1880|       expect(r.code).toBe(EXIT_WORKTREE_ADD);
    1881|       expect(r.err).toContain("network.enabled = true");
    1882|       expect(r.err).toMatch(/all.*repos|every.*repo|workstation-wide|a…
       |                     ^
    1883|       expect(r.err).toContain(".codex/config.toml");
    1884|       expect(r.err).toContain("--profile");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 123 passed (127)
   Start at  19:16:55
   Duration  31.19s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-MKQCvX/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

Found 0 warnings and 0 errors.
Finished in 84ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (13 tests | 1 failed) 14ms
   ❯ host-permissions (13)
     ✓ detectHostPermissionAsks › reports local ask rules per host 2ms
     ✓ detectHostPermissionAsks › lists a local ask row and leaves it to the repo 1ms
     ✓ detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted 1ms
     ✓ detectUserHostSettings › reports user-level ask rules 1ms
     ✓ detectUserHostSettings › reports alignment-breaking user settings with the fix 1ms
     ✓ detectUserHostSettings › user-level findings are advisories, never blockers 1ms
     ✓ detectUserHostSettings › never writes a user-level file 1ms
     ✓ advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile 1ms
     ✓ advises when Codex config sets both sandbox_mode and default_permissions 1ms
     ✓ emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode 1ms
     ✓ emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access" 0ms
     ✓ advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat 0ms
     × advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in
AssertionError: expected 'Remove legacy sandbox_mode (and any […' to match /all.*repos|every.*repo|workstation-w…/i

- Expected:
/all.*repos|every.*repo|workstation-wide|across all/i

+ Received:
"Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-host-perms-user-NGea7V/BKIT_CODEX_USER_CONFIG.file and add default_permissions = \"bkit\" with [permissions.bkit] (extends = \":workspace\", network.enabled = true) and [permissions.bkit.filesystem.\":workspace_roots\"] (\".git\" = \"write\", \".git/hooks\" = \"read\"). Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file."

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:316:29
    314|     expect(finding).toBeDefined();
    315|     expect(finding?.action).toContain("network.enabled = true");
    316|     expect(finding?.action).toMatch(/all.*repos|every.*repo|workstatio…
       |                             ^
    317|     expect(finding?.action).toContain(".codex/config.toml");
    318|     expect(finding?.action).toContain("--profile");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 12 passed (13)
   Start at  19:17:27
   Duration  103ms (setup 42%, tests 39%, transform 10%, import 6%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-cWyXhk/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
