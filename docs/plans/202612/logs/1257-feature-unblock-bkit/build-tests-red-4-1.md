Enforced: true
Red: 9
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}" | red | failure: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be null |
| 15 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}" | red | failure: [bkit-worktrees] could not ask origin whether feat/42-thing exists : expected 4 to be +0 // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in" | red | failure: expected '[bkit-worktrees] git worktree add fai…' to match /~\/\.codex\/bkit\.config\.tom…/\.codex\ |
| 16 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in" | red | failure: expected 'Remove legacy sandbox_mode (and any […' to match /~\/\.codex\/bkit\.config\.tom…/\.codex\ |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees" | red | failure: expected null to match object { type: 'workflow-failed', …(1) } |
| 18 | `.bkit/core/engine/commands/lib.test.ts` "statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout" | red | failure: expected { …(2) } to deeply equal { …(2) } |
| 18 | `.bkit/core/engine/commands/workflow/status.test.ts` "status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout" | red | failure: expected { Object (verdict, failures, ...) } to match object { debugAttempt: 3, debugMode: 'SOAK' } (18 matching properties omitted from actual) |
| 19 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it" | red | failure: expected '[bkit-worktrees] git worktree add fai…' not to match /rely on bkit(?:-guardrails\| guardrai…/i |
| 19 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it" | red | failure: expected 'Remove legacy sandbox_mode (and any […' not to match /rely on bkit(?:-guardrails\| guardrai…/i |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 304ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (131 tests | 4 failed) 69036ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 57ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 51ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 62ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 57ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 59ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 71ms
     ✓ refuses ["--workflow=build","--month=202610"] 58ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 51ms
     ✓ refuses outside a git repository 13ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 150ms
     ✓ adopts the main checkout even when called from a linked worktree 209ms
     ✓ design refuses to work in place on dev 106ms
     ✓ plan refuses to work in place on dev 98ms
     ✓ build refuses to work in place on dev 111ms
     ✓ ship refuses to work in place on dev 109ms
     ✓ build in place on main is refused 97ms
     ✓ design and plan in place on main are refused 187ms
     ✓ still adopts a cloud session branch whose upstream is main 201ms
     ✓ refuses a detached HEAD 127ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1068ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 262ms
     ✓ the adopted linked worktree holds the log directory 278ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 352ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1534ms
     ✓ says so when the adopted worktree has no hooks directory 827ms
     ✓ does not report a ~ hooks directory that exists 638ms
     ✓ names no package install for a missing hooks directory outside the checkout 698ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 635ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 860ms
     ✓ may debug in place on dev 405ms
     ✓ never in place on main 111ms
     ✓ refuses a detached HEAD before anything else 113ms
     ✓ adopts in place when the session is already on feat/{fid} 248ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 928ms
     ✓ debug in place on dev from a linked worktree records its own checkout 920ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 711ms
     ✓ a new run of the same FID rewrites startSha 1184ms
     ✓ a resume of the same FID reuses the record 1141ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1593ms
       ✓ drops a commit id that is not on the branch 1671ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1583ms
       ✓ writes an empty commit list when the run has no run-commits row 1802ms
       ✓ ignores a row from before the open run started 1426ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1543ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1655ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1324ms
       ✓ ignores the row on origin/dev when the run there is closed 1536ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1227ms
         ✓ wins over the row on origin/dev, which is then not needed 1632ms
         ✓ wins over the row in the checkout's own log while the run is open 1569ms
         ✓ still drops a commit id that is not on the branch 1249ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1256ms
         ✓ is ignored when it was parked for another workflow 1307ms
         ✓ is removed once the record is rebuilt 1390ms
         ✓ is removed when the live record already stands for the open run 1169ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 704ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 819ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 712ms
     ✓ a stale record without a lock is replaced 724ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 547ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2141ms
     ✓ names inherited commits and ship recovery in the refusal 573ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 569ms
     ✓ ship names a missing feat branch 219ms
     ✓ ship on dev refuses with the releases-stay-manual text 94ms
     ✓ refuses dev / main as the ship branch 82ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 502ms
     ✓ --issue is ship only 49ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 168ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 165ms
     ✓ fails with a fetch error when there is no origin to rebase onto 268ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 140ms
       ✓ checks no disk when there are no cleanup step files 266ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 241ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 232ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 141ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 101ms
     ✓ never commits an entry only the main checkout's copy list names 158ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 48ms
     ✓ resolves the same marker from inside the worktree 90ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 60ms
     ✓ leaves a worktree without the marker in place 89ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 217ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 123ms
     ✓ tells a caller inside the removed worktree where to cd 154ms
     ✓ fails with its own exit code when git cannot remove a marked path 112ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 457ms
       ✓ preserves staged-only mode during landed cleanup 475ms
       ✓ preserves staged-only type during landed cleanup 493ms
       ✓ preserves staged-only deletion during landed cleanup 477ms
       ✓ removes landed staged content when both index and working contents are on dev 549ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 544ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 843ms
         ✓ still refuses appended friction rows as uncommitted 442ms
         ✓ still refuses friction rows alone as uncommitted 401ms
         ✓ still refuses another dirty path as uncommitted 581ms
         ✓ still refuses an edited committed row as uncommitted 672ms
         ✓ still refuses a removed committed row as uncommitted 581ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 458ms
       ✓ deletes the proved local and remote branch at their landed tips 550ms
       ✓ retains the remote branch when origin refuses its conditional deletion 556ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 845ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 973ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 691ms
       ✓ still refuses as not-landed when a branch file differs from local dev 635ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 244ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 226ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 121ms
       ✓ refuses to delete dev (2) 42ms
       ✓ refuses to delete main (2) 42ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 68ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 187ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 530ms
   ✓ resolveFeatureWorktree (3)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 182ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 101ms
     ✓ resolveFeatureWorktree ignores a prunable worktree whose directory was deleted on disk 124ms
   ❯ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (15)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 963ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 196ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 150ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 279ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 436ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 705ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 154ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 299ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1001ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 329ms
     ✓ addWorktree Codex guidance keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 140ms
     × worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 265ms
     × setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 504ms
     × addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 152ms
     × addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 143ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid}
AssertionError: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be null

- Expected:
null

+ Received:
"/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-detached-FOP0ai/42-thing"

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1909:49
    1907|     git(staleWt, "rebase", "dev");
    1908|
    1909|     expect(worktreeHolding(cwd, `feat/${FID}`)).toBeNull();
       |                                                 ^
    1910|   });
    1911|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid}
AssertionError: [bkit-worktrees] could not ask origin whether feat/42-thing exists
: expected 4 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 4

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1932:27
    1930|     const freshWt = hostDetachedWorktree(cwd, FID);
    1931|     const r = await setup(freshWt, "build", "--worktrees");
    1932|     expect(r.code, r.err).toBe(0);
       |                           ^
    1933|     expect(r.json).toMatchObject({
    1934|       mode: "adopted",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in
AssertionError: expected '[bkit-worktrees] git worktree add fai…' to match /~\/\.codex\/bkit\.config\.tom…/\.codex\

- Expected:
/~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/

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
Warning: setting `default_permissions = \"bkit\"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository instead, configure `.codex/config.toml` or run `codex --profile bkit`.
Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.
"

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1950:21
    1948|       const r = await setup(cwd, "build", "--worktrees");
    1949|       expect(r.code).toBe(EXIT_WORKTREE_ADD);
    1950|       expect(r.err).toMatch(/~\/\.codex\/bkit\.config\.toml|-c\s+defau…
       |                     ^
    1951|     } finally {
    1952|       fs.chmodSync(gitDir, 0o755);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it
AssertionError: expected '[bkit-worktrees] git worktree add fai…' not to match /rely on bkit(?:-guardrails| guardrai…/i

- Expected:
/rely on bkit(?:-guardrails| guardrails)/i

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
Warning: setting `default_permissions = \"bkit\"` with `network.enabled = true` in `~/.codex/config.toml` applies workstation-wide across all Codex repositories. To opt in per repository instead, configure `.codex/config.toml` or run `codex --profile bkit`.
Note: `.git/config` stays writable so Git can update branch tracking config, so setting `.git/hooks` read-only does not stop Git config directives (such as `core.hooksPath` or `core.fsmonitor`). Rely on bkit guardrails and trusted repos for `.git/config`.
"

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1964:25
    1962|       const r = await setup(cwd, "build", "--worktrees");
    1963|       expect(r.code).toBe(EXIT_WORKTREE_ADD);
    1964|       expect(r.err).not.toMatch(/rely on bkit(?:-guardrails| guardrail…
       |                         ^
    1965|       expect(r.err).toMatch(/trusted repo/i);
    1966|       expect(r.err).toMatch(/(?:does not|do not|cannot|won't)\s+block/…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 127 passed (131)
   Start at  21:55:35
   Duration  69.75s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rKuFCZ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

Found 0 warnings and 0 errors.
Finished in 148ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (15 tests | 2 failed) 35ms
   ❯ host-permissions (15)
     ✓ detectHostPermissionAsks › reports local ask rules per host 5ms
     ✓ detectHostPermissionAsks › lists a local ask row and leaves it to the repo 4ms
     ✓ detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted 2ms
     ✓ detectUserHostSettings › reports user-level ask rules 2ms
     ✓ detectUserHostSettings › reports alignment-breaking user settings with the fix 1ms
     ✓ detectUserHostSettings › user-level findings are advisories, never blockers 2ms
     ✓ detectUserHostSettings › never writes a user-level file 2ms
     ✓ advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile 1ms
     ✓ advises when Codex config sets both sandbox_mode and default_permissions 1ms
     ✓ emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode 1ms
     ✓ emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access" 1ms
     ✓ advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat 1ms
     ✓ advisory for Codex sandbox keeps network.enabled = true while warning about workstation-wide scope and noting per-project or profile opt-in 2ms
     × advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 5ms
     × advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > advisory for Codex sandbox names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in
AssertionError: expected 'Remove legacy sandbox_mode (and any […' to match /~\/\.codex\/bkit\.config\.tom…/\.codex\

- Expected:
/~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/

+ Received:
"Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-host-perms-user-yX6M68/BKIT_CODEX_USER_CONFIG.file and add default_permissions = \"bkit\" with [permissions.bkit] (extends = \":workspace\", network.enabled = true) and [permissions.bkit.filesystem.\":workspace_roots\"] (\".git\" = \"write\", \".git/hooks\" = \"read\"). Warning: setting default_permissions = \"bkit\" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file."

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:331:31
    329|
    330|       expect(finding).toBeDefined();
    331|       expect(finding?.action).toMatch(
       |                               ^
    332|         /~\/\.codex\/bkit\.config\.toml|-c\s+default_permissions=bkit/,
    333|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > advisory for Codex sandbox states the guardrail limit on .git/config without claiming bkit guardrails protect it
AssertionError: expected 'Remove legacy sandbox_mode (and any […' not to match /rely on bkit(?:-guardrails| guardrai…/i

- Expected:
/rely on bkit(?:-guardrails| guardrails)/i

+ Received:
"Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-host-perms-user-nm0ggV/BKIT_CODEX_USER_CONFIG.file and add default_permissions = \"bkit\" with [permissions.bkit] (extends = \":workspace\", network.enabled = true) and [permissions.bkit.filesystem.\":workspace_roots\"] (\".git\" = \"write\", \".git/hooks\" = \"read\"). Warning: setting default_permissions = \"bkit\" with network.enabled = true in ~/.codex/config.toml applies workstation-wide across all Codex repositories; to opt in per repository instead, configure .codex/config.toml or run codex --profile bkit. Note: .git/config stays writable so Git can update branch tracking config, so setting .git/hooks read-only does not stop Git config directives; rely on bkit guardrails and trusted repos. bkit does not write this file."

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:347:35
    345|
    346|       expect(finding).toBeDefined();
    347|       expect(finding?.action).not.toMatch(/rely on bkit(?:-guardrails|…
       |                                   ^
    348|       expect(finding?.action).toMatch(/trusted repo/i);
    349|       expect(finding?.action).toMatch(/(?:does not|do not|cannot|won't…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 13 passed (15)
   Start at  21:56:47
   Duration  237ms (tests 42%, setup 36%, transform 11%, import 6%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-xu7p2M/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 197ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (272 tests | 1 failed) 262890ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 224ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 814ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 186ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 353ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 191ms
     ✓ writes no limits for a workflow with no ask point 185ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 171ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 201ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 429ms
       ✓ a new run in the same chat gets its own session row 218ms
       ✓ names the host with no session field when the host sets no chat-id variable 186ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 424ms
       ✓ workflows start writes a session row with platform unknown when no host is found 425ms
       ✓ a run resumed in another host gets a second session row naming that host 651ms
     ✓ opens the next run after a finished one, and after another workflow's run 224ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 239ms
     ✓ design / plan / build / debug book in the current worktree 245ms
     ✓ refuses when the lock is live, writing no row 151ms
     ✓ --lock-held checks the lock is ours 318ms
     ✓ rejects an unknown workflow 124ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 265ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 452ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 245ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 214ms
     ✓ an OPEN decision of an earlier run never resurfaces 242ms
     ✓ an OPEN decision mid-build prints its header fields 223ms
     ✓ openDecision carries the Gate header 215ms
     ✓ openDecision carries the Source changed header 211ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 200ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 392ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 185ms
     ✓ openDecision gate is null without the header 186ms
     ✓ openDecision gate ignores a Gate line below the header 205ms
     ✓ reads Test attempt from a tests pause 203ms
   ❯ bkit workflows fail (56)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1063ms
     ✓ workflows fail before the lock keeps the waiting next label 129ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 165ms
     ✓ merged ship failure preserves label order while replacing stale next labels 180ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 318ms
     ✓ writes no row when status.jsonl does not exist 214ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 206ms
     ✓ aborts a rebase only when one is in progress 466ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 422ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 298ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 483ms
     × failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 512ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 372ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 395ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 282ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 878ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 319ms
     ✓ --max-exceeded says a handover is due without any sentinel 209ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 222ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 225ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 268ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 141ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 131ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 128ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 141ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 121ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 218ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 209ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 229ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 332ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 362ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 274ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 374ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 315ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 997ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 948ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 549ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 546ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 457ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 411ms
     ✓ skips an error file in the log folder that is a directory 392ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 394ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 392ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 459ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 229ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 242ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 248ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 256ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 192ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 296ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 243ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 260ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 403ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 256ms
     ✓ bkit workflows fail treats an empty --next-step as absent 180ms
     ✓ a debug run in SOAK mode always needs a handover 241ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 505ms
       ✓ counts subagents of an earlier chat the run's session rows name 535ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 492ms
       ✓ records no context block, and still closes, outside a Claude Code session 501ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 495ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 485ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 507ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 440ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 684ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 538ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 450ms
     ✓ records ending held and publish false on the workflow-done row 443ms
     ✓ defaults the close row to ending done 468ms
     ✓ refuses an unknown ending 158ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 469ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 487ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 468ms
     ✓ always writes the telemetry, whatever the runtime 457ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 347ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 396ms
     ✓ an unwritable stats path is logged and never fails the close 350ms
     ✓ appends the completeness row before the workflow-done row 402ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 442ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 454ms
     ✓ writes one completeness row per close 731ms
     ✓ leaves out the previous run's rows that share a second with this run's start 418ms
     ✓ still closes when the completeness check throws 458ms
     ✓ still closes when the completeness row write throws 463ms
     ✓ refuses without status.jsonl and writes nothing 125ms
     ✓ ship: run.pr, size of the squash commit, and coverage 550ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 764ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 476ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 509ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 819ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 702ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 789ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 572ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 534ms
     ✓ --record-step writes the close step's row before workflow-done 383ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 451ms
     ✓ --number without --outbox is a usage error 414ms
     ✓ --flush is ship only 153ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 530ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 591ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 572ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 535ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 419ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 185ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 161ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1136ms
     ✓ --flush with nothing to record commits and pushes nothing 610ms
     ✓ --flush carries the named worktree's logs into the dev commit 1197ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1351ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1954ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1692ms
     ✓ closePr titles the PR by the record it carries 1887ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13953ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3894ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4008ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2235ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2026ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2034ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2128ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2202ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3086ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13342ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2049ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1895ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2440ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1763ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1874ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2202ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2251ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2148ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1925ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2224ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2059ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3398ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4455ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3910ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2602ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2762ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4143ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2301ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2587ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 779ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 525ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 864ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 676ms
       ✓ --ref, no push → route stop, no message 380ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 779ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1905ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2265ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1645ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2233ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1732ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1779ms
     ✓ --push on dev never carries a row whose references name another feature 1957ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1881ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3000ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1735ms
     ✓ --push commits in the named worktree, not the checkout it runs from 985ms
     ✓ rejects --push with --flush, and --flush outside ship 169ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2520ms
     ✓ preserves unlanded file deletions and ledger additions on close 4733ms
     ✓ preserves dirty work and uncertain branch evidence during close 4026ms
     ✓ preserves a local feature ref changed after its cleanup proof 4364ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2309ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1770ms
     ✓ a close that landed releases the lock 2209ms
     ✓ removes the worktree before it releases the lock 2133ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2008ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13938ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4255ms
       ✓ closePr refuses when the PR base is unknown 2248ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1803ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 144ms
     ✓ exits 12 when there is no versioned draft 165ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 152ms
     ✓ stamps the anchor from the runtime-resolved base commit 210ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 233ms
     ✓ promote copies the plan only 151ms
     ✓ rejects a workflow other than design or plan 179ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 281ms
     ✓ names the branch, not the remote-tracking ref, in each URL 256ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 593ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 292ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 288ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 252ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 864ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 434ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1358ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 465ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 400ms
     ✓ a second run's record does not let this FID's close commit 469ms
     ✓ record is present after workflows close and before the push 1006ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1984ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2039ms
       ✓ a run closed by workflow-failed keeps no parked copy 2012ms
       ✓ a run closed by workflow-done keeps no parked copy 2186ms
       ✓ a FAILED run gets no row 2048ms
       ✓ a DONE run gets no row 1615ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1585ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 176ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 184ms
     ✓ a run with no issue holds the prompt alone 167ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 377ms
     ✓ --plan is appended when the file exists and skipped when it does not 254ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 410ms
     ✓ a missing prompt file exits 13 166ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 215ms
     ✓ a grill file that was never appended is appended once, after a blank line 171ms
     ✓ a workflow with no grill file writes exactly the sections 168ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 696ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 680ms
     ✓ puts each --line after the summary, in flag order 675ms
     ✓ refuses --final-return without --summary-file 160ms
     ✓ --summary prints the file and keeps a copy in --outbox 684ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 613ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 143ms
     ✓ a missing summary file exits 13 before anything is written 145ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 172ms
     ✓ a folder outside the outbox sessions folder is kept 183ms
     ✓ without --session-dir prints no sessionRemoved 172ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 46ms
     ✓ lists ship-failure rows from a run started before their removal 17ms
     ✓ counts an assumed item in an engine file once 40ms
     ✓ summary is FAIL when a plan task is not done 21ms
     ✓ summary is CONCERNS when a deferral was written 21ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 20ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 19ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 21ms
     ✓ summary recommends /bkit-debug on FAIL 33ms
     ✓ summary reports the last attempt 19ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 16ms
     ✓ a design summary carries the organised design's open questions 18ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 19ms
     ✓ ship rolls up choice rows written after a resumed ship run started 20ms
     ✓ refuses a status file with no run of the workflow, and a missing one 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 318ms
     ✓ a resumed start with another session keeps the run's first link 465ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 305ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees
AssertionError: expected null to match object { type: 'workflow-failed', …(1) }

- Expected:
{
  "type": "workflow-failed",
  "workflow": "build",
}

+ Received:
null

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1169:24
    1167|     expect(rebaseInProgress(wtGitDir)).toBe(false);
    1168|     expect(fs.existsSync(path.join(wt, REL, "status.jsonl"))).toBe(tru…
    1169|     expect(r.json.row).toMatchObject({ type: "workflow-failed", workfl…
       |                        ^
    1170|
    1171|     const wtRows = rows(path.join(wt, REL, "status.jsonl"));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 271 passed (272)
   Start at  21:56:48
   Duration  263.42s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ku2YyN/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/lib.test.ts

Found 0 warnings and 0 errors.
Finished in 518ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/lib.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/lib.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/lib.test.ts (83 tests | 1 failed) 5297ms
   ✓ parseFlags (20)
     ✓ accepts --flag=value and --flag value, camelCases kebab names 3ms
     ✓ collects repeatable flags and sets booleans 1ms
     ✓ ["--fid=1","--nope=x"] is a usage error 1ms
     ✓ ["--verify-attempt=1"] is a usage error 0ms
     ✓ ["--fid=1","--fid=2"] is a usage error 0ms
     ✓ ["--fid"] is a usage error 1ms
     ✓ ["--fid","--dry-run"] is a usage error 0ms
     ✓ ["--fid=1","--dry-run=yes"] is a usage error 0ms
     ✓ ["467"] is a usage error 0ms
     ✓ ["--fid="] is a usage error 0ms
     ✓ ["--fid",""] is a usage error 0ms
     ✓ rejects an empty entry of a required repeatable flag 0ms
     ✓ keeps an empty value for an optional string flag 0ms
     ✓ fills a positional flag from one bare argument, and only once 0ms
     ✓ fills keys in argv order 0ms
     ✓ refuses a literal workflow placeholder in ["--fid={FID}"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid=1","--artifact=docs/plans/{YYYYMM}/x.md"] (exit 2) 0ms
     ✓ refuses a literal workflow placeholder in ["--fid","{LOCK_TOKEN}"] (exit 2) 0ms
     ✓ refuses a placeholder in a positional argument 0ms
     ✓ lets through braces that are not an upper-case placeholder 0ms
   ✓ runCommand (18)
     ✓ returns null for anything that is not a registered noun 0ms
     ✓ runs a verb: text on stdout, tagged log on stderr 1ms
     ✓ prints one JSON object with --json 0ms
     ✓ leaves a verb's textOmit keys out of text and keeps them in --json 1ms
     ✓ passes the verb's own exit code through 0ms
     ✓ maps a usage error to exit 2 with a tagged message 0ms
     ✓ maps a CommandError to its code 0ms
     ✓ passes the command's exit code through when the journal write throws 0ms
     ✓ logs one [bkit-telemetry] line when the journal throws, however many writes fail 0ms
     ✓ hands the journal the failure only for an undeclared exit 2ms
     ✓ refuses a second JSON object 0ms
     ✓ prints noun help: exit 0 for --help, exit 2 for no verb 0ms
     ✓ rejects an unknown verb 0ms
     ✓ prints verb help without running the verb 0ms
     ✓ leaves a classic verb alone unless the second word is one of the command's verbs 0ms
     ✓ still answers `--help` for a noun that is also a classic verb 0ms
     ✓ takes the global --json flag on any verb, sets ctx.json and prints JSON 1ms
     ✓ refuses --json with a value 0ms
   ✓ --json on every registered command (3)
     ✓ no verb declares its own --json flag 0ms
     ✓ every verb's flag parsing accepts --json 5ms
     ✓ every verb's text output reads back as its --json output, less its textOmit keys 17ms
   ✓ help (3)
     ✓ noun help lists every verb and the shared exit codes 1ms
     ✓ verb help lists flags with required / repeatable, output keys, and own exit codes 1ms
     ✓ verb help marks the keys text output leaves out 0ms
   ✓ ghUnavailable (2)
     ✓ hands off when gh is missing, not logged in, or answered HTTP 403 0ms
     ✓ keeps every other failure, and any success, with gh 0ms
   ✓ utcMonth (1)
     ✓ uses UTC, not local time, at a month boundary 0ms
   ✓ SKIP_CI_TOKEN (9)
     ✓ matches [skip ci] 0ms
     ✓ matches [ci skip] 0ms
     ✓ matches [no ci] 0ms
     ✓ matches [skip actions] 0ms
     ✓ matches [actions skip] 0ms
     ✓ matches [SKIP CI] 0ms
     ✓ does not match skip ci 0ms
     ✓ does not match [skip-ci] 0ms
     ✓ does not match [force full] 0ms
   ❯ repo facts on a real repository (6)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 133ms
     ✓ repoRoot outside a repository is a usage error 11ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 152ms
     ✓ a host-made linked worktree holds the run 261ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 163ms
     × statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 229ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1331ms
     ✓ runGit keeps output past Node's 1MB default 75ms
     ✓ runGit names ENOBUFS when output passes the limit 750ms
     ✓ runGit names a spawn error instead of failing silently 3ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 782ms
     ✓ runTool still reports a missing binary as not found 4ms
   ✓ resolveActiveRun (4)
     ✓ resolveActiveRun falls back to the cwd scan when --file names a non-status file 46ms
     ✓ still takes a status.jsonl --file as the run itself 31ms
     ✓ never files a --fid call under another feature's in-progress run 83ms
     ✓ finds a --fid run that started in an earlier month through the scan 77ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 241ms
     ✓ writes the engine-call row for an invocation-bound command 109ms
   ✓ bounded correction eligibility (2)
     ✓ prints declared correction metadata in ordinary output without changing refusal controls 2ms
     ✓ exposes no-write correction eligibility only for declared pre-effect validation 1ms
   ✓ tests-lock status file (4)
     ✓ a lock wait is read from the status file and a reworded script sentence changes nothing 2ms
     ✓ a run stopped at the hold limit reads as could-not-run, never as a gate failure 1ms
     ✓ a status file for another lock or an empty one reads as a gate result 2ms
     ✓ tests-lock status file a load-high give-up is a lock wait only with exit 75 or a collapsed exit 1ms
   ✓ writeInvocation folder mode (2)
     ✓ writeInvocation creates invocation-context owner-only 71ms
     ✓ writeInvocation narrows an existing invocation-context to 0700 60ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 630ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/lib.test.ts > repo facts on a real repository > statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

  {
-   "bookRoot": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-host-R1Tr9g/wt",
-   "path": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-host-R1Tr9g/wt/docs/plans/202610/logs/7-host/status.jsonl",
+   "bookRoot": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-lib-dvUxI0",
+   "path": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-lib-dvUxI0/docs/plans/202610/logs/7-host/status.jsonl",
  }

 ❯ .bkit/core/engine/commands/lib.test.ts:736:7
    734|     expect(
    735|       statusLocation({ cwd: root, workflow: "debug", fid: "7-host", mo…
    736|     ).toEqual({
       |       ^
    737|       bookRoot: host,
    738|       path: path.join(host, rel),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 82 passed (83)
   Start at  22:01:30
   Duration  6.16s (tests 89%, transform 6%, import 5%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-EMJWzs/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 224ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (132 tests | 1 failed) 5281ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 13ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 53ms
     ✓ clears saved CI routing immediately for explicit local selection 26ms
     ✓ counts reproduction and fixes only in the active generation 38ms
     ✓ orders covering gates for red tiers and preserves live off 53ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 64ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 2ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 1ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ❯ bkit status route (23)
     ✓ reads the last verdict and failures of a step in the active run, per group 1ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 2ms
     ✓ prints the parentSha of the step's last row in the active run, per group 24ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1124ms
     ✓ prints the source of the step's last row in the active run, else null 2ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 1ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 1ms
     ✓ gives STANDARD when no strategy is recorded 1ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     × status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 206ms
     ✓ fails a --require'd mode that is missing or invalid 2ms
     ✓ is a usage error to require a step field without --step 2ms
     ✓ exits 3 when status.jsonl is missing 1ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 1ms
     ✓ reports an invalid mode as null, never as a mode 2ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 1ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 1ms
     ✓ fails a --require'd strategy outside the ladder 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 1ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 1ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 2ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 2ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 1ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 1ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 2ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 1ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 19ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 64ms
     ✓ status resume prints gateRerun false when another question is undecided 15ms
     ✓ status resume prints gateRerun false for a closed pause 15ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 15ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 38ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 39ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 38ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 41ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 40ms
     ✓ status resume prints gateRerun false with no active run 12ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 14ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 26ms
     ✓ a debug run past Step 3 with no readable test round exits 4 14ms
     ✓ another workflow prints null test round fields 13ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 2ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 14ms
     ✓ a resumed run keeps its attempt number 13ms
     ✓ finished prior runs do not force SOAK and start with full budget 14ms
     ✓ a resumed run keeps its own fix count and remaining budget 27ms
     ✓ a resumed run that spent its fix limit enters SOAK 13ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 23ms
     ✓ [soak] and [repro] in the prompt 13ms
     ✓ a resumed run that soaked continues in SOAK 13ms
     ✓ soak rows of a finished run do not force SOAK on the next run 14ms
     ✓ an escalation recorded only in workflow-meta survives a resume 14ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 26ms
     ✓ finds status.jsonl from --fid and --month 118ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 2ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 27ms
     ✓ reads publish.local on LOCAL without a token 12ms
     ✓ coerces publish false to true on a non-LOCAL runtime 14ms
     ✓ accepts --prompt-file with --workflow=build 13ms
     ✓ ignores publish=maybe and falls through to config 14ms
     ✓ refuses publish without a runtime-resolved row 15ms
     ✓ prints publishSource for token, local, remote and coerced 47ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 1ms
     ✓ exits 4 naming a field that holds another value 1ms
     ✓ an expected field is also required: missing exits 4 1ms
     ✓ checks a step field with --step, and refuses an unknown field 2ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 1ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 1ms
     ✓ --debug-attempt=run records the active run's number 1ms
     ✓ meta refuses --plan-source 1ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 1ms
     ✓ rejects ["--debug-attempt=0"] 1ms
     ✓ rejects [] 1ms
     ✓ never starts a log 1ms
   ✓ bkit status row (14)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 2ms
     ✓ refuses the engine-only types decision-counts and decision-answer 1ms
     ✓ status row refuses finding-check and points to review check 1ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ status row refuses compaction-advice and points to steps finish 1ms
     ✓ refuses ["--type=step-done"] 1ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 2ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 0ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 1ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 1ms
     ✓ bkit status row appends a complete directed-fix exactly as given 1ms
     ✓ bkit status row accepts owner-answer with and without by 1ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 69ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 63ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 93ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 92ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 30ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 67ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 191ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 107ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 74ms
     ✓ still accepts a status file named through a linked alias of the checkout 60ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 61ms
     ✓ writes no absolute checkout path into the run's committed invocation event 129ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 155ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 218ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 38ms
     ✓ registers the no-plan conversion step 62ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 95ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 112ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 931ms
     ✓ status resume computes allowance-aware challengeMax and challengeDone false after UNSETTLED Try again grant 23ms
     ✓ status resume keeps challengeRound and challengeDone false after a CHECK_HARM build-decision with route challenge 23ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 27ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 27ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status route > status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout
AssertionError: expected { Object (verdict, failures, ...) } to match object { debugAttempt: 3, debugMode: 'SOAK' }
(18 matching properties omitted from actual)

- Expected
+ Received

  {
-   "debugAttempt": 3,
-   "debugMode": "SOAK",
+   "debugAttempt": 1,
+   "debugMode": "NORMAL",
  }

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:654:20
    652|     );
    653|     expect(r.code, r.err).toBe(0);
    654|     expect(r.json).toMatchObject({ debugAttempt: 3, debugMode: "SOAK" …
       |                    ^
    655|   });
    656|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 131 passed (132)
   Start at  22:01:38
   Duration  6.08s (tests 90%, transform 5%, import 5%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QytHWF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
