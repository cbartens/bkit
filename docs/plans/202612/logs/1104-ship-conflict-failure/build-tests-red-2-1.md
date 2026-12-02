Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1104-ship-conflict-failure-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/audits/workflows/ship-invariants.test.ts` "bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure" | red | failure: expected '11. **If** `Verdict` = `FAIL`:\n -…' not to contain 'Leave the `.rebase-failed` sentinel f…' |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)" | red | failure: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'merged', …(3) } (10 matching properties omitted from actual) |
| 4 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)" | red | failure: expected { branch: 'feat/1-x', …(14) } to match object { outcome: 'merged', …(5) } (9 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry" | red | failure: expected false to be true // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge" | red | failure: expected false to be true // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict" | red | failure: expected '' to be 'precious content\n' // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict" | red | failure: expected '' to be 'precious content\n' // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync rejects --sentinel resolving outside the repository root before deleting or writing" | red | failure: merge sentinel=/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-branches-sentinel-outside-4feQsu/keep.txt: expected +0 to be 2 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/ship-invariants.test.ts

Found 0 warnings and 0 errors.
Finished in 119ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/workflows/ship-invariants.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/ship-invariants.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (76 tests | 1 failed) 38ms
   ✓ deferred sweep — disabled-test evidence (4)
     ✓ adjudicates every scanner hit against the diff and current coverage 1ms
     ✓ requires scoped owner approval and current-contract evidence for retirement 0ms
     ✓ blocks scan errors, real disabling markers and unproven deletions 0ms
     ✓ records each disposition and requires complete adjudication before PASS 0ms
   ✓ ship reconciliation and retry contracts (7)
     ✓ reconciles and publishes feature code before bookkeeping on every ship path 1ms
     ✓ routes stale bases and refused merges through the bounded integration or validation loop 1ms
     ✓ routes late revalidation code and gate seventeen through reconciliation before merge 1ms
     ✓ ship reconciliation and retry contracts passes the actual merge target and defers branch deletion to guarded close 1ms
     ✓ routes MCP safety facts through engine decisions with transport accounting 3ms
     ✓ refreshes merge-aware feature coverage immediately before both reuse decisions 0ms
     ✓ ties deferred sweep and docs reuse to the recorded feature code state 1ms
   ✓ bkit-ship.md — staging hygiene (banned patterns) (2)
     ✓ has no `git add -A` anywhere (full content) 0ms
     ✓ has no literal `git add` anywhere — every stage goes through bkit ledgers 1ms
   ✓ bkit-ship.md — push-timing invariant (feature-branch pushes before merge) (7)
     ✓ pushes feature code during entry and base reconciliation, integration, bookkeeping and fixes 0ms
     ✓ regenerates only in the Merge Gate, after a red CI run, never up front in Base Check 0ms
     ✓ never force-pushes, with or without lease 0ms
     ✓ the Integrate push is a plain push of the locally merged branch 0ms
     ✓ the pre-merge bookkeeping push is a plain push — never forced 0ms
     ✓ the pre-merge bookkeeping commit stages through bkit ledgers --scope=pr, after the step-done row 0ms
     ✓ pushes the branch to open a missing PR only when ahead of dev, non-force, before bkit prs open 0ms
   ✓ bkit-ship.md — bookkeeping and status writes (4)
     ✓ Step 1 resolves the status log through bkit status path, inside the worktree 0ms
     ✓ Step 1 opens the run in the worktree straight after the lock, before any tracker write 0ms
     ✓ no fence reassigns STATUS — every status write takes the resolved {STATUS} 0ms
     ✓ every ship audit row is written through a command, into {STATUS} 1ms
   ✓ every workflow writes its own workflow-started row (#492) (5)
     ✓ bkit-design.md opens its run with bkit workflows start --workflow=design 1ms
     ✓ bkit-plan.md opens its run with bkit workflows start --workflow=plan 1ms
     ✓ bkit-build.md opens its run with bkit workflows start --workflow=build 1ms
     ✓ bkit-debug.md opens its run with bkit workflows start --workflow=debug 1ms
     ✓ bkit-ship.md opens its run with bkit workflows start --workflow=ship 0ms
   ✓ no workflow bash block appends to status.jsonl or .bkit/issues.jsonl with >> (#467) (6)
     ✓ bkit-design.md 0ms
     ✓ bkit-plan.md 0ms
     ✓ bkit-build.md 0ms
     ✓ bkit-debug.md 0ms
     ✓ bkit-ship.md 0ms
     ✓ RED-PROOF: the hand-append shapes are caught 0ms
   ✓ bkit-ship.md — Step 6 SHIPPED row comes from bkit roadmap feature --strict (#380) (2)
     ✓ appends the SHIPPED row mechanically into the worktree ledger, not through the update-docs prompt 1ms
     ✓ a row that did not land stops the step — no re-grep of the ledger 0ms
   ✓ bkit-ship.md — canonical 12 ship-* step-key set (1)
     ✓ bkit-ship.md — canonical 12 ship-* step-key set publishes the canonical 12 ship-* step-key set (no invented names) 1ms
   ✓ bkit-ship.md — the merge is pinned to the head the gate passed (3)
     ✓ never merges through raw gh pr merge 0ms
     ✓ the merge gate runs before bkit prs merge, which is pinned to the gate's head 0ms
     ✓ F4a: the merge gate is handed the run's status log, and snapshots before deciding 0ms
   ✓ bkit-ship.md — dev writes live in commands (1)
     ✓ no fence checks out, commits to or pushes dev by hand; sync-dev, close and flush do 1ms
   ✓ bkit-ship.md — build-challenge remediation regressions (4)
     ✓ F1: Integrate merges origin/dev through bkit branches sync --merge and commits nothing by hand 1ms
     ✓ F2: no single-quoted jq program carries a shell ${...} expansion 0ms
     ✓ F3: ship never requests a server-side update-branch, through bkit or raw gh 1ms
     ✓ F5: gate code 11 (poll) routes to Step 9 alongside codes 10 and 14 0ms
   ✓ bkit-ship.md — #363: the auto-route marker comes from labels re-read at the merge (2)
     ✓ no cross-Bash-tool-call handoff survives anywhere in the workflow 0ms
     ✓ Step 10 re-reads the labels through the tracker and passes them to the merge 0ms
   ✓ bkit-ship.md — Failure Path single-write contract (9)
     ✓ records the failure through bkit workflows fail, booked where the runtime books 0ms
     ✓ flushes through bkit workflows handover --flush, once 0ms
     ✓ runs no git push, commit or second write of its own 0ms
     ✓ the Failure Path re-runs workflows fail without --next-step only on the --next-step refusal 0ms
     ✓ does not route any step back into the Failure Path 0ms
     ✓ writes .deferred-blocked with touch under BOOK_ROOT 1ms
     ✓ gitignores routing sentinels in the rendered file and the template source 0ms
     ✓ wires bkit ledgers into exactly 1 bash region 0ms
     ✓ every bkit ledgers stage / commit stops the step on a non-zero exit 0ms
   ✓ bkit-ship.md — issue-less runs and the main guard (5)
     ✓ Step 10 label re-read skips when ISSUE_ID is empty 0ms
     ✓ naming warning comes from worktrees setup, which reads the issue only when there is one 0ms
     ✓ Step 10 MCP merge asserts base dev 0ms
     ✓ Step 12.3 labels skip when ISSUE_ID is empty 0ms
     ✓ a ship on dev or main prints the engine refusal and stops 0ms
   ✓ bkit-ship.md — red CI names /bkit-debug (10)
     ✓ Step 10 holds /bkit-debug {FID} as NEXT_STEP on every red-run route to the Failure Path or the Merge Question, and on no other 1ms
     ✓ Step 2 holds NEXT_STEP on a failed check in the CI wait of a PR ship opened 0ms
     ✓ Step 2 passes every CI wait exit above 1 through and ends the turn on exit 81 0ms
     ✓ Step 2's exit-80 arm stops on a cancelled, action-required or stale check without naming /bkit-debug 0ms
     ✓ Step 2's exit-80 arm continues only when every check passed and sends a timed-out, startup-failure or error check to /bkit-debug 0ms
     ✓ Step 2's exit-80 arm reads check-run conclusions, not the combined commit status 0ms
     ✓ the Merge Question's Stop arm names NEXT_STEP when held and Try again clears it 0ms
     ✓ Close Workflow routes a red squash capstone to the Failure Path holding NEXT_STEP 0ms
     ✓ the Failure Path passes --next-step only when NEXT_STEP is held and ends the final message with it 0ms
     ✓ the Failure Path re-runs workflows fail without --next-step on the --next-step refusal exit 0ms
   ✓ ship PR conflict check switch (1)
     ✓ ship switches the PR conflict check off for every push 0ms
   ❯ ship conflict sentinel coverage (3)
     ✓ bkit-ship-conflict-resolve passes --sentinel on branches sync --merge 0ms
     ✓ bkit-ship passes --sentinel on every branches sync --reconcile-feature call 0ms
     × bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure 4ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/ship-invariants.test.ts > ship conflict sentinel coverage > bkit-ship-conflict-resolve restores .rebase-failed on FAIL after verify-gate failure
AssertionError: expected '11. **If** `Verdict` = `FAIL`:\n    -…' not to contain 'Leave the `.rebase-failed` sentinel f…'

- Expected
+ Received

- Leave the `.rebase-failed` sentinel file in place
+ 11. **If** `Verdict` = `FAIL`:
+     - **If** `git rev-parse -q --verify MERGE_HEAD` prints a SHA:
+       - Run `git merge --abort`.
+       - **If** it exits non-zero → append its error to the log word for word.
+     - Confirm that the working tree is clean with `git status --short`.
+     - Leave the `.rebase-failed` sentinel file in place.
+     - Append the log entry `ABORTED — clean tree restored`.
+
+ **Output format:**

 ❯ .bkit/core/engine/audits/workflows/ship-invariants.test.ts:1201:24
    1199|     );
    1200|     expect(step11).not.toBe("");
    1201|     expect(step11).not.toContain("Leave the `.rebase-failed` sentinel …
       |                        ^
    1202|     const bash = fences(step11).join("\n");
    1203|     expect(bash).toContain('"$(dirname "{STATUS}")/.rebase-failed"');

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 75 passed (76)
   Start at  08:24:23
   Duration  142ms (tests 57%, setup 23%, transform 9%, import 7%, worker 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wxORKH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

Found 0 warnings and 0 errors.
Finished in 131ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1104-ship-conflict-failure

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (318 tests | 7 failed) 120489ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 148ms
     ✓ rejects missing explicit and ambiguous existing branch selections 123ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 1ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 0ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 0ms
     ✓ refuses src.txt 0ms
     ✓ refuses package.json 0ms
     ✓ refuses .bkit/config.json 0ms
     ✓ refuses docs/testing.md 0ms
     ✓ refuses docs/plans/202608/234-plan.md 0ms
     ✓ refuses apps/web/data.jsonl 0ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 0ms
     ✓ refuses packages/a/Cargo.lock 0ms
     ✓ classifies only the feature's own plan files as the plan-log shape 0ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 0ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies every generated register as the register shape, and only at its exact path 0ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 0ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 56ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 239ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 227ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 159ms
     ✓ a refused --continue carries git's own reason 236ms
     ✓ --file records nothing for a refused rebase 162ms
     ✓ refuses a code conflict and aborts the rebase on the spot 172ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 586ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 170ms
     ✓ produces byte-identical output to merge=union 399ms
     ✓ restores a trailing newline so the next append starts on its own line 252ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 203ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 361ms
     ✓ refuses a union that leaves a line which is not JSON 202ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 303ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 524ms
     ✓ refuses a lockfile whose regenerate command fails 649ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 331ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 331ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 274ms
     ✓ refuses and aborts when both sides changed the hand-written region 214ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 200ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 261ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 314ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 222ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 279ms
     ✓ refuses and aborts when a side deleted the install record 213ms
     ✓ refuses a conflicted doc the repo's script does not list 167ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 150ms
     ✓ removes a stale sentinel when the rebase succeeds 196ms
     ✓ exits 4 when no rebase is in progress 52ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 340ms
     ✓ resolves a conflict in each of two replayed commits across rounds 315ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 221ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 344ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 253ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 301ms
     ✓ refuses another feature's plan log and names the rule in the reason 211ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 195ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 251ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 277ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 176ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 300ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 182ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 234ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 142ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 223ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 227ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 293ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 376ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 12ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 33ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 26ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 10ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 10ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 20ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 19ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 18ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 16ms
     ✓ fails closed on an empty --base-sha and writes nothing 1ms
     ✓ fails closed on a missing file 0ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 17ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 0ms
     ✓ stampAnchor: no trailing newline (kept as-is) 0ms
     ✓ stampAnchor: two blocks (both removed) 0ms
     ✓ stampAnchor: close on the line after open (body line kept) 0ms
     ✓ stampAnchor: inline lookalike marker is not a block 0ms
     ✓ stampAnchor: empty field block 0ms
   ✓ branches anchor-read (15)
     ✓ round-trips every field 18ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 1ms
     ✓ matches only inside the block, and the first occurrence wins 0ms
     ✓ exits 13 on a missing file and 2 on an unknown field 1ms
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 137ms
       ✓ skips (12) with no anchor 145ms
       ✓ skips (12) when the base is unreachable in this clone 189ms
       ✓ skips (12) when nothing landed since the base 168ms
       ✓ runs (0) with the landed path count once dev moved 332ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 161ms
     ✓ readAnchor: two blocks: the first block's value wins 0ms
     ✓ readAnchor: an unterminated block runs to the end of the file 0ms
     ✓ readAnchor: a field after the close line is outside the block 0ms
     ✓ readAnchor: an empty field reads as the empty string 0ms
     ✓ readAnchor: an empty file has no fields 0ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 363ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 230ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 291ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 560ms
     ✓ runs exactly one git push 584ms
     ✓ --set-upstream records the upstream 211ms
     ✓ refuses with no branch checked out 178ms
     ✓ --mode=dev refuses a feature checkout 176ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 523ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 684ms
     ✓ --require-ci pushes as-is when dev has not moved 262ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 579ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 574ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 149ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 257ms
     ✓ --mode=abort pushes when the branch has no open PR 300ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 551ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 150ms
     ✓ --open-pr carries the MCP answer and skips gh 183ms
     ✓ --mode=abort on dev pushes plainly without probing 183ms
     ✓ rejects an unknown mode 137ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 588ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 320ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 347ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1340ms
     ✓ skip-ci HEAD on the replay is refused 242ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 607ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1227ms
     ✓ a level local dev is a plain push, recording nothing extra 292ms
     ✓ a record with no commits pushes nothing 258ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 229ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 544ms
     ✓ a rewritten branch is refused, never forced 216ms
     ✓ refuses dev and main with exit 21 and pushes nothing 143ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 368ms
     ✓ refuses a detached HEAD (exit 5) 157ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 308ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 327ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 326ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 416ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 224ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 397ms
     ✓ an up-to-date branch is a no-op 254ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 438ms
     ✓ a fetch that fails exits 10 202ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 263ms
     ✓ scan-diff still reports a new skip when its test … 289ms
     ✓ scan-diff reports a skip moved onto a different t… 288ms
     ✓ scan-diff does not cancel a skip moved between am… 255ms
     ✓ scan-diff does not spend an unchanged duplicate t… 246ms
     ✓ scan-diff recognizes a renamed test file 256ms
     ✓ scan-diff recognizes a suite moved into a differe… 230ms
     ✓ scan-diff does not let unrelated additions hide a… 226ms
     ✓ scan-diff attributes deletion to its old test ins… 206ms
     ✓ scan-diff consumes each moved assertion once and … 227ms
     ✓ scan-diff does not match identical assertions fro… 214ms
     ✓ scan-diff does not match the same leaf test name … 202ms
     ✓ scan-diff does not match a same-named test with d… 191ms
     ✓ scan-diff does not match a same-named test with c… 204ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 188ms
     ✓ --paths with no match exits 1 239ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 168ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 281ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 247ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 178ms
     ✓ --marker reads a diff over 1 MiB 207ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 254ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 231ms
     ✓ scan-diff finds an added skip 222ms
     ✓ scan-diff ignores a skip predating the base 208ms
     ✓ scan-diff reports a disabled test with its line 247ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 247ms
     ✓ scan-diff ignores a removed comment in a test file 239ms
     ✓ scan-diff ignores an assertion moved within the file 272ms
     ✓ scan-diff still reports a removed assertion 262ms
     ✓ scan-diff reports an assertion re-added only outside the test file 218ms
     ✓ scan-diff finds an added pytest mark skip 246ms
     ✓ scan-diff finds an added unittest skip 248ms
     ✓ scan-diff finds an added bare skip call 236ms
     ✓ scan-diff ignores a quoted skip in a documentation file 210ms
     ✓ scan-diff ignores a marker literal in a non-test source file 232ms
     ✓ scan-diff ignores an assertion whose expectation changed 226ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 256ms
     ✓ scan-diff reports a deleted test file 220ms
     ✓ scan-diff never opens a symlinked test file's outside target 1ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 180ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 676ms
     ✓ a title that already carries the marker is left alone 412ms
     ✓ with no open PR: pushes the marker commit and edits no title 748ms
     ✓ a re-run is deduped: no second marker commit 494ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 496ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 181ms
     ✓ --title-set skips gh entirely 291ms
     ✓ refuses dev and main (exit 21) 138ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 504ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 910ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 524ms
   ❯ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1045ms
     ✓ continues only the explicitly recorded target through the public merge command 734ms
     ✓ fetches the unseen feature head before classifying the base 527ms
     ✓ fast forwards the feature before either base path is chosen 1164ms
     ✓ merges divergent feature tips without rebasing either side 662ms
     ✓ continues the feature merge before starting a dev merge 1046ms
     ✓ publishes local code with a CI running head before bookkeeping 1610ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2138ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1260ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 724ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 700ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1270ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 650ms
     × --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 745ms
     × --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 652ms
     × --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 691ms
   ❯ branches sync (32)
     ✓ Path A when origin/dev is an ancestor of HEAD 239ms
     ✓ Path B once dev moved; --head checks a given commit 414ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 376ms
     ✓ --merge-docs merges dev when docs/ is behind 419ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 447ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 622ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 583ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 448ms
     ✓ --merge-docs skips an empty bkit:generate script 355ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 312ms
     ✓ --merge-docs never merges on dev itself 318ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 443ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 499ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 461ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 440ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 281ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 644ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 855ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 797ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 900ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 631ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 860ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 594ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 684ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 452ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 295ms
     ✓ exits 10 when the fetch fails 205ms
     ✓ refuses --merge-docs with --head, and an unknown --head 243ms
     × --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 546ms
     × --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 466ms
     × --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 479ms
     × sync rejects --sentinel resolving outside the repository root before deleting or writing 258ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 374ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 566ms
     ✓ a failed install stops ship (16) 968ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 460ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 410ms
     ✓ exits 10 when the fetch fails 291ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 217ms
     ✓ preserves unlanded file type changes in the shared landed comparison 222ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 492ms
     ✓ names only the file whose branch version never reached dev 475ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 465ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 618ms
     ✓ a path under a directory named : that dev never touched is not reported landed 287ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 187ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 277ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1557ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 909ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 980ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 911ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2496ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2688ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 373ms
     ✓ local: names unpushed dev as the cause when the branch carries it 478ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 525ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1393ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1410ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 928ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5011ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 837ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 962ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 894ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 628ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1276ms
     ✓ land removes the worktree when only the copied .env is untracked 978ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 841ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 897ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1649ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1231ms
     ✓ landPr refuses a main-based PR without retrying 665ms
     ✓ landPr refuses when the PR base is unknown 652ms
     ✓ PR not open (closed): stops (17) at once, no retry 889ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 456ms
     ✓ --attempt names the merge round in a fix commit 490ms
     ✓ commits a rewritten and a deleted tracked file 434ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 384ms
     ✓ reports undeclared and runs nothing with no scripts 292ms
     ✓ reports undeclared and runs nothing with an empty script 239ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 284ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 376ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 262ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 330ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 299ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 334ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 335ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 141ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 167ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 7 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25)
AssertionError: expected { branch: 'feat/1-x', …(14) } to match object { outcome: 'merged', …(5) }
(9 matching properties omitted from actual)

- Expected
+ Received

  {
    "generated": false,
    "merged": true,
    "outcome": "merged",
    "remoteHead": "70eaeaf28ab41d388b5b9d79968a9a9821e0b39d",
-   "sentinel": "docs/plans/202611/logs/1-x/.rebase-failed",
+   "sentinel": null,
    "target": "70eaeaf28ab41d388b5b9d79968a9a9821e0b39d",
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3525:20
    3523|     const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    3524|     expect(r.code).toBe(25);
    3525|     expect(r.json).toMatchObject({
       |                    ^
    3526|       outcome: "merged",
    3527|       merged: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3545:74
    3543|     expect(sha(remoteCase.clone)).toBe(remoteCase.local);
    3544|     expect(sha(remoteCase.origin, "refs/heads/feat/1-x")).toBe(remoteH…
    3545|     expect(fs.existsSync(path.join(remoteCase.clone, FEATURE_SENTINEL)…
       |                                                                          ^
    3546|
    3547|     const localCase = unpublishedDev("local-inherited-sentinel");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict
AssertionError: expected '' to be 'precious content\n' // Object.is equality

- Expected
+ Received

- precious content
-

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3575:46
    3573|     const r = await reconcile(clone, `--sentinel=${FEATURE_SENTINEL}`);
    3574|     expect(r.code).not.toBe(0);
    3575|     expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n"…
       |                                              ^
    3576|     expect(fs.lstatSync(path.join(clone, FEATURE_SENTINEL)).isSymbolic…
    3577|     expect(r.json?.sentinel).toBeFalsy();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25)
AssertionError: expected { branch: 'feat/1-x', …(13) } to match object { outcome: 'merged', …(3) }
(10 matching properties omitted from actual)

- Expected
+ Received

  {
    "generated": false,
    "merged": true,
    "outcome": "merged",
-   "sentinel": "docs/plans/202610/logs/1-x/.rebase-failed",
+   "sentinel": null,
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4094:20
    4092|     const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTI…
    4093|     expect(r.code).toBe(25);
    4094|     expect(r.json).toMatchObject({
       |                    ^
    4095|       outcome: "merged",
    4096|       merged: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4120:55
    4118|     expect(badTarget.code).toBe(2);
    4119|     expect(inMerge(clone)).toBe(true);
    4120|     expect(fs.existsSync(path.join(clone, SENTINEL))).toBe(true);
       |                                                       ^
    4121|
    4122|     const emptyTarget = await run(clone, [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict
AssertionError: expected '' to be 'precious content\n' // Object.is equality

- Expected
+ Received

- precious content
-

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4156:46
    4154|     const r = await run(clone, ["sync", "--merge", `--sentinel=${SENTI…
    4155|     expect(r.code).not.toBe(0);
    4156|     expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n"…
       |                                              ^
    4157|     expect(fs.lstatSync(path.join(clone, SENTINEL)).isSymbolicLink()).…
    4158|     expect(r.json?.sentinel).toBeFalsy();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/7]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > sync rejects --sentinel resolving outside the repository root before deleting or writing
AssertionError: merge sentinel=/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-branches-sentinel-outside-4feQsu/keep.txt: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4181:58
    4179|     ]) {
    4180|       const mergeAttempt = await run(clone, ["sync", "--merge", `--sen…
    4181|       expect(mergeAttempt.code, `merge sentinel=${bad}`).toBe(2);
       |                                                          ^
    4182|       expect(fs.existsSync(externalFile)).toBe(true);
    4183|       expect(fs.readFileSync(externalFile, "utf-8")).toBe("must surviv…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/7]⎯


 Test Files  1 failed (1)
      Tests  7 failed | 311 passed (318)
   Start at  08:24:24
   Duration  120.72s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NX4xQf/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
