Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/981-design-stop-between-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/land.test.ts` "throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock" | red | failure: The instanceof assertion needs a constructor but undefined was given. |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 81 when the direct landing waits on the tests lock" | red | failure: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=1 err=' - The token in GH_TOKEN is invalid.') [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly [bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post [bkit-branches] installing frozen dependencies in the throwaway dev checkout [bkit-branches] running pnpm bkit:gate:min [bkit-branches] landing bkit:gate:min failed (exit 75) — nothing pushed : expected 1 to be 81 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 81 when a PR-close push waits on the tests lock" | red | failure: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=4 err='') [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly [bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post [bkit-branches] installing frozen dependencies in the throwaway dev checkout [bkit-branches] running pnpm bkit:gate:min [bkit-branches] origin refused the dev push — closing through a PR instead: remote: dev is protected To /tmp/bkit-branches-land-remote-cmfyT6 ! [remote rejected] HEAD -> dev (pre-receive hook declined) error: failed to push some refs to '/tmp/bkit-branches-land-remote-cmfyT6' [bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post [bkit-branches] git push --force-with-lease origin feat/12-x failed: error: failed to push some refs to '/tmp/bkit-branches-land-remote-cmfyT6' [bkit-branches] close-commit push failed — the PR would not carry the roadmap row or the close status rows : expected 8 to be 81 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "returns exit 19 when removing the workflow lock throws after the landing" | red | failure: EACCES, Permission denied: '/tmp/bkit-branches-land-repo-OxZllB/docs/plans/202610/logs/12-x/.lock' |
| 5 | `.bkit/core/engine/commands/workflow/branches-sync.test.ts` "prints the command to repeat when nothing landed, and not on exit 18" | red | failure: exit 8: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=1 err=' - The token in GH_TOKEN is invalid.') [bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly [bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post [bkit-branches] installing frozen dependencies in the throwaway dev checkout [bkit-branches] running pnpm bkit:gate:min [bkit-branches] dev moved before push 1 of 3 — rebuilding on the new dev in 0.0s [bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post [bkit-branches] installing frozen dependencies in the throwaway dev checkout [bkit-branches] running pnpm bkit:gate:min [bkit-branches] dev moved before push 2 of 3 — rebuilding on the new dev in 0.0s [bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post [bkit-branches] installing frozen dependencies in the throwaway dev checkout [bkit-branches] running pnpm bkit:gate:min [bkit-branches] dev moved before each of 3 pushes — nothing landed; feat/12-x and its worktree kept; re-run the land : expected undefined to be defined |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan route branches land exits 18 and 19 as landed with a warning" | red | failure: bkit-design.md routes exits 18 and 19: expected [] to have a length of 1 but got +0 |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan carry the same landing routes and show the command to repeat on Failure Path" | red | failure: bkit-design.md shows the command: expected '- **Else** → **Failure Path**.' to match /command/i |
| 6 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "design and plan accept a lock or worktree left behind after the landing" | red | failure: bkit-design.md Locks: expected '- **Locks:** Step 1 takes `$REPO_ROOT…' not to contain 'a lock left in place → **Failure Path…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/land.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/land.test.ts

```

## Runner output — `.bkit/core/engine/commands/land.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/land.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/land.test.ts (52 tests | 1 failed) 14845ms
   ✓ landBackoffMs (2)
     ✓ doubles from the start wait, caps it, and jitters down by at most half 3ms
     ✓ ten tries wait at most three minutes in all 1ms
   ✓ devMoved / devRefused (3)
     ✓ dev moved before or while the push was sent: retry 1ms
     ✓ a server refusal (hook, ruleset, HTTP 403): the PR route 1ms
     ✓ no server answer: neither 1ms
   ✓ devRefRace (2)
     ✓ another fetch moved or holds origin/dev: retry 1ms
     ✓ any other fetch failure, or another ref: not a race 1ms
   ✓ landDir (6)
     ✓ names the throwaway beside the feature worktrees 1ms
     ✓ refuses "../x" as a feature id 1ms
     ✓ refuses "a/b" as a feature id 1ms
     ✓ refuses "" as a feature id 1ms
     ✓ refuses ".hidden" as a feature id 1ms
     ✓ refuses "a..b" as a feature id 1ms
   ✓ withoutHooks (1)
     ✓ points core.hooksPath nowhere for the call, then restores the environment 1ms
   ❯ pushToDev (38)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 324ms
     ✓ runs code.ts through its declared gate in the built checkout 334ms
     ✓ runs code.ts through its declared gate in the built checkout 311ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 296ms
     ✓ runs an audit template's project-section change through bkit:gate:min 322ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 265ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 263ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 283ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 151ms
     ✓ runs the full gate for replayed debug code 233ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 317ms
     ✓ installs local dependencies against the built target tree 353ms
     ✓ runs the configured frozen install even without root dependencies 269ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 258ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 257ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 290ms
     ✓ never pushes local dev commits missing from origin/dev 268ms
     ✓ dev moved: rebuilds on the new dev and pushes again 487ms
     ✓ dev moved before every push: exhausted, nothing landed 737ms
     ✓ any other refusal is returned, not retried 252ms
     ✓ pushToDev replays a commit range onto origin/dev 277ms
     ✓ a replay retries on the new dev when dev moved 505ms
     ✓ pushToDev log line names what it lands 254ms
     ✓ runs no git hooks in the throwaway checkout, and says so 270ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 276ms
     ✓ a push that fails without a server answer is returned once, never retried 236ms
     ✓ a failed fetch is returned before anything is built 27ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 439ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 505ms
     ✓ lands from a clone whose fetch refspec omits dev 249ms
     ✓ build throwing stops the landing and removes the throwaway checkout 58ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 284ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 1159ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1132ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 1137ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 281ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 1158ms
     × throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock 256ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/land.test.ts > pushToDev > throws LandLockWait with exit code 1 after one attempt when the landing gate waits on the tests lock
AssertionError: The instanceof assertion needs a constructor but undefined was given.
 ❯ .bkit/core/engine/commands/land.test.ts:964:19
    962|       (thrown: unknown) => thrown,
    963|     );
    964|     expect(error).toBeInstanceOf(LandLockWait);
       |                   ^
    965|     expect(error).toMatchObject({ code: EXIT.NO });
    966|     expect(builds).toBe(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 51 passed (52)
   Start at  07:43:28
   Duration  15.22s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-qfZ1A7/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches-sync.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches-sync.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches-sync.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches-sync.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts (114 tests | 4 failed) 42223ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 305ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 503ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 285ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 623ms
     ✓ continues only the explicitly recorded target through the public merge command 452ms
     ✓ fetches the unseen feature head before classifying the base 277ms
     ✓ fast forwards the feature before either base path is chosen 560ms
     ✓ merges divergent feature tips without rebasing either side 359ms
     ✓ continues the feature merge before starting a dev merge 552ms
     ✓ publishes local code with a CI running head before bookkeeping 595ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 795ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 583ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 367ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 294ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 529ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 273ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 370ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 498ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 315ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 307ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 0ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 100ms
     ✓ Path B once dev moved; --head checks a given commit 160ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 167ms
     ✓ --merge-docs merges dev when docs/ is behind 211ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 195ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 320ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 291ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 246ms
     ✓ --merge-docs skips an empty bkit:generate script 195ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 174ms
     ✓ --merge-docs never merges on dev itself 156ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 214ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 244ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 213ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 208ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 122ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 281ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 221ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 359ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 224ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 337ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 375ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 258ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 312ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 199ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 107ms
     ✓ exits 10 when the fetch fails 94ms
     ✓ refuses --merge-docs with --head, and an unknown --head 105ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 274ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 235ms
     ✓ sync writes --sentinel under a linked folder inside the repository 194ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 204ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 209ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 132ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 108ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 652ms
   ✓ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 185ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 173ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 254ms
     ✓ a failed install stops ship (16) 194ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 188ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 177ms
     ✓ exits 10 when the fetch fails 139ms
     ✓ emits localDev and keeps exit 16 when the install fails 190ms
     ✓ ahead: reports the counts and no git pull --rebase advice 112ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 112ms
     ✓ preserves unlanded file type changes in the shared landed comparison 110ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 208ms
     ✓ names only the file whose branch version never reached dev 214ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 193ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 239ms
     ✓ a path under a directory named : that dev never touched is not reported landed 99ms
   ❯ branches land (39)
     ✓ refuses a workflow other than design or plan 79ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 241ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 722ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 642ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 839ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 253ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 695ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 696ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 667ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 651ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 693ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 1206ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 1308ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 339ms
     ✓ local: names unpushed dev as the cause when the branch carries it 378ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 355ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 378ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 468ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 506ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 260ms
     ✓ uses tree entry equivalence for design and plan land cleanup 1317ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 677ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 669ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 326ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 299ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 157ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 891ms
     ✓ land removes the worktree when only the copied .env is untracked 743ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 650ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 735ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 787ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 716ms
     ✓ landPr refuses a main-based PR without retrying 90ms
     ✓ landPr refuses when the PR base is unknown 85ms
     ✓ PR not open (closed): stops (17) at once, no retry 148ms
     × returns exit 81 when the direct landing waits on the tests lock 497ms
     × returns exit 81 when a PR-close push waits on the tests lock 440ms
     × returns exit 19 when removing the workflow lock throws after the landing 621ms
     × prints the command to repeat when nothing landed, and not on exit 18 1263ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > returns exit 81 when the direct landing waits on the tests lock
AssertionError: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=1 err='  - The token in GH_TOKEN is invalid.')
[bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
[bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post
[bkit-branches] installing frozen dependencies in the throwaway dev checkout
[bkit-branches] running pnpm bkit:gate:min
[bkit-branches] landing bkit:gate:min failed (exit 75) — nothing pushed
: expected 1 to be 81 // Object.is equality

- Expected
+ Received

- 81
+ 1

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2375:27
    2373|     const before = sha(remote, "dev");
    2374|     const r = await land(repo, { BKIT_RUNTIME: "LOCAL" });
    2375|     expect(r.code, r.err).toBe(81);
       |                           ^
    2376|     expect(sha(remote, "dev")).toBe(before);
    2377|     expect(git(repo, "rev-parse", "-q", "--verify", `refs/heads/feat/$…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > returns exit 81 when a PR-close push waits on the tests lock
AssertionError: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=4 err='')
[bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
[bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post
[bkit-branches] installing frozen dependencies in the throwaway dev checkout
[bkit-branches] running pnpm bkit:gate:min
[bkit-branches] origin refused the dev push — closing through a PR instead: remote: dev is protected        
To /tmp/bkit-branches-land-remote-cmfyT6
 ! [remote rejected] HEAD -> dev (pre-receive hook declined)
error: failed to push some refs to '/tmp/bkit-branches-land-remote-cmfyT6'
[bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post
[bkit-branches] git push --force-with-lease origin feat/12-x failed: error: failed to push some refs to '/tmp/bkit-branches-land-remote-cmfyT6'
[bkit-branches] close-commit push failed — the PR would not carry the roadmap row or the close status rows
: expected 8 to be 81 // Object.is equality

- Expected
+ Received

- 81
+ 8

 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2390:39
    2388|       `--branch=feat/${FID}`,
    2389|     );
    2390|     expect(opening.code, opening.err).toBe(81);
       |                                       ^
    2391|     expect(git(first.remote, "rev-parse", "-q", "--verify", `refs/head…
    2392|       false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > returns exit 19 when removing the workflow lock throws after the landing
Error: EACCES, Permission denied: '/tmp/bkit-branches-land-repo-OxZllB/docs/plans/202610/logs/12-x/.lock'
 ❯ releaseLock .bkit/core/engine/commands/workflow/locks.ts:420:6
    418|   if (holder === undefined) return result;
    419|   if (!owns(holder, who)) return { ...result, existed: true, heldBy: h…
    420|   fs.rmSync(file, { force: true });
       |      ^
    421|   const left = fs.existsSync(file);
    422|   return { ...result, existed: true, released: !left, removeFailed: le…
 ❯ Object.landVerb [as run] .bkit/core/engine/commands/workflow/branches.ts:3703:22
 ❯ runCommand .bkit/core/engine/commands/lib.ts:1130:18
 ❯ Module.run vitest.branches-fixture.ts:53:18
 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2421:17

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches-sync.test.ts > branches land > prints the command to repeat when nothing landed, and not on exit 18
AssertionError: exit 8: [bkit-branches] gh-preflight: runtimeGithubCli=false (exit=1 err='  - The token in GH_TOKEN is invalid.')
[bkit-branches] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
[bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post
[bkit-branches] installing frozen dependencies in the throwaway dev checkout
[bkit-branches] running pnpm bkit:gate:min
[bkit-branches] dev moved before push 1 of 3 — rebuilding on the new dev in 0.0s
[bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post
[bkit-branches] installing frozen dependencies in the throwaway dev checkout
[bkit-branches] running pnpm bkit:gate:min
[bkit-branches] dev moved before push 2 of 3 — rebuilding on the new dev in 0.0s
[bkit-branches] pre-existing docs/roadmap.md had no marker pair — its content is preserved under notes-post
[bkit-branches] installing frozen dependencies in the throwaway dev checkout
[bkit-branches] running pnpm bkit:gate:min
[bkit-branches] dev moved before each of 3 pushes — nothing landed; feat/12-x and its worktree kept; re-run the land
: expected undefined to be defined
 ❯ .bkit/core/engine/commands/workflow/branches-sync.test.ts:2509:49
    2507|       expect(r.code, r.err).toBe(code);
    2508|       const command = repeatOf(r.err);
    2509|       expect(command, `exit ${code}: ${r.err}`).toBeDefined();
       |                                                 ^
    2510|       expect(runPrinted(repo, command!), `exit ${code}`).toEqual({
    2511|         cwd: repo,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 110 passed (114)
   Start at  07:43:45
   Duration  42.62s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-0KUNfp/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (465 tests | 3 failed) 958ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 4ms
   ✓ build writers re-read briefed skills in each fresh invocation 9ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 1ms
   ✓ holistic remediation reads only the newest brief of each gap group 1ms
   ✓ build writers open only the linked skill files their brief lists 6ms
   ✓ checks installation and group mapping separately at Gate 6 2ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 1ms
   ✓ holistic remediation reads only engine-validated skill paths 1ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 4ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 2ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 73ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 2ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 23ms
     ✓ close next-label snapshots single-quote each label name 26ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 37ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 2ms
   ✓ every workflow routes a helper the provider stopped 2ms
   ✓ the check for leftover commands lists processes by name only 4ms
   ✓ the check for leftover commands ties a process to the helper's checkout 3ms
   ✓ every manage prompt takes the helper budget from tests progress 3ms
   ✓ the plan-currency prompt reads each diff from files by path 1ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 2ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 2ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 3ms
     ✓ debug calls only verbs and flags the CLI has 2ms
     ✓ ship calls only verbs and flags the CLI has 2ms
     ✓ the call check reports an unknown verb and an unknown flag 1ms
     ✓ no workflow names a removed sub-plan flag 2ms
     ✓ no prompt names a Result: launch line or a structured result file 2ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 3ms
     ✓ no prompt or workflow names --result-file 3ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 2ms
     ✓ no prompt or workflow writes a file with a shell heredoc 3ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 1ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 1ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 9ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 8ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 1ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 1ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (26)
     ✓ every handover that pushes the record ends the final message with its localDev line 3ms
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 4ms
     ✓ debug records the failure through one `workflows fail` call 1ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 3ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 3ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 1ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 1ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 1ms
   ✓ build (56)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 1ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 1ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 1ms
     ✓ the decision row records its route, which `status resume` maps 1ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 1ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 1ms
     ✓ build's comment numbers match the step table 7ms
     ✓ the convert step posts under Plan Convert's number and title 1ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     ✓ Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 1ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 0ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 1ms
   ✓ resume (10)
     ✓ design: the Resume line calls `status resume` 1ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 1ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 2ms
     ✓ debug: the step table matches the step headings and their --step= calls 2ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 3ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 3ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 2ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 2ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 1ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 1ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-11 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through the close, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 6ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ❯ design and plan close (13)
     ✓ uses phase-owned related issue paths for every tracker 19ms
     ✓ replaces each phase fallback with one complete fenced result 9ms
     ✓ design lands on dev through `branches land` 1ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 1ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 1ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
     ✓ shows the landing's localDev line after FINAL_RETURN 1ms
     × design and plan route branches land exits 18 and 19 as landed with a warning 15ms
     × design and plan carry the same landing routes and show the command to repeat on Failure Path 3ms
     × design and plan accept a lock or worktree left behind after the landing 4ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 1ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 1ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 0ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 0ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 1ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 1ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 4ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 5ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 1ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 1ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 1ms
     ✓ ship: final messages start with the no-issue warning clause 1ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 2ms
     ✓ plan reads the parent design and audit reports from `fids design` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 1ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 1ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 1ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 1ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 2ms
   ✓ debug on dev (6)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
     ✓ shows the last dev-pushing verb's localDev line after the close's 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 1ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 4ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 1ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 1ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 1ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 1ms
   ✓ build publish ending (8)
     ✓ resolves publish through status route 1ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 1ms
     ✓ appends the held roadmap row without roadmap mirror 1ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 1ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 12ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 11ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 9ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 1ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 2ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 16ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 2ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 37ms
   ✓ challenge reviewer prompts (5)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 7ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
     ✓ neither challenge prompt describes the review as an attack 1ms
     ✓ Step 11 launches every required reviewer and fails the run on a launched reviewer's refusal 1ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 1ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (7)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 2ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 3ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 2ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
     ✓ gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests 2ms
     ✓ plan review clears a stale loop before entering Decision Pause 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 0ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 1ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 1ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 1ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 11ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 11ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 4ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 11ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 6ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 5ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 6ms
   ✓ verify and challenge Fixable rules (5)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 1ms
     ✓ bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking 1ms
     ✓ plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 1ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 2ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 1ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 1ms
     ✓ ship lists and defers assumed items before unchanged merge safeguards 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 4ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 1ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 1ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 2ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 2ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 1ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 54ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 3ms
     ✓ Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 4ms
   ✓ build Decision Pause shows the owner's words beside each recorded answer 1ms
   ✓ build Decision Pause guards the Owner quote and decisions answers echo on an owner answer 1ms
   ✓ manage prompts do not reference an undefined BKIT placeholder in Owner answers 2ms
   ✓ every manage prompt sizes an unsized issue before the owner check for size L and larger 1ms
   ✓ the Claude manage prompt starts CLI workers with a one-hour prompt cache 1ms
   ✓ fix-loop tier raising and trend recording (#1192) (6)
     ✓ shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier 1ms
     ✓ build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier 1ms
     ✓ build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent 1ms
     ✓ debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised 1ms
     ✓ debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop 1ms
     ✓ debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds 1ms
   ✓ a planned test that is itself wrong (2)
     ✓ verify sends a wrong planned test back to the tests step 1ms
     ✓ the fixer skips a wrong planned test 0ms
   ✓ accepted conditions at Plan Convert (2)
     ✓ Step 4 compares a converted plan with its input 1ms
     ✓ Step 4 compares an earlier conversion with its input on a resume 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > design and plan close > design and plan route branches land exits 18 and 19 as landed with a warning
AssertionError: bkit-design.md routes exits 18 and 19: expected [] to have a length of 1 but got +0

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:2840:64
    2838|       const routes = landRoutes(name);
    2839|       const landed = routes.filter((l) => LANDED_ROUTE.test(l));
    2840|       expect(landed, `bkit-${name}.md routes exits 18 and 19`).toHaveL…
       |                                                                ^
    2841|       expect(landed[0], name).toContain("`CANONICAL_REF`");
    2842|       expect(landed[0], name).toContain("`origin/dev`");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > design and plan close > design and plan carry the same landing routes and show the command to repeat on Failure Path
AssertionError: bkit-design.md shows the command: expected '- **Else** → **Failure Path**.' to match /command/i

- Expected:
/command/i

+ Received:
"- **Else** → **Failure Path**."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:2875:58
    2873|       const other = routes.find((l) => l.startsWith("- **Else**"));
    2874|       expect(other, `bkit-${name}.md other exits`).toContain("**Failur…
    2875|       expect(other, `bkit-${name}.md shows the command`).toMatch(/comm…
       |                                                          ^
    2876|       expect(other, `bkit-${name}.md shows it last`).toMatch(/final me…
    2877|     }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > design and plan close > design and plan accept a lock or worktree left behind after the landing
AssertionError: bkit-design.md Locks: expected '- **Locks:** Step 1 takes `$REPO_ROOT…' not to contain 'a lock left in place → **Failure Path…'

Expected: "a lock left in place → **Failure Path**"
Received: "- **Locks:** Step 1 takes `$REPO_ROOT/docs/plans/{YYYYMM}/logs/{FID}/.lock` with `bkit locks acquire --kind=workflow` (hold `token`); release in last step with `bkit branches land` and in Failure Path with `bkit workflows fail`; a lock left in place → **Failure Path** with `Lock removal failed`. **If** existing lock — its owning workflow's folded status.jsonl decides: `IN_PROGRESS` and last step <30min idle → `locks acquire` exits 8 and the run stops without the **Failure Path**; any other holder (`DONE`, `FAILED`, `IN_PROGRESS` idle >=30min, no run) → reclaimed."

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:2886:50
    2884|         .find((l) => l.startsWith("- **Locks:**"));
    2885|       expect(locks, name).toBeDefined();
    2886|       expect(locks, `bkit-${name}.md Locks`).not.toContain(
       |                                                  ^
    2887|         "a lock left in place → **Failure Path**",
    2888|       );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 462 passed (465)
   Start at  07:44:29
   Duration  1.64s (tests 64%, import 18%, transform 16%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-y2vSX0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
