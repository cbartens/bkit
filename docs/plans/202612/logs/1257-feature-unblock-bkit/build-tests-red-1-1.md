Enforced: true
Red: 11
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees" | red | failure: resolveFeatureWorktree is not a function |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch" | red | failure: resolveFeatureWorktree is not a function |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap" | red | failure: design: expected 4 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup refuses to adopt a dirty detached-HEAD linked worktree" | red | failure: expected 4 to be 7 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git" | red | failure: expected '[bkit-worktrees] git worktree add fai…' to contain '[permissions.bkit]' |
| 2 | `.bkit/core/engine/commands/workflow/runtime.test.ts` "runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees" | red | failure: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be '/private/var/folders/td/lj74ml2d0jz3t…' // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/locks.test.ts` "liveReason reads status.jsonl from a registered linked worktree outside .worktrees" | red | failure: expected +0 to be 8 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState aborts an in-progress rebase in a registered linked worktree outside .worktrees" | red | failure: expected false to be true // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/branches.test.ts` "land detects uncommitted work in a registered linked worktree outside .worktrees" | red | failure: expected { shape: 'local', …(8) } to match object { worktree: { removed: false, …(1) } } (13 matching properties omitted from actual) |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile" | red | failure: expected undefined to be defined |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advises when Codex config sets both sandbox_mode and default_permissions" | red | failure: expected undefined to be defined |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode" | passed-accepted | passes; accepted by the tests step: alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns [] |
| 4 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access"" | passed-accepted | passes; accepted by the tests step: alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts does not emit any Codex sandbox advisory yet, so detectUserHostSettings returns [] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 127ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (118 tests | 5 failed) 39245ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 26ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 23ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 23ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 23ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 23ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 28ms
     ✓ refuses ["--workflow=build","--month=202610"] 23ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 22ms
     ✓ refuses outside a git repository 4ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 73ms
     ✓ adopts the main checkout even when called from a linked worktree 94ms
     ✓ design refuses to work in place on dev 46ms
     ✓ plan refuses to work in place on dev 47ms
     ✓ build refuses to work in place on dev 45ms
     ✓ ship refuses to work in place on dev 42ms
     ✓ build in place on main is refused 41ms
     ✓ design and plan in place on main are refused 84ms
     ✓ still adopts a cloud session branch whose upstream is main 71ms
     ✓ refuses a detached HEAD 45ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 418ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 112ms
     ✓ the adopted linked worktree holds the log directory 103ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 122ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 533ms
     ✓ says so when the adopted worktree has no hooks directory 245ms
     ✓ does not report a ~ hooks directory that exists 188ms
     ✓ names no package install for a missing hooks directory outside the checkout 181ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 196ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 256ms
     ✓ may debug in place on dev 134ms
     ✓ never in place on main 38ms
     ✓ refuses a detached HEAD before anything else 48ms
     ✓ adopts in place when the session is already on feat/{fid} 76ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 280ms
     ✓ debug in place on dev from a linked worktree records its own checkout 299ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 263ms
     ✓ a new run of the same FID rewrites startSha 418ms
     ✓ a resume of the same FID reuses the record 394ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 488ms
       ✓ drops a commit id that is not on the branch 540ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 780ms
       ✓ writes an empty commit list when the run has no run-commits row 1301ms
       ✓ ignores a row from before the open run started 1135ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1195ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1425ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1145ms
       ✓ ignores the row on origin/dev when the run there is closed 969ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 902ms
         ✓ wins over the row on origin/dev, which is then not needed 951ms
         ✓ wins over the row in the checkout's own log while the run is open 761ms
         ✓ still drops a commit id that is not on the branch 820ms
         ✓ is ignored and removed when the checkout's log shows the run closed 791ms
         ✓ is ignored when it was parked for another workflow 858ms
         ✓ is removed once the record is rebuilt 1201ms
         ✓ is removed when the live record already stands for the open run 1170ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 614ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 599ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 765ms
     ✓ a stale record without a lock is replaced 640ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 420ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1409ms
     ✓ names inherited commits and ship recovery in the refusal 329ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 392ms
     ✓ ship names a missing feat branch 116ms
     ✓ ship on dev refuses with the releases-stay-manual text 46ms
     ✓ refuses dev / main as the ship branch 50ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 309ms
     ✓ --issue is ship only 33ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 118ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 86ms
     ✓ fails with a fetch error when there is no origin to rebase onto 129ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 85ms
       ✓ checks no disk when there are no cleanup step files 132ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 148ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 140ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 100ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 70ms
     ✓ never commits an entry only the main checkout's copy list names 111ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 35ms
     ✓ resolves the same marker from inside the worktree 62ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 45ms
     ✓ leaves a worktree without the marker in place 63ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 137ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 88ms
     ✓ tells a caller inside the removed worktree where to cd 109ms
     ✓ fails with its own exit code when git cannot remove a marked path 79ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 305ms
       ✓ preserves staged-only mode during landed cleanup 300ms
       ✓ preserves staged-only type during landed cleanup 308ms
       ✓ preserves staged-only deletion during landed cleanup 310ms
       ✓ removes landed staged content when both index and working contents are on dev 338ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 350ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 596ms
         ✓ still refuses appended friction rows as uncommitted 339ms
         ✓ still refuses friction rows alone as uncommitted 286ms
         ✓ still refuses another dirty path as uncommitted 374ms
         ✓ still refuses an edited committed row as uncommitted 460ms
         ✓ still refuses a removed committed row as uncommitted 525ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 563ms
       ✓ deletes the proved local and remote branch at their landed tips 551ms
       ✓ retains the remote branch when origin refuses its conditional deletion 765ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 691ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 709ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 525ms
       ✓ still refuses as not-landed when a branch file differs from local dev 504ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 207ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 193ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 106ms
       ✓ refuses to delete dev (2) 36ms
       ✓ refuses to delete main (2) 35ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 52ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 163ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 324ms
   ❯ resolveFeatureWorktree (2)
     × resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 62ms
     × resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 31ms
   ❯ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (3)
     × setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 94ms
     × setup refuses to adopt a dirty detached-HEAD linked worktree 92ms
     × addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 74ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > resolveFeatureWorktree > resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees
TypeError: resolveFeatureWorktree is not a function
 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1656:12
    1654|     const cwd = repo("dev");
    1655|     const wt = hostWorktree(cwd, FID);
    1656|     expect(resolveFeatureWorktree(cwd, FID)).toBe(wt);
       |            ^
    1657|     expect(resolveFeatureWorktree(cwd, FID)).not.toBe(worktreeDir(cwd,…
    1658|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > resolveFeatureWorktree > resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch
TypeError: resolveFeatureWorktree is not a function
 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1662:12
    1660|   it("resolveFeatureWorktree falls back to .worktrees/{fid} when no li…
    1661|     const cwd = repo("dev");
    1662|     expect(resolveFeatureWorktree(cwd, FID)).toBe(worktreeDir(cwd, FID…
       |            ^
    1663|
    1664|     git(cwd, "switch", "-q", "-c", `feat/${FID}`);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap
AssertionError: design: expected 4 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 4

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1677:32
    1675|       const wt = hostDetachedWorktree(cwd, FID);
    1676|       const r = await setup(wt, workflow, "--worktrees");
    1677|       expect(r.code, workflow).toBe(0);
       |                                ^
    1678|       expect(r.json, workflow).toMatchObject({
    1679|         mode: "adopted",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup refuses to adopt a dirty detached-HEAD linked worktree
AssertionError: expected 4 to be 7 // Object.is equality

- Expected
+ Received

- 7
+ 4

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1696:20
    1694|     fs.writeFileSync(path.join(wt, "dirty.txt"), "uncommitted\n");
    1695|     const r = await setup(wt, "build", "--worktrees");
    1696|     expect(r.code).toBe(EXIT_REFUSED);
       |                    ^
    1697|     expect(git(wt, "branch", "--show-current")).toBe("");
    1698|     expect(fs.existsSync(path.join(cwd, ".worktrees", FID))).toBe(fals…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git
AssertionError: expected '[bkit-worktrees] git worktree add fai…' to contain '[permissions.bkit]'

- Expected
+ Received

- [permissions.bkit]
+ [bkit-worktrees] git worktree add failed: Preparing worktree (checking out 'feat/42-thing')
+ fatal: could not create leading directories of '.git/worktrees/42-thing': Permission denied
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1709:21
    1707|       const r = await setup(cwd, "build", "--worktrees");
    1708|       expect(r.code).toBe(EXIT_WORKTREE_ADD);
    1709|       expect(r.err).toContain("[permissions.bkit]");
       |                     ^
    1710|       expect(r.err).toContain('extends = ":workspace"');
    1711|       expect(r.err).toContain('".git" = "write"');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 113 passed (118)
   Start at  10:56:24
   Duration  39.50s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wwO9zC/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/runtime.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/runtime.test.ts

Found 0 warnings and 0 errors.
Finished in 155ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/runtime.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/runtime.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/runtime.test.ts (51 tests | 1 failed) 2790ms
   ✓ normFlag (11)
     ✓ "true" -> true 18ms
     ✓ "1" -> true 18ms
     ✓ "YES" -> true 17ms
     ✓ undefined -> false 16ms
     ✓ "" -> false 14ms
     ✓ "False" -> false 14ms
     ✓ "0" -> false 19ms
     ✓ "NO" -> false 21ms
     ✓ "no" -> false 18ms
     ✓ "yes" -> true 19ms
     ✓ "banana" -> ambiguous 17ms
   ❯ bkit runtime detect — the table (18)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 265ms
     ✓ GITHUB_ACTIONS=true -> GITHUB_ACTION, fully capable 70ms
     ✓ CI=true -> GITHUB_ACTION 67ms
     ✓ CLAUDE_CODE_REMOTE=true -> CLOUD_CLAUDE, neither capability 72ms
     ✓ explicit falsy primitives (GITHUB_ACTIONS=false, CI=false) mean absence -> LOCAL 86ms
     ✓ a primitive neither truthy nor falsy (CI=banana) -> UNKNOWN, least-capable, loud 72ms
     ✓ the .bkit/.runtime-cursor marker -> CLOUD_CURSOR with GITHUB_ACTION-equivalent capability 66ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 158ms
     ✓ classifyAt reads the marker from the main checkout inside a linked worktree 122ms
     ✓ classifyAt outside a git repo reads the marker under the folder itself 40ms
     ✓ BKIT_RUNTIME overrides every primitive; an invalid value falls to UNKNOWN, loudly 86ms
     ✓ LOCAL -> runtimeHeadless=false 65ms
     ✓ CLOUD_CLAUDE -> runtimeHeadless=false 67ms
     ✓ GITHUB_ACTION -> runtimeHeadless=true 69ms
     ✓ CLOUD_CURSOR -> runtimeHeadless=false 66ms
     ✓ UNKNOWN -> runtimeHeadless=false 66ms
     ✓ the marker outranks CLAUDE_CODE_REMOTE; BKIT_RUNTIME outranks the marker 75ms
     × runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 129ms
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 65ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 66ms
     ✓ gh not on PATH -> exit 127, 'gh not found on PATH' 32ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 61ms
     ✓ worktrees not allowed (cloud) -> adopts the repo root 57ms
     ✓ a missing --fid is a usage error (exit 2), distinct from a least-capable answer 16ms
     ✓ outside a git repo is a usage error 22ms
     ✓ re-derives per call: one run's answer does not leak into the next 72ms
   ✓ bkit runtime row (6)
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 62ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 63ms
     ✓ fails closed (exit 2, nothing on stdout) when --workflow is empty or missing 17ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 63ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 83ms
     ✓ --file into a missing directory is refused, not created 69ms
   ✓ bkit runtime assert (8)
     ✓ an explicit false (least-capable) resolution passes and reads back 33ms
     ✓ derives runtimeHeadless from the row's runtime; the row never stores it 25ms
     ✓ reads the LATEST row, optionally for one workflow 25ms
     ✓ no runtime-resolved row -> exit 4, loudly 23ms
     ✓ an empty runtime -> exit 5, naming the unresolved field 25ms
     ✓ a string boolean -> exit 5, naming the unresolved field 26ms
     ✓ a missing flag -> exit 5, naming the unresolved field 23ms
     ✓ a missing or malformed status file -> exit 3 24ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runtime.test.ts > bkit runtime detect — the table > runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees
AssertionError: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be '/private/var/folders/td/lj74ml2d0jz3t…' // Object.is equality

Expected: "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-runtime-outside-Uod1oM/42-x"
Received: "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-runtime-vHHJAl/.worktrees/42-x"

 ❯ .bkit/core/engine/commands/workflow/runtime.test.ts:230:40
    228|     const fromRoot = await detect();
    229|     expect(fromRoot.code).toBe(0);
    230|     expect(fromRoot.json.worktreePath).toBe(expected);
       |                                        ^
    231|     const fromWt = await run(["detect", "--fid=42-x"], expected);
    232|     expect(fromWt.code).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 50 passed (51)
   Start at  10:57:05
   Duration  2.98s (tests 97%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-VLGxDs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/locks.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/locks.test.ts

Found 0 warnings and 0 errors.
Finished in 150ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/locks.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/locks.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests | 1 failed) 2799ms
   ✓ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 154ms
     ✓ bounds acquisition and preserves unverifiable owners 113ms
     ✓ reclaims only a proven dead matching process identity 291ms
     ✓ releases only its delivery token on every exit 171ms
   ✓ bkit locks acquire --kind=workflow — month bucket (5)
     ✓ takes the feature's existing bucket 61ms
     ✓ ignores other features' buckets, even one sharing the issue digits 59ms
     ✓ refuses a feature split across two buckets and takes no lock 60ms
     ✓ a new feature takes this UTC month, not the local one 62ms
     ✓ --month is used as given 73ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ refuses while the holder's run stepped in the last 30 minutes 68ms
     ✓ a taken lock prints route go and an empty message 62ms
     ✓ a live holder prints route stop and a message naming the holder 58ms
     ✓ a taken lock prints heldBy null 66ms
     ✓ reclaims an IN_PROGRESS run idle 30+ minutes 70ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 128ms
     ✓ reclaims a fresh lock over a finished run: the lock file's age is not checked 69ms
     ✓ reclaims a fresh lock over an IN_PROGRESS run idle 30+ minutes 66ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 133ms
     ✓ reads the feature worktree's status copy before the main checkout's 80ms
   ✓ bkit locks acquire --kind=workflow — ship (1)
     ✓ takes the lock in the main checkout, from the worktree being shipped too 128ms
   ✓ bkit locks acquire — kinds (1)
     ✓ knows only the workflow kind 58ms
   ❯ bkit locks release (7)
     ✓ removes its own lock, by token or by workflow and fid 138ms
     ✓ leaves another owner's lock in place: other workflow, or other token 75ms
     ✓ releases an old-format lock line by workflow name 77ms
     ✓ a missing lock is already released 74ms
     ✓ locks release removes the FID shared-checkout record 133ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 183ms
     × liveReason reads status.jsonl from a registered linked worktree outside .worktrees 87ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/locks.test.ts > bkit locks release > liveReason reads status.jsonl from a registered linked worktree outside .worktrees
AssertionError: expected +0 to be 8 // Object.is equality

- Expected
+ Received

- 8
+ 0

 ❯ .bkit/core/engine/commands/workflow/locks.test.ts:523:20
    521|     writeStatus(wt, "202610", [started("build", 5 * MIN), step("build"…
    522|     const r = await run(cwd, acquire("--month=202610"));
    523|     expect(r.code).toBe(EXIT_LOCK_BUSY);
       |                    ^
    524|   });
    525| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 27 passed (28)
   Start at  10:57:09
   Duration  3.11s (tests 94%, import 2%, transform 2%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-oOZ7Zp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 159ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (269 tests | 1 failed) 196811ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 201ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1663ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 560ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 914ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 357ms
     ✓ writes no limits for a workflow with no ask point 376ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 480ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 366ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 729ms
       ✓ a new run in the same chat gets its own session row 423ms
       ✓ names the host with no session field when the host sets no chat-id variable 375ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 681ms
       ✓ workflows start writes a session row with platform unknown when no host is found 633ms
       ✓ a run resumed in another host gets a second session row naming that host 835ms
     ✓ opens the next run after a finished one, and after another workflow's run 251ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 314ms
     ✓ design / plan / build / debug book in the current worktree 243ms
     ✓ refuses when the lock is live, writing no row 116ms
     ✓ --lock-held checks the lock is ours 229ms
     ✓ rejects an unknown workflow 98ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 213ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 365ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 205ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 192ms
     ✓ an OPEN decision of an earlier run never resurfaces 237ms
     ✓ an OPEN decision mid-build prints its header fields 192ms
     ✓ openDecision carries the Gate header 176ms
     ✓ openDecision carries the Source changed header 167ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 151ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 312ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 172ms
     ✓ openDecision gate is null without the header 154ms
     ✓ openDecision gate ignores a Gate line below the header 155ms
     ✓ reads Test attempt from a tests pause 209ms
   ❯ bkit workflows fail (53)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 963ms
     ✓ workflows fail before the lock keeps the waiting next label 107ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 138ms
     ✓ merged ship failure preserves label order while replacing stale next labels 158ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 261ms
     ✓ writes no row when status.jsonl does not exist 170ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 165ms
     ✓ aborts a rebase only when one is in progress 334ms
     × failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 280ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 243ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 266ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 161ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 563ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 153ms
     ✓ --max-exceeded says a handover is due without any sentinel 134ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 149ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 178ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 175ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 83ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 84ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 85ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 93ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 84ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 133ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 135ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 132ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 155ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 130ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 110ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 147ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 130ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 530ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 549ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 284ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 309ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 291ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 237ms
     ✓ skips an error file in the log folder that is a directory 219ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 201ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 176ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 164ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 79ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 87ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 87ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 91ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 76ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 86ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 75ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 90ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 132ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 91ms
     ✓ bkit workflows fail treats an empty --next-step as absent 77ms
     ✓ a debug run in SOAK mode always needs a handover 88ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 239ms
       ✓ counts subagents of an earlier chat the run's session rows name 213ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 239ms
       ✓ records no context block, and still closes, outside a Claude Code session 212ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 240ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 246ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 266ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 357ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 495ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 345ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 331ms
     ✓ records ending held and publish false on the workflow-done row 325ms
     ✓ defaults the close row to ending done 298ms
     ✓ refuses an unknown ending 106ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 321ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 295ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 319ms
     ✓ always writes the telemetry, whatever the runtime 282ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 203ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 250ms
     ✓ an unwritable stats path is logged and never fails the close 235ms
     ✓ appends the completeness row before the workflow-done row 271ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 253ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 258ms
     ✓ writes one completeness row per close 823ms
     ✓ leaves out the previous run's rows that share a second with this run's start 1013ms
     ✓ still closes when the completeness check throws 1062ms
     ✓ still closes when the completeness row write throws 1070ms
     ✓ refuses without status.jsonl and writes nothing 288ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1206ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1418ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 739ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 835ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1113ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1035ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1103ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 978ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1272ms
     ✓ --record-step writes the close step's row before workflow-done 827ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 786ms
     ✓ --number without --outbox is a usage error 664ms
     ✓ --flush is ship only 234ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 862ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 698ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 556ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 566ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 382ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 201ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 164ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1050ms
     ✓ --flush with nothing to record commits and pushes nothing 481ms
     ✓ --flush carries the named worktree's logs into the dev commit 877ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1054ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1320ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1346ms
     ✓ closePr titles the PR by the record it carries 1110ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11877ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1334ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1446ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 750ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 929ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 954ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 959ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 837ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1359ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12391ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 820ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 769ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1560ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1294ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 938ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 909ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 845ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 879ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 768ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 870ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 965ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1692ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1582ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1597ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 961ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 912ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1898ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1394ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1719ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 501ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 358ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 476ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 479ms
       ✓ --ref, no push → route stop, no message 275ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 415ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1290ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1554ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1270ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1540ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1269ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1530ms
     ✓ --push on dev never carries a row whose references name another feature 1253ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1138ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2230ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1182ms
     ✓ --push commits in the named worktree, not the checkout it runs from 608ms
     ✓ rejects --push with --flush, and --flush outside ship 111ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1829ms
     ✓ preserves unlanded file deletions and ledger additions on close 3611ms
     ✓ preserves dirty work and uncertain branch evidence during close 3380ms
     ✓ preserves a local feature ref changed after its cleanup proof 3429ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1942ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1415ms
     ✓ a close that landed releases the lock 1744ms
     ✓ removes the worktree before it releases the lock 1710ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2491ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13409ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3622ms
       ✓ closePr refuses when the PR base is unknown 1953ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1591ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 122ms
     ✓ exits 12 when there is no versioned draft 121ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 175ms
     ✓ stamps the anchor from the runtime-resolved base commit 167ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 228ms
     ✓ promote copies the plan only 131ms
     ✓ rejects a workflow other than design or plan 126ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 234ms
     ✓ names the branch, not the remote-tracking ref, in each URL 222ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 556ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 291ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 258ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 209ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 682ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 318ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 904ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 355ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 371ms
     ✓ a second run's record does not let this FID's close commit 402ms
     ✓ record is present after workflows close and before the push 806ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1641ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1771ms
       ✓ a run closed by workflow-failed keeps no parked copy 1723ms
       ✓ a run closed by workflow-done keeps no parked copy 1677ms
       ✓ a FAILED run gets no row 1654ms
       ✓ a DONE run gets no row 1653ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1471ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 152ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 154ms
     ✓ a run with no issue holds the prompt alone 156ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 328ms
     ✓ --plan is appended when the file exists and skipped when it does not 239ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 336ms
     ✓ a missing prompt file exits 13 165ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 196ms
     ✓ a grill file that was never appended is appended once, after a blank line 155ms
     ✓ a workflow with no grill file writes exactly the sections 164ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 613ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 532ms
     ✓ puts each --line after the summary, in flag order 544ms
     ✓ refuses --final-return without --summary-file 135ms
     ✓ --summary prints the file and keeps a copy in --outbox 726ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 637ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 123ms
     ✓ a missing summary file exits 13 before anything is written 122ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 159ms
     ✓ a folder outside the outbox sessions folder is kept 155ms
     ✓ without --session-dir prints no sessionRemoved 130ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 40ms
     ✓ lists ship-failure rows from a run started before their removal 15ms
     ✓ counts an assumed item in an engine file once 32ms
     ✓ summary is FAIL when a plan task is not done 15ms
     ✓ summary is CONCERNS when a deferral was written 15ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 16ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 19ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 19ms
     ✓ summary recommends /bkit-debug on FAIL 27ms
     ✓ summary reports the last attempt 16ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 14ms
     ✓ a design summary carries the organised design's open questions 16ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 16ms
     ✓ ship rolls up choice rows written after a resumed ship run started 16ms
     ✓ refuses a status file with no run of the workflow, and a missing one 9ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 256ms
     ✓ a resumed start with another session keeps the run's first link 367ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 291ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > failState aborts an in-progress rebase in a registered linked worktree outside .worktrees
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1063:34
    1061|     const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--to…
    1062|     expect(r.code).toBe(0);
    1063|     expect(r.json.rebaseAborted).toBe(true);
       |                                  ^
    1064|     expect(rebaseInProgress(wtGitDir)).toBe(false);
    1065|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 268 passed (269)
   Start at  10:57:14
   Duration  197.21s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jYQ6p0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

Found 0 warnings and 0 errors.
Finished in 357ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (333 tests | 1 failed) 272397ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 372ms
     ✓ rejects missing explicit and ambiguous existing branch selections 350ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 4ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 2ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 1ms
     ✓ refuses src.txt 1ms
     ✓ refuses package.json 1ms
     ✓ refuses .bkit/config.json 1ms
     ✓ refuses docs/testing.md 1ms
     ✓ refuses docs/plans/202608/234-plan.md 1ms
     ✓ refuses apps/web/data.jsonl 1ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 1ms
     ✓ refuses packages/a/Cargo.lock 1ms
     ✓ classifies only the feature's own plan files as the plan-log shape 1ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 103ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 568ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 569ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 427ms
     ✓ a refused --continue carries git's own reason 496ms
     ✓ --file records nothing for a refused rebase 381ms
     ✓ refuses a code conflict and aborts the rebase on the spot 416ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 450ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 487ms
     ✓ produces byte-identical output to merge=union 911ms
     ✓ restores a trailing newline so the next append starts on its own line 450ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 460ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 623ms
     ✓ refuses a union that leaves a line which is not JSON 359ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 523ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 568ms
     ✓ refuses a lockfile whose regenerate command fails 503ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 774ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 710ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 725ms
     ✓ refuses and aborts when both sides changed the hand-written region 457ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 554ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 622ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 731ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 410ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 505ms
     ✓ refuses and aborts when a side deleted the install record 378ms
     ✓ refuses a conflicted doc the repo's script does not list 365ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 346ms
     ✓ removes a stale sentinel when the rebase succeeds 494ms
     ✓ exits 4 when no rebase is in progress 144ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 676ms
     ✓ resolves a conflict in each of two replayed commits across rounds 569ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 553ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 760ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 620ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 641ms
     ✓ refuses another feature's plan log and names the rule in the reason 384ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 371ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 587ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 703ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 455ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 774ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 745ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 652ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 371ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 521ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 478ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 609ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 696ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 22ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 65ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 55ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 21ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 20ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 39ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 36ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 39ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 40ms
     ✓ fails closed on an empty --base-sha and writes nothing 1ms
     ✓ fails closed on a missing file 1ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 37ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 1ms
     ✓ stampAnchor: two blocks (both removed) 1ms
     ✓ stampAnchor: close on the line after open (body line kept) 1ms
     ✓ stampAnchor: inline lookalike marker is not a block 1ms
     ✓ stampAnchor: empty field block 1ms
   ✓ branches anchor-read (19)
     ✓ round-trips every field 37ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 2ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 1ms
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 307ms
       ✓ skips (12) with no anchor 325ms
       ✓ skips (12) when the base is unreachable in this clone 340ms
       ✓ skips (12) when nothing landed since the base 313ms
       ✓ runs (0) with the landed path count once dev moved 619ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 326ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 449ms
         ✓ compares with origin/dev when local dev is behind it 663ms
         ✓ names the ref it skipped on when local dev and origin/dev match 412ms
         ✓ errors (2) when --against is given as well 371ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 1ms
     ✓ readAnchor: an empty field reads as the empty string 1ms
     ✓ readAnchor: an empty file has no fields 1ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 672ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 414ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 527ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 640ms
     ✓ runs exactly one git push 738ms
     ✓ --set-upstream records the upstream 463ms
     ✓ refuses with no branch checked out 408ms
     ✓ --mode=dev refuses a feature checkout 351ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 899ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1419ms
     ✓ --require-ci pushes as-is when dev has not moved 564ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1006ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1447ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 354ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 372ms
     ✓ --mode=abort pushes when the branch has no open PR 476ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 362ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 342ms
     ✓ --open-pr carries the MCP answer and skips gh 444ms
     ✓ --mode=abort on dev pushes plainly without probing 426ms
     ✓ rejects an unknown mode 309ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1268ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 693ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 787ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1640ms
     ✓ skip-ci HEAD on the replay is refused 523ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1450ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1790ms
     ✓ a level local dev is a plain push, recording nothing extra 677ms
     ✓ a record with no commits pushes nothing 512ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 413ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 765ms
     ✓ a rewritten branch is refused, never forced 522ms
     ✓ refuses dev and main with exit 21 and pushes nothing 412ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 918ms
     ✓ refuses a detached HEAD (exit 5) 340ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 655ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 625ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 840ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 864ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 389ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 786ms
     ✓ an up-to-date branch is a no-op 571ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 952ms
     ✓ a fetch that fails exits 10 461ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 546ms
     ✓ scan-diff still reports a new skip when its test … 505ms
     ✓ scan-diff reports a skip moved onto a different t… 472ms
     ✓ scan-diff does not cancel a skip moved between am… 497ms
     ✓ scan-diff does not spend an unchanged duplicate t… 461ms
     ✓ scan-diff recognizes a renamed test file 468ms
     ✓ scan-diff recognizes a suite moved into a differe… 472ms
     ✓ scan-diff does not let unrelated additions hide a… 495ms
     ✓ scan-diff attributes deletion to its old test ins… 453ms
     ✓ scan-diff consumes each moved assertion once and … 505ms
     ✓ scan-diff does not match identical assertions fro… 516ms
     ✓ scan-diff does not match the same leaf test name … 500ms
     ✓ scan-diff does not match a same-named test with d… 473ms
     ✓ scan-diff does not match a same-named test with c… 487ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 498ms
     ✓ --paths with no match exits 1 458ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 390ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 677ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 655ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 461ms
     ✓ --marker reads a diff over 1 MiB 495ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 554ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 528ms
     ✓ scan-diff finds an added skip 507ms
     ✓ scan-diff ignores a skip predating the base 530ms
     ✓ scan-diff reports a disabled test with its line 584ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 527ms
     ✓ scan-diff ignores a removed comment in a test file 559ms
     ✓ scan-diff ignores an assertion moved within the file 538ms
     ✓ scan-diff still reports a removed assertion 508ms
     ✓ scan-diff reports an assertion re-added only outside the test file 471ms
     ✓ scan-diff finds an added pytest mark skip 535ms
     ✓ scan-diff finds an added unittest skip 475ms
     ✓ scan-diff finds an added bare skip call 487ms
     ✓ scan-diff ignores a quoted skip in a documentation file 505ms
     ✓ scan-diff ignores a marker literal in a non-test source file 470ms
     ✓ scan-diff ignores an assertion whose expectation changed 475ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 465ms
     ✓ scan-diff reports a deleted test file 473ms
     ✓ scan-diff never opens a symlinked test file's outside target 3ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 415ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 821ms
     ✓ a title that already carries the marker is left alone 656ms
     ✓ with no open PR: pushes the marker commit and edits no title 697ms
     ✓ a re-run is deduped: no second marker commit 853ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 949ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 376ms
     ✓ --title-set skips gh entirely 659ms
     ✓ refuses dev and main (exit 21) 382ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1358ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2206ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1079ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2212ms
     ✓ continues only the explicitly recorded target through the public merge command 1898ms
     ✓ fetches the unseen feature head before classifying the base 1126ms
     ✓ fast forwards the feature before either base path is chosen 2335ms
     ✓ merges divergent feature tips without rebasing either side 1758ms
     ✓ continues the feature merge before starting a dev merge 3038ms
     ✓ publishes local code with a CI running head before bookkeeping 3209ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4829ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3192ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2499ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1703ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2913ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1627ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1821ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2829ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1695ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1740ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1054ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1016ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 550ms
     ✓ Path B once dev moved; --head checks a given commit 829ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 850ms
     ✓ --merge-docs merges dev when docs/ is behind 955ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 956ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1343ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1362ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1197ms
     ✓ --merge-docs skips an empty bkit:generate script 970ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 844ms
     ✓ --merge-docs never merges on dev itself 797ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1102ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1149ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 976ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1061ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 590ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1506ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1250ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1805ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1244ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1420ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1841ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1262ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2244ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1351ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 676ms
     ✓ exits 10 when the fetch fails 588ms
     ✓ refuses --merge-docs with --head, and an unknown --head 642ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1596ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1516ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1323ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1328ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1385ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1599ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 797ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 692ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4314ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1299ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1198ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1441ms
     ✓ a failed install stops ship (16) 1173ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1242ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1260ms
     ✓ exits 10 when the fetch fails 1008ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 804ms
     ✓ preserves unlanded file type changes in the shared landed comparison 689ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1431ms
     ✓ names only the file whose branch version never reached dev 1472ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1571ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1953ms
     ✓ a path under a directory named : that dev never touched is not reported landed 736ms
   ❯ branches land (29)
     ✓ refuses a workflow other than design or plan 451ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 764ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3275ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2750ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2328ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2522ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4215ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5715ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1013ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1142ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1323ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2402ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2458ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1423ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6149ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1806ms
     × land detects uncommitted work in a registered linked worktree outside .worktrees 1887ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1578ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1401ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 788ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3472ms
     ✓ land removes the worktree when only the copied .env is untracked 2600ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2089ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1880ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3007ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2728ms
     ✓ landPr refuses a main-based PR without retrying 588ms
     ✓ landPr refuses when the PR base is unknown 613ms
     ✓ PR not open (closed): stops (17) at once, no retry 806ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 845ms
     ✓ --attempt names the merge round in a fix commit 891ms
     ✓ commits a rewritten and a deleted tracked file 834ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 700ms
     ✓ reports undeclared and runs nothing with no scripts 494ms
     ✓ reports undeclared and runs nothing with an empty script 491ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 599ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 705ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 476ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 662ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 613ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 551ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 472ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1058ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 245ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 302ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches land > land detects uncommitted work in a registered linked worktree outside .worktrees
AssertionError: expected { shape: 'local', …(8) } to match object { worktree: { removed: false, …(1) } }
(13 matching properties omitted from actual)

- Expected
+ Received

  {
    "worktree": {
-     "reason": "uncommitted",
+     "reason": "absent",
      "removed": false,
    },
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:5028:20
    5026|     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    5027|     expect(r.code).toBe(0);
    5028|     expect(r.json).toMatchObject({ worktree: { removed: false, reason:…
       |                    ^
    5029|     expect(r.err).toContain("holds work that was never committed");
    5030|     expect(r.err).toContain(realWt);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 332 passed (333)
   Start at  11:00:33
   Duration  273.06s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-zN5QWK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

Found 0 warnings and 0 errors.
Finished in 133ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (11 tests | 2 failed) 18ms
   ❯ host-permissions (11)
     ✓ detectHostPermissionAsks › reports local ask rules per host 3ms
     ✓ detectHostPermissionAsks › lists a local ask row and leaves it to the repo 2ms
     ✓ detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted 1ms
     ✓ detectUserHostSettings › reports user-level ask rules 1ms
     ✓ detectUserHostSettings › reports alignment-breaking user settings with the fix 1ms
     ✓ detectUserHostSettings › user-level findings are advisories, never blockers 2ms
     ✓ detectUserHostSettings › never writes a user-level file 1ms
     × advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile 3ms
     × advises when Codex config sets both sandbox_mode and default_permissions 1ms
     ✓ emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode 1ms
     ✓ emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access" 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:218:21
    216|     const finding = findings.find((f) => f.detect.includes("sandbox_mo…
    217|
    218|     expect(finding).toBeDefined();
       |                     ^
    219|     expect(finding?.severity).toBe("advisory");
    220|     expect(finding?.detect).toContain(file);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > advises when Codex config sets both sandbox_mode and default_permissions
AssertionError: expected undefined to be defined
 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:252:21
    250|     const finding = findings.find((f) => f.detect.includes("default_pe…
    251|
    252|     expect(finding).toBeDefined();
       |                     ^
    253|     expect(finding?.severity).toBe("advisory");
    254|     expect(finding?.detect).toContain(file);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 9 passed (11)
   Start at  11:05:57
   Duration  155ms (setup 41%, tests 35%, transform 13%, import 6%, worker 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2MJfTz/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
