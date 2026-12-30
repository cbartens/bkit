Enforced: true
Red: 24
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev replay emits localDev with the routine debug wording" | red | failure: expected { Object (lockHolder, pushed, ...) } to match object { replayed: true, localDev: { …(3) } } (8 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev plain push emits localDev equal" | red | failure: expected { Object (lockHolder, pushed, ...) } to match object { pushed: true, replayed: false, …(1) } (7 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > --mode=dev with nothing to push still emits localDev" | red | failure: expected { lockHolder: null, …(8) } to match object { pushed: false, …(2) } (7 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches force-build > emits localDev null on a feature branch" | red | failure: expected { prNumber: null, …(6) } to have property "localDev" with value null |
| 5 | `.bkit/core/engine/commands/workflow/branches.test.ts` "branches push > a feature-branch push emits localDev null and fetches no dev" | red | failure: expected { Object (lockHolder, pushed, ...) } to have property "localDev" with value null |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line" | red | failure: expected '3e3313a10a7a664e822d565c218bfa3f3c9d5…' to be '85aa438c46bddcab633d1e81e3f9baeed0c4d…' // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing" | red | failure: expected undefined to match object { state: 'pending', …(1) } |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > a blocked local dev sync still exits 0" | red | failure: expected undefined to match object { Object (state, reason) } |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run" | red | failure: expected undefined to match object { state: 'fast-forwarded', …(1) } |
| 6 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close" | red | failure: expected '[bkit-workflows] [bkit-comply] All ru…' to contain 'disk prune' |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn" | red | failure: expected 'cc8ee9da62c39da2d7182be60077e4f1077e9…' to be '333a11769ad2604737a402b332991fcc5a77f…' // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null" | red | failure: --publish=false: expected { row: { …(6) }, …(14) } to have property "localDev" with value null |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn" | red | failure: expected '31e178713cba867b88c532ec4f24e27e3f11f…' to be 'c39c0a2b9fac6b39f21e180f418f4ef3e9470…' // Object.is equality |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing" | red | failure: expected undefined to match object { state: 'fast-forwarded', …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0" | red | failure: expected undefined to match object { state: 'blocked', …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording" | red | failure: expected undefined to match object { state: 'blocked', …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded" | red | failure: expected undefined to match object { state: 'fast-forwarded', …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing" | red | failure: expected undefined to match object { state: 'pending', …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched" | red | failure: expected undefined to match object { state: 'divergent', ahead: 1, …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows handover > abort-mode --push on a feature branch emits localDev null" | red | failure: expected { handover: null, pushed: true, …(6) } to have property "localDev" with value null |
| 7 | `.bkit/core/engine/commands/workflow/roadmap.test.ts` "bkit roadmap mirror > emits localDev after landing the row" | red | failure: expected undefined to match object { state: 'fast-forwarded', …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/runs.test.ts` "bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev" | red | failure: expected undefined to match object { state: 'divergent', ahead: 3, …(1) } |
| 7 | `.bkit/core/engine/commands/workflow/runs.test.ts` "bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev" | red | failure: expected undefined to match object { state: 'divergent', ahead: 4, …(1) } |
| 8 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > every verb reachable from a push to dev declares localDev in its output spec" | red | failure: expected [ 'branches force-build', …(5) ] to deeply equal [] |
| 8 | `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts` "local dev reachability > the walk reaches the known dev pushes" | passed-accepted | passes; accepted by the tests step: the four verbs already reach a push to dev in the current source (pushToDev from land and mirror, runPush from branches push, landEmptyOwnCommits from dispatch), and the walk itself lives in this test file |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (238 tests | 5 failed) 32758ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 132ms
     ✓ rejects missing explicit and ambiguous existing branch selections 98ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 3ms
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
     ✓ refuses package.json 0ms
     ✓ refuses .bkit/config.json 0ms
     ✓ refuses docs/testing.md 0ms
     ✓ refuses docs/plans/202608/234-plan.md 0ms
     ✓ refuses apps/web/data.jsonl 0ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 1ms
     ✓ refuses packages/a/Cargo.lock 0ms
     ✓ classifies only the feature's own plan files as the plan-log shape 3ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 4ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 34ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 176ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 174ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 113ms
     ✓ a refused --continue carries git's own reason 132ms
     ✓ --file records nothing for a refused rebase 108ms
     ✓ refuses a code conflict and aborts the rebase on the spot 124ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 108ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 104ms
     ✓ produces byte-identical output to merge=union 232ms
     ✓ restores a trailing newline so the next append starts on its own line 157ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 152ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 220ms
     ✓ refuses a union that leaves a line which is not JSON 126ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 168ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 166ms
     ✓ refuses a lockfile whose regenerate command fails 141ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 236ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 230ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 218ms
     ✓ refuses and aborts when both sides changed the hand-written region 128ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 155ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 179ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 226ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 128ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 163ms
     ✓ refuses and aborts when a side deleted the install record 134ms
     ✓ refuses a conflicted doc the repo's script does not list 115ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 116ms
     ✓ removes a stale sentinel when the rebase succeeds 157ms
     ✓ exits 4 when no rebase is in progress 41ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 196ms
     ✓ resolves a conflict in each of two replayed commits across rounds 188ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 165ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 237ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 182ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 195ms
     ✓ refuses another feature's plan log and names the rule in the reason 111ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 110ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 221ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 160ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 107ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 161ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 130ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 187ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 111ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 164ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 160ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 186ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 231ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 10ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 31ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 54ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 13ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 11ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 19ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 22ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 23ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 24ms
     ✓ fails closed on an empty --base-sha and writes nothing 2ms
     ✓ fails closed on a missing file 2ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 22ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 1ms
     ✓ stampAnchor: two blocks (both removed) 1ms
     ✓ stampAnchor: close on the line after open (body line kept) 1ms
     ✓ stampAnchor: inline lookalike marker is not a block 1ms
     ✓ stampAnchor: empty field block 1ms
   ✓ branches anchor-read (19)
     ✓ round-trips every field 28ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 2ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 3ms
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 106ms
       ✓ skips (12) with no anchor 97ms
       ✓ skips (12) when the base is unreachable in this clone 105ms
       ✓ skips (12) when nothing landed since the base 101ms
       ✓ runs (0) with the landed path count once dev moved 173ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 108ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 141ms
         ✓ compares with origin/dev when local dev is behind it 179ms
         ✓ names the ref it skipped on when local dev and origin/dev match 93ms
         ✓ errors (2) when --against is given as well 89ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 0ms
     ✓ readAnchor: an empty field reads as the empty string 1ms
     ✓ readAnchor: an empty file has no fields 1ms
   ❯ branches push (27)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 196ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 120ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 139ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 144ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 355ms
     ✓ runs exactly one git push 132ms
     ✓ --set-upstream records the upstream 127ms
     ✓ refuses with no branch checked out 107ms
     ✓ --mode=dev refuses a feature checkout 91ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 241ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 372ms
     ✓ --require-ci pushes as-is when dev has not moved 168ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 272ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 413ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 118ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 103ms
     ✓ --mode=abort pushes when the branch has no open PR 141ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 114ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 98ms
     ✓ --open-pr carries the MCP answer and skips gh 147ms
     ✓ --mode=abort on dev pushes plainly without probing 146ms
     ✓ rejects an unknown mode 107ms
     ✓ the own-commit replay log names a manual step, not git pull --rebase 526ms
     × --mode=dev replay emits localDev with the routine debug wording 565ms
     × --mode=dev plain push emits localDev equal 218ms
     × --mode=dev with nothing to push still emits localDev 345ms
     × a feature-branch push emits localDev null and fetches no dev 206ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 528ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 242ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 289ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 543ms
     ✓ skip-ci HEAD on the replay is refused 195ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 497ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 562ms
     ✓ a level local dev is a plain push, recording nothing extra 224ms
     ✓ a record with no commits pushes nothing 164ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 120ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 163ms
     ✓ a rewritten branch is refused, never forced 168ms
     ✓ refuses dev and main with exit 21 and pushes nothing 106ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 259ms
     ✓ refuses a detached HEAD (exit 5) 111ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 241ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 229ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 229ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 270ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 112ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 251ms
     ✓ an up-to-date branch is a no-op 164ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 233ms
     ✓ a fetch that fails exits 10 116ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 150ms
     ✓ scan-diff still reports a new skip when its test … 150ms
     ✓ scan-diff reports a skip moved onto a different t… 145ms
     ✓ scan-diff does not cancel a skip moved between am… 146ms
     ✓ scan-diff does not spend an unchanged duplicate t… 155ms
     ✓ scan-diff recognizes a renamed test file 159ms
     ✓ scan-diff recognizes a suite moved into a differe… 160ms
     ✓ scan-diff does not let unrelated additions hide a… 150ms
     ✓ scan-diff attributes deletion to its old test ins… 145ms
     ✓ scan-diff consumes each moved assertion once and … 155ms
     ✓ scan-diff does not match identical assertions fro… 154ms
     ✓ scan-diff does not match the same leaf test name … 150ms
     ✓ scan-diff does not match a same-named test with d… 158ms
     ✓ scan-diff does not match a same-named test with c… 153ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 153ms
     ✓ --paths with no match exits 1 139ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 110ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 195ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 214ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 145ms
     ✓ --marker reads a diff over 1 MiB 181ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 177ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 166ms
     ✓ scan-diff finds an added skip 161ms
     ✓ scan-diff ignores a skip predating the base 148ms
     ✓ scan-diff reports a disabled test with its line 163ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 149ms
     ✓ scan-diff ignores a removed comment in a test file 151ms
     ✓ scan-diff ignores an assertion moved within the file 156ms
     ✓ scan-diff still reports a removed assertion 154ms
     ✓ scan-diff reports an assertion re-added only outside the test file 152ms
     ✓ scan-diff finds an added pytest mark skip 160ms
     ✓ scan-diff finds an added unittest skip 147ms
     ✓ scan-diff finds an added bare skip call 149ms
     ✓ scan-diff ignores a quoted skip in a documentation file 136ms
     ✓ scan-diff ignores a marker literal in a non-test source file 150ms
     ✓ scan-diff ignores an assertion whose expectation changed 144ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 144ms
     ✓ scan-diff reports a deleted test file 152ms
     ✓ scan-diff never opens a symlinked test file's outside target 2ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 117ms
   ❯ branches force-build (9)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 246ms
     ✓ a title that already carries the marker is left alone 206ms
     ✓ with no open PR: pushes the marker commit and edits no title 216ms
     ✓ a re-run is deduped: no second marker commit 277ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 323ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 127ms
     ✓ --title-set skips gh entirely 209ms
     × emits localDev null on a feature branch 203ms
     ✓ refuses dev and main (exit 21) 93ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 317ms
     ✓ --attempt names the merge round in a fix commit 290ms
     ✓ commits a rewritten and a deleted tracked file 307ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 232ms
     ✓ reports undeclared and runs nothing with no scripts 139ms
     ✓ reports undeclared and runs nothing with an empty script 142ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 205ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 264ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 140ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 191ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 180ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 193ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 192ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 385ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 94ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 112ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches push > --mode=dev replay emits localDev with the routine debug wording
AssertionError: expected { Object (lockHolder, pushed, ...) } to match object { replayed: true, localDev: { …(3) } }
(8 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "ahead": 1,
-     "behind": 2,
-     "state": "divergent",
-   },
    "replayed": true,
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:2000:20
    1998|     const r = await run(clone, ["push", "--mode=dev"]);
    1999|     expect(r.code, r.err).toBe(0);
    2000|     expect(r.json).toMatchObject({
       |                    ^
    2001|       replayed: true,
    2002|       localDev: { state: "divergent", ahead: 1, behind: 2 },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches push > --mode=dev plain push emits localDev equal
AssertionError: expected { Object (lockHolder, pushed, ...) } to match object { pushed: true, replayed: false, …(1) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "state": "equal",
-     "to": "8abbdc4ce1cb7973a1c1777b7cfa391a545fb306",
-   },
    "pushed": true,
    "replayed": false,
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:2014:20
    2012|     const r = await run(clone, ["push", "--mode=dev"]);
    2013|     expect(r.code, r.err).toBe(0);
    2014|     expect(r.json).toMatchObject({
       |                    ^
    2015|       pushed: true,
    2016|       replayed: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches push > --mode=dev with nothing to push still emits localDev
AssertionError: expected { lockHolder: null, …(8) } to match object { pushed: false, …(2) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
-   "localDev": {
-     "state": "fast-forwarded",
-     "to": "0b9e5ea39121b46d4624ab46bd773508575845c1",
-   },
    "pushed": false,
    "skipped": "no-run-commits",
  }

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:2027:20
    2025|     const r = await run(clone, ["push", "--mode=dev"]);
    2026|     expect(r.code, r.err).toBe(0);
    2027|     expect(r.json).toMatchObject({
       |                    ^
    2028|       pushed: false,
    2029|       skipped: "no-run-commits",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches push > a feature-branch push emits localDev null and fetches no dev
AssertionError: expected { Object (lockHolder, pushed, ...) } to have property "localDev" with value null

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:2044:20
    2042|     const r = await run(clone, ["push", "--mode=feature"], { PATH: wit…
    2043|     expect(r.code, r.err).toBe(0);
    2044|     expect(r.json).toHaveProperty("localDev", null);
       |                    ^
    2045|     expect(fs.readFileSync(calls, "utf-8")).not.toMatch(/(^| )fetch /m…
    2046|     expect(sha(clone, "dev")).toBe(dev);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches force-build > emits localDev null on a feature branch
AssertionError: expected { prNumber: null, …(6) } to have property "localDev" with value null

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3115:20
    3113|     expect(r.code, r.err).toBe(0);
    3114|     expect(r.json).toMatchObject({ pushed: true });
    3115|     expect(r.json).toHaveProperty("localDev", null);
       |                    ^
    3116|   });
    3117|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 233 passed (238)
   Start at  06:28:17
   Duration  33.37s (tests 99%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-7gMOHJ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows-close.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows-close.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows-close.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows-close.test.ts


 RUN  v5.1.2 /home/user/bkit

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts (125 tests | 5 failed) 44458ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 634ms
     ✓ workflows fail before the lock keeps the waiting next label 52ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 49ms
     ✓ merged ship failure preserves label order while replacing stale next labels 46ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 155ms
     ✓ writes no row when status.jsonl does not exist 105ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 95ms
     ✓ aborts a rebase only when one is in progress 204ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 180ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 149ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 180ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 185ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 155ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 177ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 136ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 317ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 112ms
     ✓ --max-exceeded says a handover is due without any sentinel 102ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 81ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 84ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 100ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 50ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 47ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 45ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 49ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 47ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 87ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 79ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 82ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 83ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 75ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 67ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 85ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 73ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 362ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 354ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 177ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 177ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 159ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 161ms
     ✓ skips an error file in the log folder that is a directory 164ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 168ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 160ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 164ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 66ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 79ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 78ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 81ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 65ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 81ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 66ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 64ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 158ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 63ms
     ✓ bkit workflows fail treats an empty --next-step as absent 65ms
     ✓ a debug run in SOAK mode always needs a handover 118ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 225ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 243ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 38ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1371ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 224ms
       ✓ counts subagents of an earlier chat the run's session rows name 202ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 371ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 203ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 406ms
       ✓ records no context block, and still closes, outside a Claude Code session 190ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 219ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 223ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 210ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 205ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 309ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 217ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 206ms
     ✓ records ending held and publish false on the workflow-done row 192ms
     ✓ defaults the close row to ending done 183ms
     ✓ refuses an unknown ending 57ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 187ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 199ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 216ms
     ✓ always writes the telemetry, whatever the runtime 166ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 146ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 194ms
     ✓ an unwritable stats path is logged and never fails the close 172ms
     ✓ appends the completeness row before the workflow-done row 198ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 209ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 186ms
     ✓ writes one completeness row per close 314ms
     ✓ leaves out the previous run's rows that share a second with this run's start 195ms
     ✓ still closes when the completeness check throws 195ms
     ✓ still closes when the completeness row write throws 199ms
     ✓ refuses without status.jsonl and writes nothing 48ms
     ✓ ship: run.pr, size of the squash commit, and coverage 205ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 314ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 202ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 170ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 407ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 196ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 416ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 227ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 243ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 251ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 226ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 216ms
     ✓ --record-step writes the close step's row before workflow-done 142ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 176ms
     ✓ --number without --outbox is a usage error 168ms
     ✓ --flush is ship only 59ms
   ❯ bkit workflows close --flush (ship) (18)
     × fast-forwards local dev after ship DONE and ends finalReturn with the line 735ms
     × a blocked local dev sync still exits 0 707ms
     × a failed frozen install after the fast-forward exits 0 and names the re-run 706ms
     × starts the detached min disk clean-up after the close 715ms
     ✓ preserves newer feature work when closing an already merged PR 712ms
     ✓ preserves unlanded file deletions and ledger additions on close 1415ms
     ✓ preserves dirty work and uncertain branch evidence during close 1296ms
     ✓ preserves a local feature ref changed after its cleanup proof 1052ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 701ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 545ms
     ✓ a close that landed releases the lock 702ms
     ✓ removes the worktree before it releases the lock 708ms
     ❯ close PR (dev refused the push) (5)
       ✓ closePr with base dev still merges 730ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11165ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1588ms
       × an unmerged close PR reports localDev pending and fetches nothing 686ms
       ✓ closePr refuses when the PR base is unknown 560ms
     ✓ leaves a worktree no workflow created, and its branch, in place 593ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > fast-forwards local dev after ship DONE and ends finalReturn with the line
AssertionError: expected '3e3313a10a7a664e822d565c218bfa3f3c9d5…' to be '85aa438c46bddcab633d1e81e3f9baeed0c4d…' // Object.is equality

Expected: "85aa438c46bddcab633d1e81e3f9baeed0c4dcce"
Received: "3e3313a10a7a664e822d565c218bfa3f3c9d5cf5"

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3527:42
    3525|     expect(git(cwd, "rev-parse", "dev")).toBe(tip);
    3526|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", t…
    3527|     const text = String(r.json.finalReturn);
       |                                          ^
    3528|     const line = `Local dev: synced to origin/dev (${tip.slice(0, 7)})…
    3529|     expect(text).toContain(line);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > a blocked local dev sync still exits 0
AssertionError: expected undefined to match object { Object (state, reason) }

- Expected:
{
  "reason": "occupied",
  "state": "blocked",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3545:29
    3543|     expect(r.json.localDev).toMatchObject({ state: "blocked", reason: …
    3544|     expect(git(cwd, "rev-parse", "dev")).toBe(before);
    3545|     expect(git(remote, "show", `dev:${REL}/status.jsonl`)).toContain('…
       |                             ^
    3546|   });
    3547|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > a failed frozen install after the fast-forward exits 0 and names the re-run
AssertionError: expected undefined to match object { state: 'fast-forwarded', …(1) }

- Expected:
{
  "installed": false,
  "state": "fast-forwarded",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3563:29
    3561|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", i…
    3562|     expect(r.json.localDev.line).toContain("the dependency install fai…
    3563|     expect(r.json.localDev.line).toContain("--frozen-lockfile");
       |                             ^
    3564|     expect(git(cwd, "rev-parse", "dev")).toBe(git(remote, "rev-parse",…
    3565|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > starts the detached min disk clean-up after the close
AssertionError: expected '[bkit-workflows] [bkit-comply] All ru…' to contain 'disk prune'

- Expected
+ Received

- disk prune
+ [bkit-workflows] [bkit-comply] All rules pass.
+ [bkit-workflows] [bkit-telemetry] journal looks dead at close: no engine-call rows for this run; the completeness verdict cannot be trusted
+ [bkit-workflows] [bkit-telemetry] chats yielded fewer than 2 timestamps in run window
+ [bkit-workflows] git hooks skipped in the throwaway dev checkout — its declared minimum or full gate runs explicitly
+ [bkit-workflows] installing frozen dependencies in the throwaway dev checkout
+ [bkit-workflows] running pnpm bkit:gate:min
+

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3581:19
    3579|     expect(r.err).toContain("disk prune");
    3580|     const stamps = fs
    3581|       .readdirSync(path.join(cache, "bkit"))
       |                   ^
    3582|       .filter((n) => /^disk-prune-min-.*\.stamp$/.test(n));
    3583|     expect(stamps.length).toBeGreaterThanOrEqual(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > close PR (dev refused the push) > an unmerged close PR reports localDev pending and fetches nothing
AssertionError: expected undefined to match object { state: 'pending', …(1) }

- Expected:
{
  "reason": "close-pr-open",
  "state": "pending",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3866:31
    3864|       expect(r.json.localDev).toMatchObject({ state: "pending", reason…
    3865|       expect(r.json.localDev.line).toContain("landing pending on close…
    3866|       const made = fs.readFileSync(calls, "utf-8").split("\n");
       |                               ^
    3867|       const published = made.findIndex((c) => c.includes(`HEAD:refs/he…
    3868|       expect(published).toBeGreaterThanOrEqual(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 120 passed (125)
   Start at  06:28:53
   Duration  45.19s (tests 99%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-XAECqT/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (222 tests | 10 failed) 78711ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 148ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 416ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 78ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 135ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 68ms
     ✓ writes no limits for a workflow with no ask point 67ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 64ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 95ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 107ms
       ✓ a new run in the same chat gets its own session row 106ms
       ✓ names the host with no session field when the host sets no chat-id variable 73ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 89ms
       ✓ workflows start writes a session row with platform unknown when no host is found 88ms
       ✓ a run resumed in another host gets a second session row naming that host 94ms
     ✓ opens the next run after a finished one, and after another workflow's run 98ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 89ms
     ✓ design / plan / build / debug book in the current worktree 85ms
     ✓ refuses when the lock is live, writing no row 66ms
     ✓ --lock-held checks the lock is ours 82ms
     ✓ rejects an unknown workflow 35ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 77ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 153ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 74ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 79ms
     ✓ an OPEN decision of an earlier run never resurfaces 105ms
     ✓ an OPEN decision mid-build prints its header fields 67ms
     ✓ openDecision carries the Gate header 69ms
     ✓ openDecision carries the Source changed header 71ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 66ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 131ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 66ms
     ✓ openDecision gate is null without the header 68ms
     ✓ openDecision gate ignores a Gate line below the header 64ms
     ✓ reads Test attempt from a tests pause 67ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 208ms
     ✓ handover --post without --question leaves bkit:question unset 108ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 162ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 103ms
     ✓ fail --post drops bkit:question when adding bkit:failed 117ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 410ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 179ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 228ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 999ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 336ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 90ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 156ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 339ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 776ms
     ✓ waiting locates the feature build from main for ship and debug 377ms
     ✓ waiting exits 0 for a completed or failed run 146ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 86ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 246ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 241ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 373ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 82ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 84ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 112ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 76ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 162ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 117ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 170ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 312ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 111ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 190ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 130ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 253ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 120ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 73ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 192ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 188ms
   ❯ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 194ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 186ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 199ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 197ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 158ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 85ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 79ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 493ms
     ✓ --flush with nothing to record commits and pushes nothing 269ms
     ✓ --flush carries the named worktree's logs into the dev commit 475ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 526ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 555ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 541ms
     ✓ closePr titles the PR by the record it carries 551ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11246ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 828ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 868ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 612ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 540ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 531ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 543ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 640ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 831ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10936ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 575ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 601ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 840ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 616ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 580ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 654ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 679ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 626ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 577ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 636ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 592ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 819ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 883ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 894ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 641ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 608ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 801ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 583ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 601ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 186ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 151ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 177ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 168ms
       ✓ --ref, no push → route stop, no message 107ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 132ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 515ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 582ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 483ms
     × --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 849ms
     × --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 502ms
     × --flush from a feature worktree emits localDev with the plain wording 438ms
     × --flush via merged ship-failed PR emits localDev fast-forwarded 764ms
     × --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 565ms
     × --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 552ms
     × abort-mode --push on a feature branch emits localDev null 259ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 538ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 483ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 477ms
     ✓ --push on dev never carries a row whose references name another feature 514ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 469ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 839ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 433ms
     ✓ --push commits in the named worktree, not the checkout it runs from 213ms
     ✓ rejects --push with --flush, and --flush outside ship 41ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1241ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 45ms
     ✓ exits 12 when there is no versioned draft 40ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 37ms
     ✓ stamps the anchor from the runtime-resolved base commit 51ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 64ms
     ✓ promote copies the plan only 42ms
     ✓ rejects a workflow other than design or plan 36ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 72ms
     ✓ names the branch, not the remote-tracking ref, in each URL 71ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 176ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 92ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 77ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 73ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 293ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 94ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 269ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 108ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 96ms
     ✓ a second run's record does not let this FID's close commit 132ms
     ✓ record is present after workflows close and before the push 268ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 527ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 481ms
       ✓ a run closed by workflow-failed keeps no parked copy 503ms
       ✓ a run closed by workflow-done keeps no parked copy 549ms
       ✓ a FAILED run gets no row 513ms
       ✓ a DONE run gets no row 513ms
     ✓ failed handover from dev removes the record and keeps recorded paths 457ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 54ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 60ms
     ✓ a run with no issue holds the prompt alone 64ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 139ms
     ✓ --plan is appended when the file exists and skipped when it does not 74ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 130ms
     ✓ a missing prompt file exits 13 65ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 79ms
     ✓ a grill file that was never appended is appended once, after a blank line 57ms
     ✓ a workflow with no grill file writes exactly the sections 57ms
   ❯ bkit workflows close --final-return (11)
     × a build close re-observes local dev and adds its line to finalReturn 319ms
     × a debug close re-observes local dev and adds its line to finalReturn 273ms
     × a held local-only build close skips syncLocalDev and emits localDev null 290ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 247ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 184ms
     ✓ puts each --line after the summary, in flag order 185ms
     ✓ refuses --final-return without --summary-file 35ms
     ✓ --summary prints the file and keeps a copy in --outbox 194ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 194ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 37ms
     ✓ a missing summary file exits 13 before anything is written 33ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 49ms
     ✓ a folder outside the outbox sessions folder is kept 49ms
     ✓ without --session-dir prints no sessionRemoved 42ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 20ms
     ✓ lists ship-failure rows from a run started before their removal 5ms
     ✓ counts an assumed item in an engine file once 14ms
     ✓ summary is FAIL when a plan task is not done 6ms
     ✓ summary is CONCERNS when a deferral was written 6ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 9ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 7ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 9ms
     ✓ summary recommends /bkit-debug on FAIL 12ms
     ✓ summary reports the last attempt 6ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 6ms
     ✓ a design summary carries the organised design's open questions 6ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 8ms
     ✓ ship rolls up choice rows written after a resumed ship run started 6ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 72ms
     ✓ a resumed start with another session keeps the run's first link 107ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 83ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 324ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 116ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 271ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 121ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 342ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 101ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 64ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 124ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 86ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 112ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 142ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 61ms

⎯⎯⎯⎯⎯⎯ Failed Tests 10 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing
AssertionError: expected undefined to match object { state: 'fast-forwarded', …(1) }

- Expected:
{
  "state": "fast-forwarded",
  "to": "d543aab6203628c4ae9243576dca13641c116379",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4074:29
    4072|     const first = git(remote, "rev-parse", "dev~1");
    4073|     const second = git(remote, "rev-parse", "dev");
    4074|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", t…
       |                             ^
    4075|     expect(git(cwd, "rev-parse", "dev")).toBe(second);
    4076|     expect(r.json.localDev.line).toContain(second.slice(0, 7));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0
AssertionError: expected undefined to match object { state: 'blocked', …(1) }

- Expected:
{
  "reason": "edited-files",
  "state": "blocked",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4089:29
    4087|     const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "…
    4088|     expect(r.code, r.err).toBe(0);
    4089|     expect(r.json.localDev).toMatchObject({ state: "blocked", reason: …
       |                             ^
    4090|     expect(r.json.localDev.line).toContain("expected after a failure h…
    4091|     expect(git(cwd, "rev-parse", "dev")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > --flush from a feature worktree emits localDev with the plain wording
AssertionError: expected undefined to match object { state: 'blocked', …(1) }

- Expected:
{
  "reason": "edited-files",
  "state": "blocked",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4102:29
    4100|     const r = await run(wt, wf("handover", "ship", `--month=${M}`, "--…
    4101|     expect(r.code, r.err).toBe(0);
    4102|     expect(r.json.localDev).toMatchObject({ state: "blocked", reason: …
       |                             ^
    4103|     const { line } = r.json.localDev;
    4104|     expect(line).toContain(git(remote, "rev-parse", "dev").slice(0, 7)…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > --flush via merged ship-failed PR emits localDev fast-forwarded
AssertionError: expected undefined to match object { state: 'fast-forwarded', …(1) }

- Expected:
{
  "state": "fast-forwarded",
  "to": "6de9ca524cf9bc29eef4956655895c8cc00d7410",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4120:29
    4118|     expect(gh.calls().filter((c) => c.startsWith("pr create"))).toEqua…
    4119|     const tip = git(remote, "rev-parse", "dev");
    4120|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", t…
       |                             ^
    4121|     expect(git(cwd, "rev-parse", "dev")).toBe(tip);
    4122|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > --flush via unmerged ship-failed PR emits localDev pending and fetches nothing
AssertionError: expected undefined to match object { state: 'pending', …(1) }

- Expected:
{
  "reason": "close-pr-open",
  "state": "pending",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4139:29
    4137|     );
    4138|     expect(r.code, r.err).toBe(0);
    4139|     expect(r.json.localDev).toMatchObject({ state: "pending", reason: …
       |                             ^
    4140|     expect(r.json.localDev.line).toContain("close PR #9");
    4141|     const made = fs.readFileSync(calls, "utf-8").split("\n");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched
AssertionError: expected undefined to match object { state: 'divergent', ahead: 1, …(1) }

- Expected:
{
  "ahead": 1,
  "behind": 1,
  "state": "divergent",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4164:29
    4162|     const r = await run(cwd, wf("handover", "debug", `--month=${M}`, "…
    4163|     expect(r.code, r.err).toBe(0);
    4164|     expect(r.json.localDev).toMatchObject({ state: "divergent", ahead:…
       |                             ^
    4165|     expect(git(cwd, "rev-parse", "dev")).toBe(fix);
    4166|     const parked = path.resolve(

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows handover > abort-mode --push on a feature branch emits localDev null
AssertionError: expected { handover: null, pushed: true, …(6) } to have property "localDev" with value null

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:4184:20
    4182|     expect(r.code, r.err).toBe(0);
    4183|     expect(r.json).toMatchObject({ pushed: true });
    4184|     expect(r.json).toHaveProperty("localDev", null);
       |                    ^
    4185|     expect(git(cwd, "rev-parse", "dev")).toBe(local);
    4186|     expect(git(cwd, "rev-parse", "origin/dev")).toBe(tracked);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close --final-return > a build close re-observes local dev and adds its line to finalReturn
AssertionError: expected 'cc8ee9da62c39da2d7182be60077e4f1077e9…' to be '333a11769ad2604737a402b332991fcc5a77f…' // Object.is equality

Expected: "333a11769ad2604737a402b332991fcc5a77f765"
Received: "cc8ee9da62c39da2d7182be60077e4f1077e971a"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5354:19
    5352|     const { r, tip, local, text, line, order } = await closeBehindDev(…
    5353|     expect(r.code, r.err).toBe(0);
    5354|     expect(local).toBe(tip);
       |                   ^
    5355|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", t…
    5356|     expect(text).toContain(line);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close --final-return > a debug close re-observes local dev and adds its line to finalReturn
AssertionError: expected '31e178713cba867b88c532ec4f24e27e3f11f…' to be 'c39c0a2b9fac6b39f21e180f418f4ef3e9470…' // Object.is equality

Expected: "c39c0a2b9fac6b39f21e180f418f4ef3e947014a"
Received: "31e178713cba867b88c532ec4f24e27e3f11ff1d"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5364:19
    5362|     const { r, tip, local, text, line, order } = await closeBehindDev(…
    5363|     expect(r.code, r.err).toBe(0);
    5364|     expect(local).toBe(tip);
       |                   ^
    5365|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", t…
    5366|     expect(text).toContain(line);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close --final-return > a held local-only build close skips syncLocalDev and emits localDev null
AssertionError: --publish=false: expected { row: { …(6) }, …(14) } to have property "localDev" with value null

- Expected:
null

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5381:28
    5379|       );
    5380|       expect(r.code, r.err).toBe(0);
    5381|       expect(r.json, flag).toHaveProperty("localDev", null);
       |                            ^
    5382|       expect(r.json.finalReturn, flag).not.toContain("Local dev:");
    5383|       expect(git(cwd, "rev-parse", "origin/dev"), flag).toBe(tracked);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯


 Test Files  1 failed (1)
      Tests  10 failed | 212 passed (222)
   Start at  06:29:40
   Duration  79.48s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-Rmle4j/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/roadmap.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/roadmap.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/roadmap.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/roadmap.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/roadmap.test.ts (46 tests | 1 failed) 2744ms
   ✓ bkit roadmap fold (tests/roadmap-fold.bats) (27)
     ✓ row 5: bootstrap creates docs/roadmap.md with every marker block; notes-post is last 9ms
     ✓ row 1: projects each FID under its folded latest status 3ms
     ✓ row 2: deterministic, idempotent regenerate; a BUILT row survives a later fold 6ms
     ✓ row 3: SHIPPED moves to Shipped; ABANDONED hidden everywhere; a same-key append moves sections 3ms
     ✓ row 4: a malformed ledger is fail-open — exit 0, logged, board never blank 2ms
     ✓ row 4 (fixed): one malformed line skips only that row 2ms
     ✓ row 4b: absent ledger exits 0 and bootstraps the board, saying so 1ms
     ✓ row 6: consumer text above and below the marker blocks survives a regenerate 3ms
     ✓ notes: bootstrap brackets bkit and analysis with two notes blocks 2ms
     ✓ notes: a stray docs/tracker.jsonl renders no tracker block 2ms
     ✓ notes: user text in both notes blocks survives a regenerate exactly once 3ms
     ✓ notes: a board without notes markers gains them, keeping head, analysis and tail 3ms
     ✓ row 19: duplicate ledger lines fold to one row; a deleted board rebuilds identically 2ms
     ✓ row 23: Shipped caps at 10, newest first; a mid-ship FID stays in its active section 2ms
     ✓ Shipped ranks on shippedAt with a ts fallback; a backfill does not evict a recent ship 2ms
     ✓ row 25: self-heals a mangled marker pair without swallowing consumer text 1ms
     ✓ row 26: first fold over a hand-authored board keeps it in notes-post 4ms
     ✓ row 27: a board that already carries markers is NOT re-bootstrapped 2ms
     ✓ an unwritable board is fail-open: exit 0, written false 1ms
     ✓ --root points the fold at another checkout 2ms
     ✓ DEBUGGED rows land under Debug; a null summary falls back to the FID, an empty one stays empty 1ms
     ✓ whitespace-only notes and analysis bodies are re-seeded, not carried as blanks 2ms
     ✓ carries notes and analysis verbatim, keeps a custom title, and folds the tail under an existing notes-post body 2ms
     ✓ an empty board file and an empty ledger file still fold to a full board 1ms
     ✓ an end marker above its start marker loses no consumer line 2ms
     ✓ text after the last marker with no final newline is folded into notes-post 1ms
     ✓ a union merge's second refresh line is gone after the next fold 2ms
   ✓ project (2)
     ✓ orders legacy ISO-string ts rows instead of failing 1ms
     ✓ buckets in key order, the last row of equal ts winning 1ms
   ✓ bkit roadmap feature (7)
     ✓ appends the workflow's feature row and re-renders the board 10ms
     ✓ takes --status and --step, and re-appends a printed row verbatim with --row 8ms
     ✓ carries firstTs forward and counts updates from the feature's earlier rows 6ms
     ✓ refuses a missing fid, an unknown workflow without --status, and an invalid row 2ms
     ✓ is fail-open: an unwritable ledger is logged and the command still exits 0 5ms
     ✓ --strict exits 1 when the row did not land, 0 when it did 10ms
     ✓ roadmap feature stamps summary on new feature rows and refuses summaryless row input 9ms
   ❯ bkit roadmap mirror (9)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 395ms
     × emits localDev after landing the row 335ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 308ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 331ms
     ✓ never touches the main checkout and never pushes its local dev commits 352ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 106ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 351ms
     ✓ a refused dev push is logged, never fails the close 345ms
     ✓ an unreachable remote is logged, never fails the close 98ms
   ✓ related utilities line (1)
     ✓ roadmap header and audit-generate final message use the same words 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/roadmap.test.ts > bkit roadmap mirror > emits localDev after landing the row
AssertionError: expected undefined to match object { state: 'fast-forwarded', …(1) }

- Expected:
{
  "state": "fast-forwarded",
  "to": "0cba42284e66ccaa2d74e1ccae6162641c04213f",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/roadmap.test.ts:759:29
    757|     expect(r.code, r.err).toBe(0);
    758|     const tip = git(remote, "rev-parse", "dev");
    759|     expect(r.json.localDev).toMatchObject({ state: "fast-forwarded", t…
       |                             ^
    760|     expect(r.json.localDev.line).toContain(tip.slice(0, 7));
    761|     expect(git(main, "rev-parse", "dev")).toBe(tip);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 45 passed (46)
   Start at  06:31:02
   Duration  3.17s (tests 91%, transform 4%, import 4%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-zZitec/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/runs.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/runs.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/runs.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/runs.test.ts (235 tests | 2 failed) 19192ms
   ✓ Markdown CI references (5)
     ✓ preserves the identity of actions/runs/123 5ms
     ✓ preserves the identity of actions/runs/123/attempts/2 1ms
     ✓ preserves the identity of pull/456 1ms
     ✓ still rejects distinct run references in Markdown 1ms
     ✓ still rejects malformed IDs and attempts inside links 1ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 617ms
   ✓ preserves the requested event for selected-workflow verification 300ms
   ✓ requires selected other-workflow success at the exact pushed head 954ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 392ms
     ✓ saves the failed job count without the capstone job 107ms
     ✓ a CI selection keeps the failed job names, capstone left out 201ms
     ✓ counts the capstone job when it is the only failed job 105ms
     ✓ saves no failed job count when no job failed 101ms
     ✓ counts fallback evidence jobs without the capstone job 20ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 26ms
     ✓ filters branch and PR discovery by configured workflow and exact head 235ms
     ✓ freezes explicit workflow run attempt and all failed job pages 97ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 480ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 535ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 51ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 53ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 54ms
     ✓ rejects a workflow result count smaller than its returned records 64ms
     ✓ validates normalized fallback evidence against the requested identity 54ms
   ✓ fixture gh stub (10)
     ✓ runs?head_sha=green-capstone returns the captured workflow_runs list 12ms
     ✓ runs/<id>/jobs returns the captured jobs list, --paginate is accepted 17ms
     ✓ runs?head_sha=<unknown> returns total_count 0 (no-run shape) 10ms
     ✓ BKIT_FAKE_GH_API_ERROR=1: every api call exits 1 with stderr 9ms
     ✓ rate_limit returns the requested fixture state 9ms
     ✓ non-api argv exits non-zero (loud on an unmocked boundary) 9ms
     ✓ BKIT_FAKE_RATELIMITED=1: the run list fails rate-limit-shaped, rate_limit still answers 20ms
     ✓ --paginate emits one document per page; --slurp collapses them into an array 35ms
     ✓ rejects a '../'-laden SHA (no path traversal out of the runs dir) 11ms
     ✓ pr view is keyed by --repo; without it the checkout fixture is read 25ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 298ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 266ms
     ✓ checks the named repository base and fails closed on missing evidence 109ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 68ms
     ✓ rejects MCP green runs from another workflow at the same head 74ms
     ✓ rejects MCP capstone jobs belonging to another run 108ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 118ms
     ✓ accepts a green capstone at the head (exit 0) and says so 33ms
     ✓ rejects a failed run (12) 35ms
     ✓ rejects no run at the head (10) 18ms
     ✓ rejects runs that have not completed (11) 17ms
     ✓ rejects a green run at a superseded head (14), given --branch 27ms
     ✓ --fetch refreshes origin/<branch> before gating 123ms
     ✓ --fetch needs --branch (2) 1ms
     ✓ without --branch a superseded head is 10, not 14 (no invented attribution) 14ms
     ✓ rejects a run without the capstone job (13) 32ms
     ✓ rejects a cancelled run (15) 16ms
     ✓ rejects a green run whose capstone concluded 'cancelled' (12) 31ms
     ✓ rejects a green run whose capstone concluded 'skipped' (12) 29ms
     ✓ rejects a green run whose capstone concluded 'timed_out' (12) 30ms
     ✓ rejects a green run whose capstone concluded 'neutral' (12) 26ms
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 28ms
     ✓ rejects a green run whose capstone concluded 'stale' (12) 28ms
     ✓ rejects a green run whose capstone concluded 'startup_failure' (12) 29ms
     ✓ exit 12 failed steps (10)
       ✓ a stale register alone is regenerable; the capstone is left out 32ms
       ✓ both floor steps failing is regenerable 33ms
       ✓ any failed step off the list makes the whole result unregenerable 25ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 26ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 31ms
       ✓ a job that concluded 'cancelled' with no failed step is {job}/ and unregenerable 27ms
       ✓ a timed-out step counts as failed 31ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 55ms
       ✓ a step name alone does not match a {job}/{step} entry in another job 28ms
       ✓ refusals other than a failed run carry no failed steps 15ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 39ms
       ✓ logs the disagreement when the resolved repo differs from --repo 25ms
     ✓ skipped lanes (16 is opt-in) (5)
       ✓ a skipped lane alone does not refuse — the capstone's green settles it — but is reported 26ms
       ✓ refuses a skipped lane named in bkit.testing.ciRequired (16) 26ms
       ✓ a required lane naming a different lane does not refuse 25ms
       ✓ refuses when any of several required lanes was skipped 26ms
       ✓ sees a skipped lane on page 2 of a paginated jobs list, and the capstone on page 1 26ms
     ✓ a newer in-flight re-dispatch does not mask a completed green at the head 27ms
     ✓ tells an API error (20) from no run (10) 51ms
     ✓ shapes a rate-limit refusal from rate_limit (20) 22ms
     ✓ stderr noise on a successful gh call does not corrupt the JSON read 30ms
     ✓ an unparseable jobs response is an API error (20), not a missing capstone (13) 26ms
     ✓ gh missing from PATH exits 80 (use the MCP fallback), not an API error 7ms
     ✓ BKIT_SHIP_GATE_OVERRIDE (4)
       ✓ pinned to the refused head turns the refusal into 0 and appends the audit row 30ms
       ✓ a different SHA is ignored — the refusal stands 30ms
       ✓ honoured with no status file (no crash), the row goes to stderr 31ms
       ✓ an unwritable status file still exits 0 and emits the row to stderr (never invisible) 32ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 55ms
       ✓ bkit.testing.ciRequired resolves from package.json 30ms
       ✓ absent ciRequired means no refusal 30ms
       ✓ a malformed ciRequired falls back to none, never crashes 34ms
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 64ms
     ✓ missing --head is a usage error (2) 2ms
     ✓ an empty --head= is a usage error (2), not a gate refusal 6ms
     ✓ --event (5)
       ✓ --event push ignores a pull_request run: no push run is 10, not 11 16ms
       ✓ without --event the in-flight pull_request run reads as in progress (11) 16ms
       ✓ --event push selects the green push run beside an in-flight pull_request run 32ms
       ✓ --event push reds on a failed push run even when a newer pull_request run is green 28ms
       ✓ without --event the newer green pull_request run masks the failed push run 28ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 55ms
       ✓ a run still in progress whose capstone already passed passes 41ms
       ✓ a capstone still running is in progress (11) 25ms
       ✓ a failed capstone fails (12) even when every other job passed 27ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 52ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 55ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 122ms
       ✓ a source change past the validated head refuses (17) and names the path 32ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 56ms
       ✓ --validated equal to --head is the plain head check 32ms
       ✓ --validated without --month / --fid is a usage error (2) 10ms
       ✓ a validated sha that is not an ancestor refuses (17) 22ms
   ✓ bkit runs mirror (18)
     ✓ green push run capstone -> 0 2ms
     ✓ waits through in-progress polls, then mirrors green 1ms
     ✓ waits through in-progress polls, then mirrors red (1) 1ms
     ✓ gate 12 (red) -> 1 with the gate's reason 1ms
     ✓ gate 15 (cancelled) -> 1 with the gate's reason 1ms
     ✓ gate 13 (capstone absent) -> 1 with the gate's reason 1ms
     ✓ gate 16 (required lane skipped) -> 1 with the gate's reason 1ms
     ✓ gate 7 (unknown gate exit (never a pass)) -> 1 with the gate's reason 1ms
     ✓ no push run past the absent window -> 3 naming [skip ci]; a superseded answer (14) counts as absent 1ms
     ✓ no push run yet inside the absent window keeps waiting 1ms
     ✓ still in progress at --max-minutes -> 4 1ms
     ✓ two API errors are retried; the third in a row -> 20 1ms
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 37ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 37ms
     ✓ e2e: green push run beside the PR's own in-flight run -> 0 31ms
     ✓ e2e: a red push run is not masked by a newer green PR run -> 1 33ms
     ✓ e2e: only the PR's own run exists -> absent, not in progress (3) 22ms
     ✓ usage: missing --head or a non-numeric minute value exits 2 2ms
   ✓ bkit runs wait (10)
     ✓ the dispatch probe matches the capstone's lane namespace, case-insensitive, by name or context 1ms
     ✓ is bounded: ceil(budget / interval) attempts, no sleep after the last 1ms
     ✓ found stops polling; every poll erroring is err with allErrored 1ms
     ✓ a sleep that overruns its window is blocked: hand the poll to the agent 1ms
     ✓ PR completed = no open checks; run targets are head-anchored 1ms
     ✓ CLI: found exits 0; --once not found exits 81 (end the turn, call again) 37ms
     ✓ CLI: the run probe reads the configured CI workflow, and --dispatch-if-absent triggers it 30ms
     ✓ CLI: a failed gh workflow run exits 5 31ms
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1035ms
     ✓ CLI: usage errors exit 2 7ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 99ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 152ms
     ✓ a failed re-trigger push names the cause in the log 97ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 191ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 331ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 137ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 85ms
     ✓ gh-error: every poll errored 26ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 131ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 127ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 72ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 171ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 178ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 95ms
     ✓ CLI: verdict JSON, body scan, exit codes 136ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 90ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 15ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 26ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 22ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 23ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 22ms
   ❯ bkit runs dispatch on dev (a debug run in place) (10)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 283ms
     × empty re-trigger via landEmptyOwnCommits emits localDev 262ms
     × non-empty re-trigger via pushBranch emits localDev 579ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 195ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 194ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 204ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 123ms
     ✓ re-trigger on dev only uses the record of its own FID 47ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 90ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 75ms
   ✓ bkit runs declared (2)
     ✓ exit 0 when .github/workflows/<bkit.testing.ciWorkflow> exists, 1 when not 13ms
     ✓ the default bkit-ci.yml counts when no bkit.testing.ciWorkflow is configured 5ms
   ✓ scanBody (8)
     ✓ flags [skip ci] inherited into the landed commit body 19ms
     ✓ flags [ci skip] inherited into the landed commit body 19ms
     ✓ flags [no ci] inherited into the landed commit body 19ms
     ✓ flags [skip actions] inherited into the landed commit body 20ms
     ✓ flags [actions skip] inherited into the landed commit body 19ms
     ✓ flags [SKIP CI] inherited into the landed commit body 20ms
     ✓ passes a clean body, and a deliberate token in the SUBJECT (docs-only close) 39ms
     ✓ an empty or unreadable sha is an error, not a clean result 21ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --pr gates the PR's current head 47ms
     ✓ --pr refuses a title carrying a skip token (18) and --record writes the refusal row 17ms
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 105ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 79ms
     ✓ --snapshot without --repo leaves its run list unscoped 43ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 45ms
     ✓ a refused capstone records FAIL with its reason 43ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 41ms
     ✓ --capstone-only --record writes no ship-merge-ci row while no run yet: exit no-run-at-this-head is not a verdict 28ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1076ms
       ✓ a wait that runs out exits 11 and writes no ship-merge-ci row 59ms
       ✓ an unreadable squash commit is an API error (20) before any wait 15ms
       ✓ needs --squash-of 1ms
     ✓ an unreadable PR is an API error (20) with no head 12ms
     ✓ takes exactly one of --head, --pr, --squash-of 5ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 87ms
       ✓ without --repo no call gains a --repo flag 85ms
       ✓ repoScopedGh appends --repo to workflow run, leaves gh api alone, and is a no-op without a repo 1ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 349ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 57ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 48ms
     ✓ refuses an unknown --reason 48ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 60ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 76ms
     ✓ ref uppercases a Linear or Jira key 1ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 45ms
     ✓ CI_DEV refuses the slug "../../etc" (exit 9) 17ms
     ✓ CI_DEV refuses the slug "12;rm -rf" (exit 9) 18ms
     ✓ CI_DEV refuses the slug "a/b" (exit 9) 18ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 60ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 62ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 68ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 82ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 81ms
     ✓ debug: a failure test run is a failed run 78ms
     ✓ debug: a timed_out test run is a failed run 86ms
     ✓ debug: a startup_failure test run is a failed run 100ms
     ✓ debug: a test run still in progress or cancelled is not returned 93ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 86ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 76ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 168ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 31ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 96ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 139ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 107ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 88ms
     ✓ --file and --step go together 66ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 459ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 103ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 92ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 87ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 106ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 112ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 108ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 116ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 114ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 122ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs dispatch on dev (a debug run in place) > empty re-trigger via landEmptyOwnCommits emits localDev
AssertionError: expected undefined to match object { state: 'divergent', ahead: 3, …(1) }

- Expected:
{
  "ahead": 3,
  "behind": 2,
  "state": "divergent",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:2988:31
    2986|       expect(r.code, r.err).toBe(0);
    2987|       // Local dev keeps its foreign commit and both originals; origin…
    2988|       expect(r.json.localDev).toMatchObject({ state: "divergent", ahea…
       |                               ^
    2989|       expect(r.json.localDev.line).toContain(remoteTip().slice(0, 7));
    2990|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/runs.test.ts > bkit runs dispatch on dev (a debug run in place) > non-empty re-trigger via pushBranch emits localDev
AssertionError: expected undefined to match object { state: 'divergent', ahead: 4, …(1) }

- Expected:
{
  "ahead": 4,
  "behind": 3,
  "state": "divergent",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/runs.test.ts:3007:31
    3005|       expect(r.code, r.err).toBe(0);
    3006|       expect(gitIn(remote, "show", "dev:fix.txt")).toBe("fix");
    3007|       expect(r.json.localDev).toMatchObject({ state: "divergent", ahea…
       |                               ^
    3008|       expect(r.json.localDev.line).toContain(remoteTip().slice(0, 7));
    3009|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 233 passed (235)
   Start at  06:31:07
   Duration  19.92s (tests 97%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-YzDNAR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/repo/local-dev-reachability.test.ts

```

## Runner output — `.bkit/core/engine/audits/repo/local-dev-reachability.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/repo/local-dev-reachability.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/repo/local-dev-reachability.test.ts (2 tests | 1 failed) 2706ms
   ❯ local dev reachability (2)
     × every verb reachable from a push to dev declares localDev in its output spec 16ms
     ✓ the walk reaches the known dev pushes 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/local-dev-reachability.test.ts > local dev reachability > every verb reachable from a push to dev declares localDev in its output spec
AssertionError: expected [ 'branches force-build', …(5) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "branches force-build",
+   "branches push",
+   "roadmap mirror",
+   "runs dispatch",
+   "workflows close",
+   "workflows handover",
+ ]

 ❯ .bkit/core/engine/audits/repo/local-dev-reachability.test.ts:295:63
    293|   it("every verb reachable from a push to dev declares localDev in its…
    294|     expect(found.broken).toEqual([]);
    295|     expect(found.verbs.filter((id) => !declaresLocalDev(id))).toEqual(…
       |                                                               ^
    296|   });
    297|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 1 passed (2)
   Start at  06:31:29
   Duration  3.42s (tests 82%, import 10%, transform 7%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-tJuAU1/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
