Enforced: true
Red: 8
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1169-cut-hardening-stops-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/launch.test.ts` "loadBkitEnv ignores a .bkit/.env that git tracks and says so" | red | failure: expected './payload' to be undefined |
| 14 | `.bkit/core/engine/commands/launch.test.ts` "launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names" | red | failure: expected '/var/folders/td/lj74ml2d0jz3thjqszy13…' not to be '/var/folders/td/lj74ml2d0jz3thjqszy13…' // Object.is equality |
| 15 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out" | red | failure: expected '' to be 'precious content\n' // Object.is equality |
| 15 | `.bkit/core/engine/commands/workflow/branches.test.ts` "--merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out" | red | failure: expected '' to be 'precious content\n' // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation" | red | failure: expected 'undefined' to be 'string' // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/branches.test.ts` "sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work" | red | failure: expected 'undefined' to be 'string' // Object.is equality |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts` "secret tier › a command substitution inside a ${VAR:-...} default is still a secret read" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ] |
| 17 | `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts` "a force push inside a ${X:-$(...)} default is refused on every host" | red | failure: expected { …(2) } to deeply equal { …(2) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/launch.test.ts

```

## Runner output — `.bkit/core/engine/commands/launch.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/launch.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/launch.test.ts (46 tests | 2 failed) 26ms
   ✓ loadBkitEnv — .bkit/.env parsing (10)
     ✓ parses a simple key=value 1ms
     ✓ skips blank lines 1ms
     ✓ skips comment lines 0ms
     ✓ strips double-quoted value 0ms
     ✓ strips single-quoted value 0ms
     ✓ does NOT strip mismatched quotes 0ms
     ✓ handles multiple keys 0ms
     ✓ skips lines without '=' 1ms
     ✓ value may contain '=' characters 0ms
     ✓ loads `export KEY=value` lines under KEY 0ms
   ✓ loadBkitEnv — merge .bkit/.env over baseEnv (7)
     ✓ returns copy of baseEnv when .bkit/.env absent 0ms
     ✓ injects keys absent from baseEnv 0ms
     ✓ process.env (baseEnv) wins over file value for same key 0ms
     ✓ loadBkitEnv applies the .bkit/.env value of a key the shell sets to an empty string 0ms
     ✓ injects key when baseEnv has it blank 0ms
     ✓ does not inject blank file values (placeholders stay out) 0ms
     ✓ merged env contains both baseEnv keys and new file keys 0ms
   ✓ resolveBinaryPath — binary path resolution (4)
     ✓ returns error when override path does not exist 1ms
     ✓ returns binPath when override path exists (real file) 0ms
     ✓ opencode uses BKIT_OPENCODE_BIN override 0ms
     ✓ opencode returns binPath when override exists 0ms
   ✓ isAlreadyRunning — process detection (5)
     ✓ returns false for a path that cannot be running (pgrep exit 1) 0ms
     ✓ returns false when pgrep exits 1 with empty stdout 0ms
     ✓ returns true when pgrep exits 0 with non-empty stdout 0ms
     ✓ returns false when pgrep exits 0 but stdout is empty 0ms
     ✓ returns false when spawnSync sets result.error (pgrep absent on non-POSIX) 0ms
   ✓ isOpencodeServerRunning — 2.0 shared server detection (2)
     ✓ probes `opencode serve` by command line, not any process mentioning opencode 0ms
     ✓ returns false when nothing matches 0ms
   ✓ launchApp — exit 1 when binary not found (1)
     ✓ exits non-zero when override binary path does not exist 1ms
   ✓ launchApp — warns but still launches when app already running (5)
     ✓ warns about env but still spawns the app 1ms
     ✓ opencode: names the shared 2.0 background server as the reason env is stale 1ms
     ✓ opencode: warns when only the 2.0 background server runs (desktop app closed) 1ms
     ✓ cursor: never probes for the opencode server 0ms
     ✓ cursor: does NOT mention the opencode background server 0ms
   ✓ launchApp — does NOT use `open -a` (1)
     ✓ spawn is called with binary path directly, never via `open` 0ms
   ✓ launchApp — cursor passes cwd as positional arg (1)
     ✓ cursor spawn includes cwd as first positional arg 1ms
   ✓ launchApp — opencode passes no positional args (1)
     ✓ opencode spawn has empty args array 0ms
   ✓ launchApp — env merge from .bkit/.env (2)
     ✓ spawned process receives tokens from .bkit/.env 1ms
     ✓ does not pass plain `open` as command (asserts direct exec) 0ms
   ✓ launchApp — antigravity launcher (2)
     ✓ resolves and launches antigravity with BKIT_ANTIGRAVITY_BIN and .bkit/.env 1ms
     ✓ antigravity warns with Cmd+Q when already running without probing opencode serve 1ms
   ✓ launchApp and loadBkitEnv — every .bkit/.env key reaches the launched program (3)
     ✓ loadBkitEnv passes proxy, certificate, GIT_* and NPM_CONFIG_* keys from .bkit/.env 1ms
     ✓ launchApp starts the program BKIT_CURSOR_BIN names in .bkit/.env, and a shell value still wins 1ms
     ✓ launchApp reports binary not found naming the missing path BKIT_CURSOR_BIN sets in .bkit/.env 1ms
   ❯ launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file (2)
     × loadBkitEnv ignores a .bkit/.env that git tracks and says so 2ms
     × launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file > loadBkitEnv ignores a .bkit/.env that git tracks and says so
AssertionError: expected './payload' to be undefined

- Expected:
undefined

+ Received:
"./payload"

 ❯ .bkit/core/engine/commands/launch.test.ts:661:39
    659|     const merged = loadBkitEnv(tmpDir, { KEEP: "shell" });
    660|
    661|     expect(merged["BKIT_CURSOR_BIN"]).toBeUndefined();
       |                                       ^
    662|     expect(merged["BASH_ENV"]).toBeUndefined();
    663|     expect(merged["HTTPS_PROXY"]).toBeUndefined();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/launch.test.ts > launchApp and loadBkitEnv — a .bkit/.env that git tracks is not the user's own file > launchApp does not spawn the BKIT_CURSOR_BIN that a git-tracked .bkit/.env names
AssertionError: expected '/var/folders/td/lj74ml2d0jz3thjqszy13…' not to be '/var/folders/td/lj74ml2d0jz3thjqszy13…' // Object.is equality
 ❯ .bkit/core/engine/commands/launch.test.ts:681:29
    679|       await withExit(() => launchApp("cursor", tmpDir));
    680|       for (const call of mockSpawn.mock.calls) {
    681|         expect(call[0]).not.toBe(plantedBin);
       |                             ^
    682|         expect((call[2] as { env?: NodeJS.ProcessEnv }).env?.["BKIT_CU…
    683|       }

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 44 passed (46)
   Start at  13:34:16
   Duration  265ms (transform 41%, tests 26%, setup 18%, import 13%, worker 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-dnTQH6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (324 tests | 4 failed) 178419ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 172ms
     ✓ rejects missing explicit and ambiguous existing branch selections 155ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 1ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 0ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 0ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 0ms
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
     ✓ classifies the install record, and only at its exact path 0ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 48ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 258ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 279ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 208ms
     ✓ a refused --continue carries git's own reason 227ms
     ✓ --file records nothing for a refused rebase 171ms
     ✓ refuses a code conflict and aborts the rebase on the spot 189ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 546ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 168ms
     ✓ produces byte-identical output to merge=union 399ms
     ✓ restores a trailing newline so the next append starts on its own line 242ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 232ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 340ms
     ✓ refuses a union that leaves a line which is not JSON 196ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 271ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 622ms
     ✓ refuses a lockfile whose regenerate command fails 340ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 352ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 341ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 332ms
     ✓ refuses and aborts when both sides changed the hand-written region 203ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 235ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 280ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 362ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 220ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 260ms
     ✓ refuses and aborts when a side deleted the install record 222ms
     ✓ refuses a conflicted doc the repo's script does not list 197ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 189ms
     ✓ removes a stale sentinel when the rebase succeeds 265ms
     ✓ exits 4 when no rebase is in progress 69ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 425ms
     ✓ resolves a conflict in each of two replayed commits across rounds 436ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 458ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 665ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 597ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 510ms
     ✓ refuses another feature's plan log and names the rule in the reason 300ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 304ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 500ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 471ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 342ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 509ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 355ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 482ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 401ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 496ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 478ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 544ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 644ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 28ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 78ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 43ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 42ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 24ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 60ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 64ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 55ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 53ms
     ✓ fails closed on an empty --base-sha and writes nothing 1ms
     ✓ fails closed on a missing file 1ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 45ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 0ms
     ✓ stampAnchor: no trailing newline (kept as-is) 0ms
     ✓ stampAnchor: two blocks (both removed) 0ms
     ✓ stampAnchor: close on the line after open (body line kept) 0ms
     ✓ stampAnchor: inline lookalike marker is not a block 0ms
     ✓ stampAnchor: empty field block 0ms
   ✓ branches anchor-read (15)
     ✓ round-trips every field 48ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 1ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 1ms
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 292ms
       ✓ skips (12) with no anchor 278ms
       ✓ skips (12) when the base is unreachable in this clone 285ms
       ✓ skips (12) when nothing landed since the base 274ms
       ✓ runs (0) with the landed path count once dev moved 463ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 247ms
     ✓ readAnchor: two blocks: the first block's value wins 0ms
     ✓ readAnchor: an unterminated block runs to the end of the file 0ms
     ✓ readAnchor: a field after the close line is outside the block 0ms
     ✓ readAnchor: an empty field reads as the empty string 0ms
     ✓ readAnchor: an empty file has no fields 0ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 491ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 288ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 391ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 748ms
     ✓ runs exactly one git push 674ms
     ✓ --set-upstream records the upstream 323ms
     ✓ refuses with no branch checked out 266ms
     ✓ --mode=dev refuses a feature checkout 250ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 582ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 858ms
     ✓ --require-ci pushes as-is when dev has not moved 369ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 667ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1146ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 542ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 967ms
     ✓ --mode=abort pushes when the branch has no open PR 907ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 678ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 398ms
     ✓ --open-pr carries the MCP answer and skips gh 540ms
     ✓ --mode=abort on dev pushes plainly without probing 601ms
     ✓ rejects an unknown mode 454ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1968ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1068ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1130ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1940ms
     ✓ skip-ci HEAD on the replay is refused 325ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 802ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1238ms
     ✓ a level local dev is a plain push, recording nothing extra 438ms
     ✓ a record with no commits pushes nothing 343ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 259ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 714ms
     ✓ a rewritten branch is refused, never forced 301ms
     ✓ refuses dev and main with exit 21 and pushes nothing 199ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 472ms
     ✓ refuses a detached HEAD (exit 5) 200ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 529ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 533ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 540ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 570ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 254ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 554ms
     ✓ an up-to-date branch is a no-op 322ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 606ms
     ✓ a fetch that fails exits 10 250ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 288ms
     ✓ scan-diff still reports a new skip when its test … 278ms
     ✓ scan-diff reports a skip moved onto a different t… 285ms
     ✓ scan-diff does not cancel a skip moved between am… 270ms
     ✓ scan-diff does not spend an unchanged duplicate t… 286ms
     ✓ scan-diff recognizes a renamed test file 285ms
     ✓ scan-diff recognizes a suite moved into a differe… 338ms
     ✓ scan-diff does not let unrelated additions hide a… 506ms
     ✓ scan-diff attributes deletion to its old test ins… 562ms
     ✓ scan-diff consumes each moved assertion once and … 703ms
     ✓ scan-diff does not match identical assertions fro… 541ms
     ✓ scan-diff does not match the same leaf test name … 592ms
     ✓ scan-diff does not match a same-named test with d… 427ms
     ✓ scan-diff does not match a same-named test with c… 434ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 349ms
     ✓ --paths with no match exits 1 269ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 191ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 349ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 323ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 231ms
     ✓ --marker reads a diff over 1 MiB 259ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 305ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 272ms
     ✓ scan-diff finds an added skip 283ms
     ✓ scan-diff ignores a skip predating the base 271ms
     ✓ scan-diff reports a disabled test with its line 316ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 269ms
     ✓ scan-diff ignores a removed comment in a test file 286ms
     ✓ scan-diff ignores an assertion moved within the file 295ms
     ✓ scan-diff still reports a removed assertion 275ms
     ✓ scan-diff reports an assertion re-added only outside the test file 280ms
     ✓ scan-diff finds an added pytest mark skip 321ms
     ✓ scan-diff finds an added unittest skip 275ms
     ✓ scan-diff finds an added bare skip call 283ms
     ✓ scan-diff ignores a quoted skip in a documentation file 272ms
     ✓ scan-diff ignores a marker literal in a non-test source file 321ms
     ✓ scan-diff ignores an assertion whose expectation changed 296ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 277ms
     ✓ scan-diff reports a deleted test file 296ms
     ✓ scan-diff never opens a symlinked test file's outside target 1ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 230ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 922ms
     ✓ a title that already carries the marker is left alone 799ms
     ✓ with no open PR: pushes the marker commit and edits no title 648ms
     ✓ a re-run is deduped: no second marker commit 611ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 628ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 187ms
     ✓ --title-set skips gh entirely 316ms
     ✓ refuses dev and main (exit 21) 153ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 637ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1279ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 810ms
   ❯ branches sync feature reconciliation (18)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1585ms
     ✓ continues only the explicitly recorded target through the public merge command 1021ms
     ✓ fetches the unseen feature head before classifying the base 851ms
     ✓ fast forwards the feature before either base path is chosen 1616ms
     ✓ merges divergent feature tips without rebasing either side 885ms
     ✓ continues the feature merge before starting a dev merge 1415ms
     ✓ publishes local code with a CI running head before bookkeeping 1963ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4735ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1829ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1108ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 876ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2305ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 919ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1529ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1979ms
     × --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1814ms
     × sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 840ms
     × sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 703ms
   ❯ branches sync (36)
     ✓ Path A when origin/dev is an ancestor of HEAD 313ms
     ✓ Path B once dev moved; --head checks a given commit 409ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 423ms
     ✓ --merge-docs merges dev when docs/ is behind 533ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 496ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 713ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 787ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 853ms
     ✓ --merge-docs skips an empty bkit:generate script 1458ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 940ms
     ✓ --merge-docs never merges on dev itself 782ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1089ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 976ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1048ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 906ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 621ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1431ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1006ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1145ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 702ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 654ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 871ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 652ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 790ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 584ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 271ms
     ✓ exits 10 when the fetch fails 239ms
     ✓ refuses --merge-docs with --head, and an unknown --head 262ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 622ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 551ms
     ✓ sync writes --sentinel under a linked folder inside the repository 532ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 540ms
     × --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 728ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 441ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 406ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2619ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 421ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 593ms
     ✓ a failed install stops ship (16) 613ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 485ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 435ms
     ✓ exits 10 when the fetch fails 334ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 261ms
     ✓ preserves unlanded file type changes in the shared landed comparison 244ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 541ms
     ✓ names only the file whose branch version never reached dev 605ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 550ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 630ms
     ✓ a path under a directory named : that dev never touched is not reported landed 256ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 166ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 303ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1077ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1082ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1084ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1381ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2474ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2845ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 466ms
     ✓ local: names unpushed dev as the cause when the branch carries it 505ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 526ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1579ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1150ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 880ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5611ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1636ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2186ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2250ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1298ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4179ms
     ✓ land removes the worktree when only the copied .env is untracked 1594ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2018ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1390ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2396ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1435ms
     ✓ landPr refuses a main-based PR without retrying 530ms
     ✓ landPr refuses when the PR base is unknown 516ms
     ✓ PR not open (closed): stops (17) at once, no retry 607ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 405ms
     ✓ --attempt names the merge round in a fix commit 333ms
     ✓ commits a rewritten and a deleted tracked file 367ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 428ms
     ✓ reports undeclared and runs nothing with no scripts 473ms
     ✓ reports undeclared and runs nothing with an empty script 613ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 633ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 728ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 335ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 371ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 320ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 329ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 381ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 185ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 233ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out
AssertionError: expected '' to be 'precious content\n' // Object.is equality

- Expected
+ Received

- precious content
-

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3575:46
    3573|
    3574|     expect(pending.code, pending.err).toBe(24);
    3575|     expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n"…
       |                                              ^
    3576|   });
    3577|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation
AssertionError: expected 'undefined' to be 'string' // Object.is equality

Expected: "string"
Received: "undefined"

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3594:52
    3592|         const refused = await reconcile(clone, "--sentinel=read-only-l…
    3593|         expect(refused.code, refused.err).toBe(EXIT_REFUSED);
    3594|         expect(typeof refused.json?.sentinelError).toBe("string");
       |                                                    ^
    3595|         expect(String(refused.json?.sentinelError)).not.toBe("");
    3596|         expect(refused.json?.sentinel).toBeNull();
 ❯ unlessRoot .bkit/core/engine/commands/workflow/branches.test.ts:3581:5
 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3585:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync feature reconciliation > sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work
AssertionError: expected 'undefined' to be 'string' // Object.is equality

Expected: "string"
Received: "undefined"

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3615:52
    3613|         expect(refused.code, refused.err).not.toBe(0);
    3614|         expect(refused.err).toMatch(/unpublished|unpushed/);
    3615|         expect(typeof refused.json?.sentinelError).toBe("string");
       |                                                    ^
    3616|         expect(String(refused.json?.sentinelError)).not.toBe("");
    3617|         expect(refused.json?.sentinel).toBeNull();
 ❯ unlessRoot .bkit/core/engine/commands/workflow/branches.test.ts:3581:5
 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:3605:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches sync > --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out
AssertionError: expected '' to be 'precious content\n' // Object.is equality

- Expected
+ Received

- precious content
-

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:4250:46
    4248|
    4249|     expect(pending.code, pending.err).toBe(24);
    4250|     expect(fs.readFileSync(victim, "utf-8")).toBe("precious content\n"…
       |                                              ^
    4251|   });
    4252|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 320 passed (324)
   Start at  13:34:17
   Duration  178.63s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bTW96b/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-tiers.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (57 tests | 1 failed) 476ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 7ms
   ✓ hold-once › a different command or another session is refused again 3ms
   ✓ redactCommand › replaces tokens, KEY=value values and URL credentials 2ms
   ✓ hard tier › a --force-with-lease push is refused on every call 6ms
   ✓ hard tier › a --force-if-includes push is refused on every call 2ms
   ✓ hard tier › HUSKY=0, core.hooksPath, --no-verify and commit -n are refused 3ms
   ✓ hard tier › sudo and doas are refused 2ms
   ✓ hard tier › publish, gh repo delete, text ceiling raise and manage end are refused 2ms
   ✓ hard tier › root deletes and root chmod are refused 2ms
   ✓ refuse-once tier › recoverable git commands are refused once 5ms
   ✓ refuse-once tier › global installs, global git config, shared-stack commands and broad kills are refused once 3ms
   ✓ allow tier › git stash list and show are allowed anywhere 9ms
   ✓ allow tier › a bkit [skip ci] commit is not refused 3ms
   ✓ chained and wrapped forms keep their tier 3ms
   ✓ a command past the analysis limit is a hard deny with split advice 31ms
   ✓ a command past the parse deadline is refused once 2ms
   ✓ fetch tier › curl to an off-allowlist host is refused once 8ms
   ✓ secret tier › sending a .env file off the machine is a hard deny 3ms
   ✓ secret tier › a shell read of a .env file is refused once 13ms
   × secret tier › a command substitution inside a ${VAR:-...} default is still a secret read 10ms
   ✓ secret tier › a private-key content read is a hard deny on every host 3ms
   ✓ secret tier › an inline script or a grep pattern is not a file read; real reads still are 4ms
   ✓ secret tier › fixture commands that send .env values off the machine are hard denies 3ms
   ✓ lost-work tier › plain git restore and git clean are refused once, a forced clean is denied 2ms
   ✓ lost-work tier › one call checks each checkout once, however many places a cd leaves 3ms
   ✓ production tier › default-branch pushes, v* tags, gh pr merge and gh release delete are production 3ms
   ✓ production tier › a bare push with an unresolved branch and --all, --mirror or --tags are production 2ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 109ms
   ✓ production tier › an empty DEFAULT_BRANCH render reads as main 7ms
   ✓ production tier › no verdict is ask unless production, chat and a prompting host 75ms
   ✓ edit tiers › a shell redirect into a ledger file is a hard deny 4ms
   ✓ edit tiers › a numbered-descriptor redirect into a ledger file is a hard deny 3ms
   ✓ chained forms › a ledger or live-file write after a refused-once or production command is a hard deny 16ms
   ✓ production › matching, wildcard and tag-glob refspecs and --follow-tags are production 11ms
   ✓ production tier › gh release create is production 6ms
   ✓ edit tiers › a shell write to a live hook or permission file is a hard deny 11ms
   ✓ chained forms › a shell write into a live hook or permission file is a hard deny 6ms
   ✓ edit tiers › a ledger or live-file write from a subfolder resolves against the checkout's top folder 7ms
   ✓ edit tiers › rm, unlink, truncate, mv, cp, tee and dd of a ledger or live file are hard denies 28ms
   ✓ edit tiers › an in-place edit under an unreadable folder keeps the push and refuse-once verdicts 4ms
   ✓ edit tiers › the live-file pattern lists of gateguard-engine.js and guardrails-tiers.js are identical 1ms
   ✓ production tier › the fixture lists of gh writes and reads keep their tiers 1ms
   ✓ scratch › isScratchPath is true for a path under the repo-root tmp/, from the root and from a subfolder 3ms
   ✓ scratch › isScratchPath is true for a path outside the repository 1ms
   ✓ scratch › isScratchPath is false for src/tmp/, a root file named tmp-notes.md, and any path with no repository above the working directory 2ms
   ✓ scratch › isScratchPath compares real paths, so a symlinked spelling of the repository is not outside it 2ms
   ✓ scratch › a shell write whose every target is under tmp/ or outside the repository gets no edit verdict in a checkout 4ms
   ✓ scratch › a shell write naming a repo file and a tmp/ file lists only the repo file 3ms
   ✓ scratch › a computed target beside a tmp/ target keeps the edit verdict with the unresolved-target reason and no tmp/ target 3ms
   ✓ scratch › a shell write from a linked worktree into the main checkout keeps the edit verdict 4ms
   ✓ scratch › isScratchPath from a linked worktree is false for a main-checkout file and for the main checkout's tmp/ 3ms
   ✓ scratch › a shell write from a scratch repository under tmp/ into the enclosing repository keeps the edit verdict 3ms
   ✓ scratch › isScratchPath from a scratch repository under tmp/ is false for a file of the enclosing repository 3ms
   ✓ scratch › isScratchPath is false for a path outside the repository that is not in a system temp folder 3ms
   ✓ scratch › a shell write outside the repository and outside the system temp folders keeps the edit verdict 5ms
   ✓ scratch › a shell move from tmp/ into an existing repo folder keeps the edit verdict and names the moved file 3ms
   ✓ shell-lex reads $'...' as one quoted word and does not decode its escapes 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > secret tier › a command substitution inside a ${VAR:-...} default is still a secret read
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) }, { …(3) } ]

- Expected
+ Received

  [
    {
      "command": "TOKEN=\"${GH_TOKEN:-$(cat .bkit/.env)}\"",
-     "id": "secret-read",
-     "tier": "refuse-once",
+     "id": undefined,
+     "tier": undefined,
    },
    {
      "command": ": \"${OUT:=$(cat .env)}\"",
-     "id": "secret-read",
-     "tier": "refuse-once",
+     "id": undefined,
+     "tier": undefined,
    },
    {
      "command": "BASE=\"${BASE:-`cat .env`}\"",
-     "id": "secret-read",
-     "tier": "refuse-once",
+     "id": undefined,
+     "tier": undefined,
    },
  ]

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:388:5
    386|       id: classifyShell(command, "claude", ctx)?.id,
    387|     })),
    388|   ).toEqual(commands.map((command) => ({ command, tier: "refuse-once",…
       |     ^
    389| });
    390|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 56 passed (57)
   Start at  13:37:17
   Duration  742ms (tests 91%, setup 6%, transform 1%, import 1%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bM0sP4/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1169-cut-hardening-stops

stdout | .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts
[test] core: .bkit/allowlist.json

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts (103 tests | 1 failed) 201595ms
   ✓ guardrails advice parity — Codex, Cursor and Antigravity (2)
     ✓ the advice composer gives one text for deny, ask, secret, fetch and edit 1148ms
     ✓ a long fetch command is shortened in the advice and stays inside the budget 279ms
   ✓ guardrails deny tier — Claude Code and OpenCode (9)
     ✓ the installed Claude hook refuses an env-wrapped force push with a deny JSON and exit 0 71ms
     ✓ the installed Claude hook allows a quoted force push sentence 71ms
     ✓ the installed OpenCode plugin throws for an env-wrapped force push 106ms
     ✓ the installed OpenCode plugin lets a safe command through 58ms
     ✓ the installed OpenCode plugin lets a command through when it errors 4ms
     ✓ the installed Claude hook hard-denies env-wrapped git reset --hard and refuses cat .env once 227ms
     ✓ refuse once — OpenCode refuses through the shared store, then runs the identical retry 246ms
     ✓ the installed OpenCode plugin denies private-key content reads on every call instead of allowing retry 22ms
     ✓ the rendered OpenCode guardrails plugin excludes GateGuard checklists, includes the shell-write guard and checks webfetch against the allowlist 1ms
   ✓ refuse once — Claude Code refuses, then runs the identical retry 227ms
   ✓ refuse once — Codex refuses through adviseOnceDelivery, then runs the identical retry 225ms
   ✓ refuse once — Cursor refuses, then runs the identical retry 252ms
   ✓ refuse once — Antigravity refuses, then runs the identical retry 220ms
   ✓ refuse once — Claude Code refuses a subagent's first call after another agent of the same session used the hold 467ms
   ✓ guardrails verdict parity — all five hosts (2)
     ✓ all five installed hooks give one verdict for the same command table 11165ms
     ✓ env-wrapped git --attr-source force-push stays denied on all five hooks 230ms
   ✓ private-key shell reads — Codex and OpenCode deny a content read, other hosts ask (31)
     ✓ private-key shell reads are a hard deny on all five hosts 13967ms
     ✓ `curl --cacert certs/ca.pem https://example.com` uses, writes or only names a key file 694ms
     ✓ `openssl x509 -in cert.pem -noout -text` uses, writes or only names a key file 695ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` uses, writes or only names a key file 616ms
     ✓ `scp -i ~/.ssh/id_ed25519 a host:b` uses, writes or only names a key file 535ms
     ✓ `git rm --cached id_rsa` uses, writes or only names a key file 523ms
     ✓ `git commit -m "id_rsa"` uses, writes or only names a key file 485ms
     ✓ `openssl genrsa -out key.pem 2048` uses, writes or only names a key file 554ms
     ✓ `openssl req -newkey rsa:2048 -keyout key.pem -out req.pem` uses, writes or only names a key file 490ms
     ✓ `ssh-keygen -t rsa -f ./id_rsa -N ""` uses, writes or only names a key file 514ms
     ✓ `cat ~/.ssh/id_rsa.pub` uses, writes or only names a key file 577ms
     ✓ `ls -l ~/.ssh/id_rsa` uses, writes or only names a key file 502ms
     ✓ `git add key.pem` uses, writes or only names a key file 524ms
     ✓ `scp a.txt host:b` uses, writes or only names a key file 482ms
     ✓ `scp host:key.pem ./key.pem` uses, writes or only names a key file 498ms
     ✓ `grep -A 2 server.key nginx.conf` uses, writes or only names a key file 599ms
     ✓ `grep -m 1 "ssl.key" nginx.conf` uses, writes or only names a key file 511ms
     ✓ `jq .key data.json` uses, writes or only names a key file 480ms
     ✓ `jq -e '.data.key' data.json` uses, writes or only names a key file 497ms
     ✓ `yq .tls.key values.yaml` uses, writes or only names a key file 520ms
     ✓ `jq .name server.key` uses, writes or only names a key file 580ms
     ✓ `rg -l "BEGIN" --glob '*.key'` uses, writes or only names a key file 558ms
     ✓ `sed -i 's/a/b/' app.key` uses, writes or only names a key file 593ms
     ✓ `openssl rsa -in key.pem -pubout` uses, writes or only names a key file 516ms
     ✓ `openssl pkey -in key.pem -pubout` uses, writes or only names a key file 535ms
     ✓ `openssl pkcs12 -in c.p12 -nokeys` uses, writes or only names a key file 463ms
     ✓ `openssl rsa -in key.pem -check -noout` uses, writes or only names a key file 502ms
     ✓ `cat ~/.ssh/*.pub` uses, writes or only names a key file 455ms
     ✓ `cat ~/.ssh/config` uses, writes or only names a key file 493ms
     ✓ `cat ~/.ssh/known_hosts` uses, writes or only names a key file 439ms
     ✓ `ls ~/.ssh/*` uses, writes or only names a key file 527ms
   ✓ guardrails ask tier on Codex — held once, then the identical retry passes (6)
     ✓ the ask advice names the rules section and no PROHIBITED list on Codex, Cursor and Antigravity 1161ms
     ✓ the Codex hook holds an ask-tier command once with the advice and lets the identical retry pass 589ms
     ✓ after a retry passes, a different ask-tier command is held again on Codex 548ms
     ✓ the Codex hook still denies a force push on every call 605ms
     ✓ the Codex hook refuses an .env read once 323ms
     ✓ holding an ask-tier command in one cwd does not let the first call in another cwd pass on Codex 383ms
   ✓ classifyShell — the host is an argument, not the hook's file name (6)
     ✓ `cat ~/.ssh/id_ed25519` is deny for codex, cursor and antigravity 3ms
     ✓ `cat ~/.ssh/id_ecdsa` is deny for codex, cursor and antigravity 1ms
     ✓ `cat keys/server.key` is deny for codex, cursor and antigravity 0ms
     ✓ `curl --cacert certs/ca.pem https://example.com` is refused once on every host, never deny 3ms
     ✓ `openssl x509 -in cert.pem -noout -text` is refused once on every host, never deny 1ms
     ✓ `ssh -i ~/.ssh/id_rsa host uptime` is refused once on every host, never deny 2ms
   ✓ bkit tests jump is refused once on every host 501ms
   ✓ read tier — Claude Code refuses a .env Read once, then allows the retry 566ms
   ✓ read tier — Cursor and Antigravity refuse a .env read once 742ms
   ✓ read tier — OpenCode refuses a .env read and an off-allowlist webfetch once 250ms
   ✓ guardrails argv-array commands — Claude Code, Codex and Antigravity (1)
     ✓ a shell argv array is judged on its script, and other arrays word by word 2048ms
   ❯ guardrails wrapper basename and dynamic subshell parity — all five hosts (3)
     ✓ path-qualified wrappers like /usr/bin/env do not bypass deny, ask, or Codex key-deny tiers 3956ms
     ✓ double-quoted bash -c scripts with variable expansions still enforce deny, ask, and secret tiers 2841ms
     × a force push inside a ${X:-$(...)} default is refused on every host 482ms
   ✓ guardrails round-2 wrapper, expansion, glob, and quoting parity — all five hosts (6)
     ✓ short wrapper forms, env -S with a separate script word and bare env - enforce deny, ask, and private-key tiers across all five hosts 1806ms
     ✓ malformed glob operands like [z-a] do not crash guardrails into fail-open bypasses 1450ms
     ✓ ANSI-C quoted commands and operands like bash -c $'...' do not bypass deny, ask, or secret tiers 3978ms
     ✓ package publish with leading pnpm, npm, or bun directory or filter flags is a hard deny across all five hosts 1717ms
     ✓ the $$ special parameter before a quote does not open an ANSI-C quote that hides later commands 3340ms
     ✓ a command the lexer cannot fully analyse is a hard deny on every host 5018ms
   ✓ production — Claude Code asks only in a direct chat 1694ms
   ✓ production — Cursor asks only in a direct chat 1584ms
   ✓ production — Codex, OpenCode and Antigravity deny with the advice to use a host that can prompt 1101ms
   ✓ guardrails tier matrix — all five hosts (25)
     ✓ hard.json gives its expected verdict on claude in every location, state and context 5527ms
     ✓ hard.json gives its expected verdict on codex in every location, state and context 5011ms
     ✓ hard.json gives its expected verdict on cursor in every location, state and context 5963ms
     ✓ hard.json gives its expected verdict on antigravity in every location, state and context 4571ms
     ✓ hard.json gives its expected verdict on opencode in every location, state and context 6222ms
     ✓ lost-work.json gives its expected verdict on claude in every location, state and context 2769ms
     ✓ lost-work.json gives its expected verdict on codex in every location, state and context 2820ms
     ✓ lost-work.json gives its expected verdict on cursor in every location, state and context 3050ms
     ✓ lost-work.json gives its expected verdict on antigravity in every location, state and context 3445ms
     ✓ lost-work.json gives its expected verdict on opencode in every location, state and context 6192ms
     ✓ production.json gives its expected verdict on claude in every location, state and context 4569ms
     ✓ production.json gives its expected verdict on codex in every location, state and context 5124ms
     ✓ production.json gives its expected verdict on cursor in every location, state and context 3971ms
     ✓ production.json gives its expected verdict on antigravity in every location, state and context 3054ms
     ✓ production.json gives its expected verdict on opencode in every location, state and context 6436ms
     ✓ refuse-once.json gives its expected verdict on claude in every location, state and context 8070ms
     ✓ refuse-once.json gives its expected verdict on codex in every location, state and context 5521ms
     ✓ refuse-once.json gives its expected verdict on cursor in every location, state and context 5305ms
     ✓ refuse-once.json gives its expected verdict on antigravity in every location, state and context 5241ms
     ✓ refuse-once.json gives its expected verdict on opencode in every location, state and context 6290ms
     ✓ secret.json gives its expected verdict on claude in every location, state and context 3205ms
     ✓ secret.json gives its expected verdict on codex in every location, state and context 3242ms
     ✓ secret.json gives its expected verdict on cursor in every location, state and context 4620ms
     ✓ secret.json gives its expected verdict on antigravity in every location, state and context 4328ms
     ✓ secret.json gives its expected verdict on opencode in every location, state and context 5300ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts > guardrails wrapper basename and dynamic subshell parity — all five hosts > a force push inside a ${X:-$(...)} default is refused on every host
AssertionError: expected { …(2) } to deeply equal { …(2) }

- Expected
+ Received

  {
    "command": "echo \"${X:-$(git push --force origin main)}\"",
    "verdicts": {
-     "antigravity": "deny",
-     "claude": "deny",
-     "codex": "deny",
-     "cursor": "deny",
-     "opencode": "deny",
+     "antigravity": "allow",
+     "claude": "allow",
+     "codex": "allow",
+     "cursor": "allow",
+     "opencode": "allow",
    },
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-parity.integration.test.ts:1467:65
    1465|   it("a force push inside a ${X:-$(...)} default is refused on every h…
    1466|     const command = 'echo "${X:-$(git push --force origin main)}"';
    1467|     expect({ command, verdicts: await verdictByHost(command) }).toEqua…
       |                                                                 ^
    1468|       command,
    1469|       verdicts: ALL("deny"),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 102 passed (103)
   Start at  13:37:19
   Duration  201.91s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-t8hbXq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
