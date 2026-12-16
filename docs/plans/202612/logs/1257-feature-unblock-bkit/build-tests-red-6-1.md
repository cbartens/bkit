Enforced: true
Red: 0
Accepted: 2
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1257-feature-unblock-bkit-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/checks/after/host-permissions.test.ts` "advisory for Codex sandbox names ~/.codex/bkit.config.toml for --profile bkit opt-in" | passed-accepted | passes; accepted by the tests step: Task 16 already updated alignmentFindings in .bkit/core/engine/checks/after/host-permissions.ts:277,283 to keep network.enabled = true and instruct operators to put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit (or configure .codex/config.toml per repository). |
| 20 | `.bkit/core/engine/commands/workflow/worktrees.test.ts` "addWorktree Codex guidance names ~/.codex/bkit.config.toml for --profile bkit opt-in" | passed-accepted | passes; accepted by the tests step: Task 16 already updated CODEX_WORKTREE_GUIDANCE in .bkit/core/engine/commands/workflow/worktrees.ts:410-422 to keep network.enabled = true and instruct operators to put default_permissions = "bkit" and [permissions.bkit] in ~/.codex/bkit.config.toml and run codex --profile bkit (or configure .codex/config.toml per repository). |

## Gaps

None.

## Lint output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/checks/after/host-permissions.test.ts

Found 0 warnings and 0 errors.
Finished in 276ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/checks/after/host-permissions.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/checks/after/host-permissions.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (16 tests) 33ms

 Test Files  1 passed (1)
      Tests  16 passed (16)
   Start at  23:32:41
   Duration  255ms (tests 38%, setup 38%, transform 12%, import 7%, worker 5%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HQGboU/junit.xml
```

## Lint output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/worktrees.test.ts

Found 0 warnings and 0 errors.
Finished in 217ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/worktrees.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/worktrees.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1257-feature-unblock-bkit

 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 71392ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1124ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 358ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1375ms
     ✓ says so when the adopted worktree has no hooks directory 650ms
     ✓ does not report a ~ hooks directory that exists 529ms
     ✓ names no package install for a missing hooks directory outside the checkout 494ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 537ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 656ms
     ✓ may debug in place on dev 308ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 674ms
     ✓ debug in place on dev from a linked worktree records its own checkout 823ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 648ms
     ✓ a new run of the same FID rewrites startSha 1036ms
     ✓ a resume of the same FID reuses the record 970ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1178ms
       ✓ drops a commit id that is not on the branch 1220ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1218ms
       ✓ writes an empty commit list when the run has no run-commits row 1244ms
       ✓ ignores a row from before the open run started 1260ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1660ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1476ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1257ms
       ✓ ignores the row on origin/dev when the run there is closed 1351ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1182ms
         ✓ wins over the row on origin/dev, which is then not needed 1414ms
         ✓ wins over the row in the checkout's own log while the run is open 1170ms
         ✓ still drops a commit id that is not on the branch 1245ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1166ms
         ✓ is ignored when it was parked for another workflow 1291ms
         ✓ is removed once the record is rebuilt 1213ms
         ✓ is removed when the live record already stands for the open run 1022ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 556ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 570ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 650ms
     ✓ a stale record without a lock is replaced 727ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 677ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2306ms
     ✓ names inherited commits and ship recovery in the refusal 436ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 532ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 533ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 323ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 306ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 305ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 781ms
       ✓ preserves staged-only mode during landed cleanup 764ms
       ✓ preserves staged-only type during landed cleanup 853ms
       ✓ preserves staged-only deletion during landed cleanup 837ms
       ✓ removes landed staged content when both index and working contents are on dev 931ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 1006ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1325ms
         ✓ still refuses appended friction rows as uncommitted 725ms
         ✓ still refuses friction rows alone as uncommitted 572ms
         ✓ still refuses another dirty path as uncommitted 708ms
         ✓ still refuses an edited committed row as uncommitted 740ms
         ✓ still refuses a removed committed row as uncommitted 765ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 693ms
       ✓ deletes the proved local and remote branch at their landed tips 750ms
       ✓ retains the remote branch when origin refuses its conditional deletion 946ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1061ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1213ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 946ms
       ✓ still refuses as not-landed when a branch file differs from local dev 790ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 378ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 341ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 560ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 1119ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 349ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 595ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 882ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 348ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1311ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 456ms
     ✓ worktreeHolding ignores a stale detached worktree replaced by an unrelated repository rebasing feat/{fid} 311ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 579ms

 Test Files  1 passed (1)
      Tests  132 passed (132)
   Start at  23:32:43
   Duration  72.03s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Bwt8Kw/junit.xml
```
