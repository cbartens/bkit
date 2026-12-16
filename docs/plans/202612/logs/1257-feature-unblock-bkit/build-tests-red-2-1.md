Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup does not hijack a clean detached linked worktree inside .worktrees for another feature" | red | failure: expected { …(20) } to match object { mode: 'created', …(2) } (17 matching properties omitted from actual) |
| 6 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED" | red | failure: expected 7 to be 3 // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main" | red | failure: expected [ …(2) ] to deep equally contain ObjectContaining{…} |
| 8 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees" | red | failure: [bkit-worktrees] git worktree add failed: Preparing worktree (checking out 'feat/42-thing') fatal: 'feat/42-thing' is already used by worktree at '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-host-zXiAJc/42-thing' : expected 8 to be +0 // Object.is equality |
| 9 | `.bkit/core/engine/commands/workflow/runtime.test.ts` "resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository" | red | failure: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be '/private/var/folders/td/lj74ml2d0jz3t…' // Object.is equality |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "failState does not abort a rebase in an unrelated repository at a stale worktree path" | red | failure: expected true to be false // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation" | red | failure: expected '[bkit-worktrees] git worktree add fai…' to contain '.git/config' |
| 10 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat" | red | failure: expected 'Remove legacy sandbox_mode (and any […' to contain '.git/config' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 633ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts (122 tests | 4 failed) 73412ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 369ms
     ✓ refuses ["--workflow=build","--fid=../x","--month=202610"] 119ms
     ✓ refuses ["--workflow=build","--fid=a/b","--month=202610"] 175ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=2026-10"] 221ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--branch=x"] 181ms
     ✓ refuses ["--workflow=ship","--fid=42-thing","--month=202610","--branch=a..b"] 147ms
     ✓ refuses ["--workflow=build","--month=202610"] 154ms
     ✓ refuses ["--workflow=build","--fid=42-thing","--month=202610","--worktrees=true"] 138ms
     ✓ refuses outside a git repository 26ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 417ms
     ✓ adopts the main checkout even when called from a linked worktree 704ms
     ✓ design refuses to work in place on dev 405ms
     ✓ plan refuses to work in place on dev 428ms
     ✓ build refuses to work in place on dev 469ms
     ✓ ship refuses to work in place on dev 267ms
     ✓ build in place on main is refused 366ms
     ✓ design and plan in place on main are refused 485ms
     ✓ still adopts a cloud session branch whose upstream is main 402ms
     ✓ refuses a detached HEAD 247ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1901ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 502ms
     ✓ the adopted linked worktree holds the log directory 500ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 593ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2035ms
     ✓ says so when the adopted worktree has no hooks directory 1026ms
     ✓ does not report a ~ hooks directory that exists 662ms
     ✓ names no package install for a missing hooks directory outside the checkout 604ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 783ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 869ms
     ✓ may debug in place on dev 480ms
     ✓ never in place on main 140ms
     ✓ refuses a detached HEAD before anything else 165ms
     ✓ adopts in place when the session is already on feat/{fid} 262ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1256ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1066ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 958ms
     ✓ a new run of the same FID rewrites startSha 1549ms
     ✓ a resume of the same FID reuses the record 1224ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1379ms
       ✓ drops a commit id that is not on the branch 1469ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1404ms
       ✓ writes an empty commit list when the run has no run-commits row 1492ms
       ✓ ignores a row from before the open run started 1564ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2051ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1982ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1677ms
       ✓ ignores the row on origin/dev when the run there is closed 1810ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1810ms
         ✓ wins over the row on origin/dev, which is then not needed 2668ms
         ✓ wins over the row in the checkout's own log while the run is open 2780ms
         ✓ still drops a commit id that is not on the branch 1791ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1970ms
         ✓ is ignored when it was parked for another workflow 1873ms
         ✓ is removed once the record is rebuilt 1706ms
         ✓ is removed when the live record already stands for the open run 1822ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1121ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 985ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 990ms
     ✓ a stale record without a lock is replaced 589ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 369ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1307ms
     ✓ names inherited commits and ship recovery in the refusal 304ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 341ms
     ✓ ship names a missing feat branch 123ms
     ✓ ship on dev refuses with the releases-stay-manual text 55ms
     ✓ refuses dev / main as the ship branch 60ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 386ms
     ✓ --issue is ship only 35ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 124ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 110ms
     ✓ fails with a fetch error when there is no origin to rebase onto 169ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 104ms
       ✓ checks no disk when there are no cleanup step files 163ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 144ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 165ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 145ms
     ✓ stages the tree when a copy entry points outside the checkout, which setup skips too 111ms
     ✓ never commits an entry only the main checkout's copy list names 197ms
   ✓ paths (2)
     ✓ puts the worktree under .worktrees and the marker in the git common dir's outbox 61ms
     ✓ resolves the same marker from inside the worktree 122ms
   ✓ bkit worktrees remove (30)
     ✓ answers absent when there is no worktree 93ms
     ✓ leaves a worktree without the marker in place 121ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 246ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 138ms
     ✓ tells a caller inside the removed worktree where to cd 189ms
     ✓ fails with its own exit code when git cannot remove a marked path 123ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 457ms
       ✓ preserves staged-only mode during landed cleanup 608ms
       ✓ preserves staged-only type during landed cleanup 545ms
       ✓ preserves staged-only deletion during landed cleanup 413ms
       ✓ removes landed staged content when both index and working contents are on dev 372ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 405ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 620ms
         ✓ still refuses appended friction rows as uncommitted 352ms
         ✓ still refuses friction rows alone as uncommitted 300ms
         ✓ still refuses another dirty path as uncommitted 335ms
         ✓ still refuses an edited committed row as uncommitted 342ms
         ✓ still refuses a removed committed row as uncommitted 336ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 293ms
       ✓ deletes the proved local and remote branch at their landed tips 376ms
       ✓ retains the remote branch when origin refuses its conditional deletion 396ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 566ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 595ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 407ms
       ✓ still refuses as not-landed when a branch file differs from local dev 401ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 168ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 159ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 87ms
       ✓ refuses to delete dev (2) 31ms
       ✓ refuses to delete main (2) 32ms
   ✓ bkit worktrees setup --detect (3)
     ✓ refuses --detect with --worktrees 42ms
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 144ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 312ms
   ✓ resolveFeatureWorktree (2)
     ✓ resolveFeatureWorktree returns registered linked worktree holding feat/{fid} when outside .worktrees 83ms
     ✓ resolveFeatureWorktree falls back to .worktrees/{fid} when no linked worktree holds the branch 68ms
   ❯ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (7)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 566ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 89ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 83ms
     × setup does not hijack a clean detached linked worktree inside .worktrees for another feature 201ms
     × setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 199ms
     × setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 193ms
     × addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 98ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup does not hijack a clean detached linked worktree inside .worktrees for another feature
AssertionError: expected { …(20) } to match object { mode: 'created', …(2) }
(17 matching properties omitted from actual)

- Expected
+ Received

  {
    "branch": "feat/42-thing",
-   "mode": "created",
-   "worktreePath": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-unit-l7Y5c4/.worktrees/42-thing",
+   "mode": "adopted",
+   "worktreePath": "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-unit-l7Y5c4/.worktrees/99-other",
  }

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1729:20
    1727|     const r = await setup(otherWt, "build", "--worktrees");
    1728|     expect(r.code, r.err).toBe(0);
    1729|     expect(r.json).toMatchObject({
       |                    ^
    1730|       mode: "created",
    1731|       branch: `feat/${FID}`,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED
AssertionError: expected 7 to be 3 // Object.is equality

- Expected
+ Received

- 3
+ 7

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1751:20
    1749|
    1750|     const r = await setup(wt, "build", "--worktrees");
    1751|     expect(r.code).toBe(EXIT_REBASE_CONFLICT);
       |                    ^
    1752|     expect(r.json).toMatchObject({
    1753|       mode: "resumed",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees
AssertionError: [bkit-worktrees] git worktree add failed: Preparing worktree (checking out 'feat/42-thing')
fatal: 'feat/42-thing' is already used by worktree at '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-wt-host-zXiAJc/42-thing'
: expected 8 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 8

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1769:27
    1767|
    1768|     const r = await setup(cwd, "build", "--worktrees");
    1769|     expect(r.code, r.err).toBe(0);
       |                           ^
    1770|     expect(r.json).toMatchObject({
    1771|       mode: "resumed",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/worktrees.test.ts > bkit worktrees setup — detached-HEAD linked worktree and read-only .git > addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation
AssertionError: expected '[bkit-worktrees] git worktree add fai…' to contain '.git/config'

- Expected
+ Received

- .git/config
+ [bkit-worktrees] git worktree add failed: Preparing worktree (checking out 'feat/42-thing')
+ fatal: could not create leading directories of '.git/worktrees/42-thing': Permission denied
+ If you are running in Codex, `.git` is read-only under `sandbox_mode = "workspace-write"`.
+ Remove legacy `sandbox_mode` / `[sandbox_workspace_write]` from `~/.codex/config.toml` and add:
+ default_permissions = "bkit"
+ [permissions.bkit]
+ extends = ":workspace"
+ network.enabled = true
+ [permissions.bkit.filesystem.":workspace_roots"]
+ ".git" = "write"
+ ".git/hooks" = "read"
+

 ❯ .bkit/core/engine/commands/workflow/worktrees.test.ts:1788:21
    1786|       expect(r.err).toContain('".git" = "write"');
    1787|       expect(r.err).not.toContain('".git/config" = "read"');
    1788|       expect(r.err).toContain(".git/config");
       |                     ^
    1789|       expect(r.err).not.toMatch(
    1790|         /\.git\/hooks[^.\n]*(?:isolated|protected|prevents?.*escape|sa…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 118 passed (122)
   Start at  17:13:11
   Duration  75.50s (tests 98%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lbd5ot/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 162ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (271 tests | 2 failed) 333239ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 156ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 561ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 132ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 264ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 124ms
     ✓ writes no limits for a workflow with no ask point 126ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 119ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 142ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 379ms
       ✓ a new run in the same chat gets its own session row 153ms
       ✓ names the host with no session field when the host sets no chat-id variable 132ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 350ms
       ✓ workflows start writes a session row with platform unknown when no host is found 344ms
       ✓ a run resumed in another host gets a second session row naming that host 581ms
     ✓ opens the next run after a finished one, and after another workflow's run 138ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 128ms
     ✓ design / plan / build / debug book in the current worktree 244ms
     ✓ refuses when the lock is live, writing no row 232ms
     ✓ --lock-held checks the lock is ours 355ms
     ✓ rejects an unknown workflow 177ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 637ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 1367ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 311ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 286ms
     ✓ an OPEN decision of an earlier run never resurfaces 308ms
     ✓ an OPEN decision mid-build prints its header fields 494ms
     ✓ openDecision carries the Gate header 296ms
     ✓ openDecision carries the Source changed header 257ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 238ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 435ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 202ms
     ✓ openDecision gate is null without the header 192ms
     ✓ openDecision gate ignores a Gate line below the header 254ms
     ✓ reads Test attempt from a tests pause 479ms
   ❯ bkit workflows fail (55)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2688ms
     ✓ workflows fail before the lock keeps the waiting next label 366ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 785ms
     ✓ merged ship failure preserves label order while replacing stale next labels 585ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1062ms
     ✓ writes no row when status.jsonl does not exist 585ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 901ms
     ✓ aborts a rebase only when one is in progress 1769ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 957ms
     × failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 543ms
     × failState does not abort a rebase in an unrelated repository at a stale worktree path 796ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 625ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 530ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 329ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1161ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 281ms
     ✓ --max-exceeded says a handover is due without any sentinel 253ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 321ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 262ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 273ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 137ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 120ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 122ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 122ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 121ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 187ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 217ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 234ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 212ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 227ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 193ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 276ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 254ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 954ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1064ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 526ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 650ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 449ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 443ms
     ✓ skips an error file in the log folder that is a directory 431ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 436ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 476ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 515ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 221ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 297ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 279ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 251ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 198ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 220ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 202ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 255ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 426ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 347ms
     ✓ bkit workflows fail treats an empty --next-step as absent 405ms
     ✓ a debug run in SOAK mode always needs a handover 635ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 945ms
       ✓ counts subagents of an earlier chat the run's session rows name 786ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 719ms
       ✓ records no context block, and still closes, outside a Claude Code session 1092ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 918ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1109ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 932ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 889ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1401ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1694ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 2327ms
     ✓ records ending held and publish false on the workflow-done row 1614ms
     ✓ defaults the close row to ending done 2164ms
     ✓ refuses an unknown ending 441ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 1457ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 1945ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 1199ms
     ✓ always writes the telemetry, whatever the runtime 1294ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1233ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1008ms
     ✓ an unwritable stats path is logged and never fails the close 869ms
     ✓ appends the completeness row before the workflow-done row 1505ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 939ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 846ms
     ✓ writes one completeness row per close 2005ms
     ✓ leaves out the previous run's rows that share a second with this run's start 1332ms
     ✓ still closes when the completeness check throws 1268ms
     ✓ still closes when the completeness row write throws 1239ms
     ✓ refuses without status.jsonl and writes nothing 302ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1345ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 3533ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1194ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1092ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1702ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1568ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1985ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1674ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1410ms
     ✓ --record-step writes the close step's row before workflow-done 1052ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1577ms
     ✓ --number without --outbox is a usage error 907ms
     ✓ --flush is ship only 319ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 941ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1218ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 2234ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1517ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1050ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 534ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 494ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2892ms
     ✓ --flush with nothing to record commits and pushes nothing 1568ms
     ✓ --flush carries the named worktree's logs into the dev commit 2395ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2360ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2716ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3308ms
     ✓ closePr titles the PR by the record it carries 2274ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14574ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2479ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3022ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1309ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1711ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1438ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1656ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2712ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3704ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13203ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2494ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3106ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4018ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3060ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3488ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3104ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3217ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3037ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2989ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3460ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3134ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4449ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4971ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4952ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3343ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3419ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4226ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2397ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2482ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 649ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 501ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 675ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 750ms
       ✓ --ref, no push → route stop, no message 473ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 559ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2115ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2339ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2082ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2295ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2044ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2152ms
     ✓ --push on dev never carries a row whose references name another feature 1870ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2090ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3052ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1443ms
     ✓ --push commits in the named worktree, not the checkout it runs from 748ms
     ✓ rejects --push with --flush, and --flush outside ship 137ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2032ms
     ✓ preserves unlanded file deletions and ledger additions on close 3667ms
     ✓ preserves dirty work and uncertain branch evidence during close 3842ms
     ✓ preserves a local feature ref changed after its cleanup proof 3870ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2093ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1609ms
     ✓ a close that landed releases the lock 2090ms
     ✓ removes the worktree before it releases the lock 2240ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2525ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13932ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4401ms
       ✓ closePr refuses when the PR base is unknown 2080ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1691ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 132ms
     ✓ exits 12 when there is no versioned draft 244ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 161ms
     ✓ stamps the anchor from the runtime-resolved base commit 194ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 216ms
     ✓ promote copies the plan only 139ms
     ✓ rejects a workflow other than design or plan 141ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 284ms
     ✓ names the branch, not the remote-tracking ref, in each URL 295ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1063ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 474ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 318ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 266ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 828ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 361ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1000ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 384ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 371ms
     ✓ a second run's record does not let this FID's close commit 423ms
     ✓ record is present after workflows close and before the push 964ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1843ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1795ms
       ✓ a run closed by workflow-failed keeps no parked copy 1790ms
       ✓ a run closed by workflow-done keeps no parked copy 1943ms
       ✓ a FAILED run gets no row 1872ms
       ✓ a DONE run gets no row 1888ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1759ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 201ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 186ms
     ✓ a run with no issue holds the prompt alone 198ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 438ms
     ✓ --plan is appended when the file exists and skipped when it does not 311ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 400ms
     ✓ a missing prompt file exits 13 180ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 241ms
     ✓ a grill file that was never appended is appended once, after a blank line 188ms
     ✓ a workflow with no grill file writes exactly the sections 211ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1106ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 729ms
     ✓ puts each --line after the summary, in flag order 877ms
     ✓ refuses --final-return without --summary-file 249ms
     ✓ --summary prints the file and keeps a copy in --outbox 858ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 861ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 241ms
     ✓ a missing summary file exits 13 before anything is written 283ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 410ms
     ✓ a folder outside the outbox sessions folder is kept 301ms
     ✓ without --session-dir prints no sessionRemoved 220ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 84ms
     ✓ lists ship-failure rows from a run started before their removal 28ms
     ✓ counts an assumed item in an engine file once 47ms
     ✓ summary is FAIL when a plan task is not done 22ms
     ✓ summary is CONCERNS when a deferral was written 22ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 23ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 20ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 24ms
     ✓ summary recommends /bkit-debug on FAIL 59ms
     ✓ summary reports the last attempt 38ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 43ms
     ✓ a design summary carries the organised design's open questions 27ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 37ms
     ✓ ship rolls up choice rows written after a resumed ship run started 25ms
     ✓ refuses a status file with no run of the workflow, and a missing one 10ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 457ms
     ✓ a resumed start with another session keeps the run's first link 676ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 449ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main
AssertionError: expected [ …(2) ] to deep equally contain ObjectContaining{…}

- Expected:
ObjectContaining {
  "type": "workflow-failed",
  "workflow": "build",
}

+ Received:
[
  {
    "at": "2026-10-01T00:00:00Z",
    "type": "workflow-started",
    "workflow": "design",
  },
  {
    "at": "2026-10-02T00:00:00Z",
    "type": "workflow-started",
    "workflow": "build",
  },
]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1095:20
    1093|
    1094|     const wtRows = rows(path.join(wt, REL, "status.jsonl"));
    1095|     expect(wtRows).toContainEqual(
       |                    ^
    1096|       expect.objectContaining({ type: "workflow-failed", workflow: "bu…
    1097|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > failState does not abort a rebase in an unrelated repository at a stale worktree path
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1130:34
    1128|     const r = await run(cwd, wf("fail", "build", `--month=${M}`, "--to…
    1129|     expect(r.code, r.err).toBe(0);
    1130|     expect(r.json.rebaseAborted).toBe(false);
       |                                  ^
    1131|     expect(rebaseInProgress(unrelatedGitDir)).toBe(true);
    1132|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 269 passed (271)
   Start at  17:14:37
   Duration  333.58s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-iubhm0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/runtime.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/runtime.test.ts

Found 0 warnings and 0 errors.
Finished in 279ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/runtime.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/runtime.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests | 1 failed) 5963ms
   ✓ normFlag (11)
     ✓ "true" -> true 55ms
     ✓ "1" -> true 51ms
     ✓ "YES" -> true 56ms
     ✓ undefined -> false 46ms
     ✓ "" -> false 49ms
     ✓ "False" -> false 96ms
     ✓ "0" -> false 61ms
     ✓ "NO" -> false 58ms
     ✓ "no" -> false 81ms
     ✓ "yes" -> true 103ms
     ✓ "banana" -> ambiguous 78ms
   ❯ bkit runtime detect — the table (19)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 768ms
     ✓ GITHUB_ACTIONS=true -> GITHUB_ACTION, fully capable 259ms
     ✓ CI=true -> GITHUB_ACTION 163ms
     ✓ CLAUDE_CODE_REMOTE=true -> CLOUD_CLAUDE, neither capability 112ms
     ✓ explicit falsy primitives (GITHUB_ACTIONS=false, CI=false) mean absence -> LOCAL 168ms
     ✓ a primitive neither truthy nor falsy (CI=banana) -> UNKNOWN, least-capable, loud 106ms
     ✓ the .bkit/.runtime-cursor marker -> CLOUD_CURSOR with GITHUB_ACTION-equivalent capability 148ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 235ms
     ✓ classifyAt reads the marker from the main checkout inside a linked worktree 220ms
     ✓ classifyAt outside a git repo reads the marker under the folder itself 62ms
     ✓ BKIT_RUNTIME overrides every primitive; an invalid value falls to UNKNOWN, loudly 131ms
     ✓ LOCAL -> runtimeHeadless=false 177ms
     ✓ CLOUD_CLAUDE -> runtimeHeadless=false 107ms
     ✓ GITHUB_ACTION -> runtimeHeadless=true 150ms
     ✓ CLOUD_CURSOR -> runtimeHeadless=false 124ms
     ✓ UNKNOWN -> runtimeHeadless=false 105ms
     ✓ the marker outranks CLAUDE_CODE_REMOTE; BKIT_RUNTIME outranks the marker 183ms
     ✓ runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 253ms
     × resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository 164ms
   ✓ bkit runtime detect — the gh probe (3)
     ✓ runtimeGithubCli=true when gh auth status succeeds 119ms
     ✓ runtimeGithubCli=false, loudly, with the last non-empty stderr line, when gh auth fails 125ms
     ✓ gh not on PATH -> exit 127, 'gh not found on PATH' 101ms
   ✓ bkit runtime detect — worktree path and contract (5)
     ✓ worktrees allowed (local) -> mints <root>/.worktrees/<fid> 126ms
     ✓ worktrees not allowed (cloud) -> adopts the repo root 82ms
     ✓ a missing --fid is a usage error (exit 2), distinct from a least-capable answer 34ms
     ✓ outside a git repo is a usage error 49ms
     ✓ re-derives per call: one run's answer does not leak into the next 141ms
   ✓ bkit runtime row (6)
     ✓ builds the runtime-resolved row; runtimeGithubCli round-trips through it 87ms
     ✓ carries --base-sha; stamps the row now in whole UTC seconds 84ms
     ✓ fails closed (exit 2, nothing on stdout) when --workflow is empty or missing 29ms
     ✓ a backslash or quote in the gh error stays valid JSON, verbatim (regression) 78ms
     ✓ --file appends one line per call, so the ledger stays NDJSON 105ms
     ✓ --file into a missing directory is refused, not created 140ms
   ✓ bkit runtime assert (8)
     ✓ an explicit false (least-capable) resolution passes and reads back 35ms
     ✓ derives runtimeHeadless from the row's runtime; the row never stores it 36ms
     ✓ reads the LATEST row, optionally for one workflow 45ms
     ✓ no runtime-resolved row -> exit 4, loudly 37ms
     ✓ an empty runtime -> exit 5, naming the unresolved field 33ms
     ✓ a string boolean -> exit 5, naming the unresolved field 32ms
     ✓ a missing flag -> exit 5, naming the unresolved field 34ms
     ✓ a missing or malformed status file -> exit 3 37ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runtime.test.ts > bkit runtime detect — the table > resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository
AssertionError: expected '/private/var/folders/td/lj74ml2d0jz3t…' to be '/private/var/folders/td/lj74ml2d0jz3t…' // Object.is equality

Expected: "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-runtime-3HeVZ6/.worktrees/42-x"
Received: "/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-runtime-stale-7rBm8R/42-x"

 ❯ .bkit/core/engine/commands/workflow/runtime.test.ts:247:49
    245|
    246|     const fallback = path.join(cwd, ".worktrees", "42-x");
    247|     expect(resolveFeatureWorktree(cwd, "42-x")).toBe(fallback);
       |                                                 ^
    248|
    249|     fs.mkdirSync(stale, { recursive: true });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 51 passed (52)
   Start at  17:20:14
   Duration  6.55s (tests 96%, setup 2%, transform 2%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-PQrS7S/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

Found 0 warnings and 0 errors.
Finished in 232ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts (12 tests | 1 failed) 58ms
   ❯ host-permissions (12)
     ✓ detectHostPermissionAsks › reports local ask rules per host 10ms
     ✓ detectHostPermissionAsks › lists a local ask row and leaves it to the repo 4ms
     ✓ detectHostPermissionAsks › lists Codex prompt rules from every rules file, multi-line and single-quoted 3ms
     ✓ detectUserHostSettings › reports user-level ask rules 4ms
     ✓ detectUserHostSettings › reports alignment-breaking user settings with the fix 3ms
     ✓ detectUserHostSettings › user-level findings are advisories, never blockers 4ms
     ✓ detectUserHostSettings › never writes a user-level file 5ms
     ✓ advises when Codex config sets sandbox_mode = "workspace-write" without a .git-writable permission profile 3ms
     ✓ advises when Codex config sets both sandbox_mode and default_permissions 2ms
     ✓ emits no sandbox advisory when Codex config uses default_permissions with ".git" = "write" and no sandbox_mode 2ms
     ✓ emits no sandbox advisory when Codex config sets sandbox_mode = "danger-full-access" 2ms
     × advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/checks/after/host-permissions.test.ts > host-permissions > advisory for Codex workspace-write keeps .git/config writable and notes the .git/config caveat
AssertionError: expected 'Remove legacy sandbox_mode (and any […' to contain '.git/config'

Expected: ".git/config"
Received: "Remove legacy sandbox_mode (and any [sandbox_workspace_write] table) from /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-host-perms-user-lS8Qj5/BKIT_CODEX_USER_CONFIG.file and add default_permissions = "bkit" with [permissions.bkit] (extends = ":workspace", network.enabled = true) and [permissions.bkit.filesystem.":workspace_roots"] (".git" = "write", ".git/hooks" = "read"). bkit does not write this file."

 ❯ .bkit/core/engine/checks/after/host-permissions.test.ts:302:29
    300|     expect(finding?.action).toContain('".git" = "write"');
    301|     expect(finding?.action).not.toContain('".git/config" = "read"');
    302|     expect(finding?.action).toContain(".git/config");
       |                             ^
    303|   });
    304| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 11 passed (12)
   Start at  17:20:28
   Duration  331ms (tests 46%, setup 36%, transform 9%, import 5%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ACVO6a/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
