
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (24 tests | 3 failed) 113037ms
   ❯ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 1926ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 912ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 821ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 871ms
     × tests run waits for a held tests lock and runs the gate once the holder finishes 10018ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 1000ms
     × tests run holds the tests lock for the whole gate, so a second tests run waits 11011ms
     ✓ tests red runs its test file without waiting for a held tests lock 1261ms
     ✓ tests run under CI=true never waits on a held tests lock 1260ms
     ✓ tests run under CI=1 never waits on a held tests lock 1055ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 1100ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 660ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 742ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 801ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 937ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 2959ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 2485ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 1098ms
     ✓ observes a unique helper identity through the real changed-files gate 2094ms
     ✓ charges an unavailable queue observation before a later verified wait 2548ms
   ❯ bkit tests jump (3)
     × tests jump moves a waiting run to the front of the tests line 30012ms
     ✓ tests jump refuses a run name no waiting run carries 31642ms
     ✓ tests jump refuses a run name two waiting runs share 1112ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 4712ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 172451ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1671ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 8350ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 800ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 637ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 628ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 796ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1079ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1507ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 835ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 603ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 606ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 651ms
     ✓ design installs dependencies like build and debug 592ms
     ✓ plan installs dependencies like build and debug 624ms
     ✓ design stops on a failed install (5) 621ms
     ✓ plan stops on a failed install (5) 592ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 600ms
     ✓ tracks origin/feat/{fid} when only the remote has it 687ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 605ms
     ✓ reports a package manager that could not run (127) apart from a failed install 670ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1226ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1979ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2144ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2320ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1610ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1661ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2186ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1611ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1128ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1145ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1121ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1142ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1656ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1561ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1594ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1499ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1711ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1517ms
     ✓ build: a leftover in a path with a space is set aside 1675ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1557ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1405ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1714ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1705ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1941ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1787ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1561ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1066ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1103ms
     ✓ build: restoring a file over a fully saved directory succeeds 1083ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1048ms
     ✓ build: saves an ignored submodule commit alone 1948ms
     ✓ build: saves an ignored submodule commit beside a source edit 1750ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2496ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2073ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2110ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1368ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1321ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1509ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1137ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1679ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1580ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1607ms
     ✓ build: honors a stable excludes file with different case in the config 1679ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1118ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1654ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1648ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1511ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1379ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1474ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2080ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1398ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1940ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1742ms
     ✓ build: a submodule with a changed commit survives resume 3091ms
     ✓ build: a submodule with an inner edit survives resume 3288ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2203ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2170ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1829ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2157ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2514ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 359ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1773ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1846ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1739ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2909ms
     ✓ commits leftovers when a copy entry points outside the checkout 1792ms
     ✓ never commits the entries setup copies in from the main checkout 1746ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1577ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 749ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 764ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 761ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 767ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1028ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1117ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1774ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1517ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1950ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 778ms
     ✓ leaves a clean worktree's history alone 1824ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2562ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2570ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2336ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2986ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2738ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1890ms
     ✓ does not mark a resumed worktree it did not create 673ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 344ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 545ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 844ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1052ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 614ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 179324ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 341ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 496ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 451ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 313ms
     ✓ a refused --continue carries git's own reason 348ms
     ✓ --file records nothing for a refused rebase 335ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 681ms
     ✓ produces byte-identical output to merge=union 864ms
     ✓ restores a trailing newline so the next append starts on its own line 361ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 306ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 434ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 355ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 655ms
     ✓ refuses a lockfile whose regenerate command fails 415ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 529ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 459ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 410ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 324ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 414ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 311ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 391ms
     ✓ resolves a conflict in each of two replayed commits across rounds 318ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 310ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 410ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 362ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 347ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 377ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 350ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 370ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 312ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 421ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 305ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 320ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 349ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 412ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 555ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 379ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 494ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 334ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 946ms
     ✓ runs exactly one git push 656ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 545ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 886ms
     ✓ --require-ci pushes as-is when dev has not moved 360ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 671ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1070ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 643ms
     ✓ --mode=abort pushes when the branch has no open PR 867ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 602ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 329ms
     ✓ --open-pr carries the MCP answer and skips gh 875ms
     ✓ --mode=abort on dev pushes plainly without probing 381ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1077ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 594ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 689ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2267ms
     ✓ skip-ci HEAD on the replay is refused 438ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1015ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1634ms
     ✓ a level local dev is a plain push, recording nothing extra 493ms
     ✓ a record with no commits pushes nothing 365ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 708ms
     ✓ a rewritten branch is refused, never forced 369ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 604ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 486ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 545ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 463ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 667ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 587ms
     ✓ an up-to-date branch is a no-op 391ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 588ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 357ms
     ✓ scan-diff still reports a new skip when its test … 323ms
     ✓ scan-diff reports a skip moved onto a different t… 343ms
     ✓ scan-diff does not cancel a skip moved between am… 310ms
     ✓ scan-diff does not spend an unchanged duplicate t… 336ms
     ✓ scan-diff recognizes a renamed test file 315ms
     ✓ scan-diff does not let unrelated additions hide a… 335ms
     ✓ scan-diff does not match the same leaf test name … 303ms
     ✓ scan-diff does not match a same-named test with d… 324ms
     ✓ scan-diff does not match a same-named test with c… 356ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 348ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 457ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 447ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 312ms
     ✓ --marker reads a diff over 1 MiB 350ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 445ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 422ms
     ✓ scan-diff finds an added skip 369ms
     ✓ scan-diff ignores a skip predating the base 307ms
     ✓ scan-diff reports a disabled test with its line 563ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 346ms
     ✓ scan-diff ignores a removed comment in a test file 373ms
     ✓ scan-diff ignores an assertion moved within the file 348ms
     ✓ scan-diff still reports a removed assertion 340ms
     ✓ scan-diff reports an assertion re-added only outside the test file 348ms
     ✓ scan-diff finds an added pytest mark skip 347ms
     ✓ scan-diff finds an added unittest skip 315ms
     ✓ scan-diff finds an added bare skip call 343ms
     ✓ scan-diff ignores a quoted skip in a documentation file 432ms
     ✓ scan-diff ignores a marker literal in a non-test source file 427ms
     ✓ scan-diff ignores an assertion whose expectation changed 328ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 387ms
     ✓ scan-diff reports a deleted test file 355ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 959ms
     ✓ a title that already carries the marker is left alone 636ms
     ✓ with no open PR: pushes the marker commit and edits no title 677ms
     ✓ a re-run is deduped: no second marker commit 1167ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1149ms
     ✓ --title-set skips gh entirely 360ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 661ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1184ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 686ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1474ms
     ✓ continues only the explicitly recorded target through the public merge command 1057ms
     ✓ fetches the unseen feature head before classifying the base 865ms
     ✓ fast forwards the feature before either base path is chosen 1822ms
     ✓ merges divergent feature tips without rebasing either side 905ms
     ✓ continues the feature merge before starting a dev merge 1772ms
     ✓ publishes local code with a CI running head before bookkeeping 2599ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3276ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1966ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1279ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 319ms
     ✓ Path B once dev moved; --head checks a given commit 613ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 582ms
     ✓ --merge-docs merges dev when docs/ is behind 694ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 696ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 956ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 928ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 926ms
     ✓ --merge-docs skips an empty bkit:generate script 748ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 692ms
     ✓ --merge-docs never merges on dev itself 530ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 775ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 732ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 791ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 809ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 433ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 980ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1054ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1000ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1057ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1082ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1249ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 914ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1150ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 673ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 904ms
     ✓ exits 10 when the fetch fails 695ms
     ✓ refuses --merge-docs with --head, and an unknown --head 583ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 809ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1081ms
     ✓ a failed install stops ship (16) 1434ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 795ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 963ms
     ✓ exits 10 when the fetch fails 887ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 540ms
     ✓ preserves unlanded file type changes in the shared landed comparison 462ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 996ms
     ✓ names only the file whose branch version never reached dev 878ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 886ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1129ms
     ✓ a path under a directory named : that dev never touched is not reported landed 476ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 489ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1691ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1877ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1918ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1806ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4280ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5112ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 747ms
     ✓ local: names unpushed dev as the cause when the branch carries it 795ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 702ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1923ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1911ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1679ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7379ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2364ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1817ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1276ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 769ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2546ms
     ✓ land removes the worktree when only the copied .env is untracked 2738ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1798ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1522ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2388ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1363ms
     ✓ landPr refuses a main-based PR without retrying 696ms
     ✓ landPr refuses when the PR base is unknown 694ms
     ✓ PR not open (closed): stops (17) at once, no retry 911ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 420ms
     ✓ --attempt names the merge round in a fix commit 431ms
     ✓ commits a rewritten and a deleted tracked file 471ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 390ms
     ✓ reports undeclared and runs nothing with no scripts 302ms
     ✓ reports undeclared and runs nothing with an empty script 361ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 515ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 729ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 481ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 602ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 467ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 463ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 416ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 308ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 72814ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 13085ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2273ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1835ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1239ms
     ✓ node — with no report path the test file is left as it was 11908ms
     ✓ bats — with no report path the test file is left as it was 2941ms
     ✓ node — with no report path the test file is left as it was 1685ms
     ✓ vitest — with no report path the test file is left as it was 1381ms
     ✓ a run naming files of two kinds is refused as a usage error 655ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 827ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1005ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 652ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 862ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 925ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 733ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30799ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 208499ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 746ms
   ✓ bkit workflows start — resume facts (12)
     ✓ openDecision carries the Source changed header 316ms
   ✓ bkit workflows fail (47)
     ✓ aborts a rebase only when one is in progress 308ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 381ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 380ms
   ✓ bkit workflows close (27)
     ✓ appends the completeness row before the workflow-done row 344ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 331ms
     ✓ writes one completeness row per close 443ms
     ✓ still closes when the completeness check throws 302ms
     ✓ still closes when the completeness row write throws 348ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 395ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 342ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 399ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 390ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 329ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 301ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 366ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 388ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 883ms
     ✓ --flush with nothing to record commits and pushes nothing 454ms
     ✓ --flush carries the named worktree's logs into the dev commit 863ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1218ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1979ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2365ms
     ✓ closePr titles the PR by the record it carries 1661ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13202ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3230ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2362ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1474ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2076ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1713ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1713ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1553ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2440ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12537ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2063ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1885ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2592ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1647ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1863ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1907ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1818ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1973ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2069ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1830ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1789ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2681ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2864ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3333ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2883ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1998ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3923ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2142ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2044ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 522ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 357ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 913ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 472ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 553ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1401ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1837ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1258ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1775ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1523ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1431ms
     ✓ --push on dev never carries a row whose references name another feature 1368ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1819ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2436ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1789ms
     ✓ --push commits in the named worktree, not the checkout it runs from 602ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1440ms
     ✓ preserves unlanded file deletions and ledger additions on close 3116ms
     ✓ preserves dirty work and uncertain branch evidence during close 3942ms
     ✓ preserves a local feature ref changed after its cleanup proof 3636ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2232ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1614ms
     ✓ a close that landed releases the lock 1468ms
     ✓ removes the worktree before it releases the lock 1102ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2794ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14299ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3774ms
       ✓ closePr refuses when the PR base is unknown 2180ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1253ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 675ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 795ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2052ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1577ms
       ✓ a run closed by workflow-failed keeps no parked copy 1667ms
       ✓ a run closed by workflow-done keeps no parked copy 2059ms
       ✓ a FAILED run gets no row 1822ms
       ✓ a DONE run gets no row 2154ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1980ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 399ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1508ms
     ✓ saves the failed job count without the capstone job 451ms
     ✓ a CI selection keeps the failed job names, capstone left out 997ms
     ✓ counts the capstone job when it is the only failed job 340ms
     ✓ saves no failed job count when no job failed 399ms
     ✓ filters branch and PR discovery by configured workflow and exact head 615ms
     ✓ freezes explicit workflow run attempt and all failed job pages 416ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1192ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1282ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1182ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1542ms
     ✓ checks the named repository base and fails closed on missing evidence 886ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 610ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 579ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ bookkeeping-only commits on a green head pass without CI at the head 385ms
       ✓ a source change past the validated head refuses (17) and names the path 316ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 363ms
       ✓ a validated sha that is not an ancestor refuses (17) 330ms
   ✓ bkit runs mirror (18)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 331ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 791ms
     ✓ a failed re-trigger push names the cause in the log 1199ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1262ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1761ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 853ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 336ms
     ✓ gh-error: every poll errored 350ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 690ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 910ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 713ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 913ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1030ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1020ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 418ms
     ✓ re-trigger on dev only uses the record of its own FID 535ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 630ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1398ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 599ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 630ms
     ✓ debug: a failure test run is a failed run 681ms
     ✓ debug: a timed_out test run is a failed run 595ms
     ✓ debug: a startup_failure test run is a failed run 586ms
     ✓ debug: a test run still in progress or cancelled is not returned 1285ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 914ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 704ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1567ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 412ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 443ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 455ms
     ✓ --file and --step go together 332ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1883ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 377ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 384ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 379ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 396ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 445ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 464ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 464ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 417ms
     ✓ finishes a CI round only with its own failed job count 455ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 329ms
     ✓ reports a failed commit with exit 8 without writing the row 852ms
     ✓ a failed commit leaves no row staged in the index 529ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 658ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 519ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 730ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 742ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 635ms
   ✓ bkit steps gate (8)
     ✓ fails when the row's verdict differs from the artifact's 319ms
     ✓ fails when the row does not list the artifact, or carries another attempt 304ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 302ms
   ✓ bkit steps finish (30)
     ✓ --derived-artifact (13)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 418ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 743ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 390ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 822ms
     ✓ a step that is not a code step never runs bkit:generate 455ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 720ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 672ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 901ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 980ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 757ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 831ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 367ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 457ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 328ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 475ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 340ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 362ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 362ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 733ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 71371ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1973ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1038ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 394ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 389ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 463ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 412ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 397ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 492ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 471ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 485ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 552ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 401ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 409ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 365ms
     ✓ PASS is 0 failures with or without reports 552ms
     ✓ clears a previous attempt's reports before the gate runs 868ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 660ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 414ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1018ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 562ms
     ✓ numbers runs within the workflow's active run and per step 1283ms
     ✓ tests run --file records the tested snapshot on its test-run row 618ms
     ✓ a FAIL test-run row records each failing case as file and name 684ms
     ✓ a PASS test-run row records no failed tests 1168ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 562ms
     ✓ without --file no row is written and the output carries row null 404ms
     ✓ preserves the formal result when local evidence capture is unavailable 1283ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 966ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 835ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1202ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 891ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 608ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 642ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 677ms
     ✓ a deleted file that no file mentions passes and the log says so 333ms
     ✓ a failed importer search runs the whole check 714ms
     ✓ --changed-since=feature-base starts at the feature's start commit 766ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 610ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 522ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 517ms
     ✓ a failing required push gate leaves the failed marker 470ms
     ✓ uncommitted code blocks the receipt until it is committed 768ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 500ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 508ms
     ✓ a planned test absent from a loaded report is a missing gap 557ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1390ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 897ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 734ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 750ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 751ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 515ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 508ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 656ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 900ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 462ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 591ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 469ms
     ✓ green: lists each gap kind, with the runner output 452ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 844ms
   ✓ bkit tests run — status lock and compatibility publication (4)
     ✓ retries status append lock when a competing holder releases between stat and read 647ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 393ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 491ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 604ms
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 32962ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 835ms
     ✓ names each net-new and worsened finding in the log and the JSON 453ms
     ✓ fails on a net score rise with no net count change 448ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 576ms
     ✓ treats a net score at or below 0.001 as float noise 449ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 536ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 301ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 656ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 423ms
     ✓ exits 4 on a dropped net field instead of silently passing 568ms
     ✓ exits 4 on no summary instead of silently passing 497ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 681ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 734ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 829ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 744ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 375ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 332ms
     ✓ fails (exit 1) when vale reports alerts 407ms
     ✓ exits 6 on a vale runtime error 334ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 368ms
     ✓ falls back to vale sync when the main worktree has none 324ms
     ✓ fails when vale sync cannot restore the required styles 351ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 321ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 466ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 410ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 423ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 493ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 23602ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1879ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1720ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1783ms
     ✓ does not fall back through a malformed later success receipt 894ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 637ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 801ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 749ms
     ✓ a gate that has not finished leaves no failed receipt 508ms
     ✓ the restore step leaves another worktree's .failed file alone 475ms
     ✓ a pending attempt whose process is gone is not treated as running 1524ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1485ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 401ms
     ✓ does not record a committed tree 384ms
     ✓ records no proof for a failed gate or lighter gate 646ms
     ✓ requires integration proof when integration is declared 763ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1354ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 960ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1157ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 889ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 964ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1000ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 558ms
     ✓ runs the full gate for replayed debug code 934ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1285ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1674ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1734ms
     ✓ a push that fails without a server answer is returned once, never retried 1130ms
     ✓ a failed fetch is returned before anything is built 318ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1516ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1121ms
     ✓ lands from a clone whose fetch refspec omits dev 1333ms
     ✓ build throwing stops the landing and removes the throwaway checkout 413ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 327ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 501ms
     ✓ retries a failed create once, and exits 5 when it fails twice 564ms
     ✓ exits 5 when the open-PR probe errors 352ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 408ms
     ✓ prs open still opens against any other base 340ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 328ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 344ms
     ✓ exits 4 when gh errors and 80 when it needs auth 365ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 371ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 314ms
     ✓ runs no merge when the PR is already MERGED 328ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 399ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 320ms
     ✓ prs merge reads the base from the one pr view it already makes 340ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 400ms
   ✓ bkit prs update-branch (5)
     ✓ exits 5 when gh fails, naming the 403 scope hint 307ms
     ✓ never reads dev's required checks without --only-if-required 483ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exits 80 without updating when gh cannot read dev's required checks 346ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 383ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 350ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 781ms
     ✓ counts files committed since --base 461ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 685ms
     ✓ runs nothing and exits 0 when no file changed 367ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 358ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 13359ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3336ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2490ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (44 tests) 7559ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 327ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1096ms
     ✓ a refused dev push is logged, never fails the close 1297ms
     ✓ an unreachable remote is logged, never fails the close 428ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 9919ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 4265ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1326ms
     ✓ runGit names ENOBUFS when output passes the limit 733ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 742ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 381ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 837ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 539ms
     ✓ challenge gate without --base sizes only the branch's own lines 726ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (54 tests) 3788ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2484ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2098ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 2588ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4277ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2034ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1115ms
     ✓ uses tested on a local formal row with no source discriminator 3020ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3981ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5618ms
     ✓ diagnostic comparison runs each unchanged failed file once 1623ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1245ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 744ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1138ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1250ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3505ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2032ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4743ms
     ✓ does not attribute a later report generation to the original suite 2075ms
     ✓ compares distinct classes in one file with one runner invocation 2012ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5174ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1252ms
     ✓ keeps gate generations separate across resume and reused log retries 2744ms
     ✓ recognizes passing reports and custom logs by captured provenance 1586ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 756ms
     ✓ a failing file absent at the base commit is the branch's 393ms
     ✓ an undeclared bkit:test:file reads unknown 374ms
     ✓ a failed base install reads unknown and removes the worktree 405ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 502ms
     ✓ copies the worktreeCopy entries into the base checkout 507ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 2986ms
     ✓ a pull_request-event CI run at the base sha does not settle none 593ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 638ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 563ms
     ✓ the base test run does not inherit the hooks-off git config 547ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ refuses to overwrite a symlink target at --out 1511ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > tests lock through a consumer's wrapped gate > tests run waits for a held tests lock and runs the gate once the holder finishes
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-ZCFxtg/consumer/logs/run.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > tests lock through a consumer's wrapped gate > tests run holds the tests lock for the whole gate, so a second tests run waits
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-e92KcJ/consumer/logs/second.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests jump > tests jump moves a waiting run to the front of the tests line
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-GBs4hF/consumer/logs/a.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.


 Test Files  1 failed | 47 passed (48)
   Affected  48 of 249 test files (related to 13 files)
      Tests  3 failed | 3987 passed (3990)
   Start at  23:02:44
   Duration  359.18s (tests 99%, import 1%)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2838ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3774ms
     ✓ malformed .mcp.json fails install instead of being overwritten 601ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2424ms
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 544ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 515ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 323ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 314ms
     ✓ .husky/pre-push: first and last lines name the log 590ms
     ✓ .husky/pre-push: the hook body runs once 332ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 524ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 458ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 484ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 558ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 576ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 531ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 787ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 1234ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 487ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 572ms
     ✓ .husky/pre-push: a gate fails → no disk prune 602ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 639ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 531ms
     ✓ a stale register stops the push before any gate runs 502ms
     ✓ bkit check fails → the push stops before any gate runs 928ms
     ✓ the dependency audit runs before any gate, when its script is present 571ms
     ✓ no dependency-audit script → skipped, the gates still run 557ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 722ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 621ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 856ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 666ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 749ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 688ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 748ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 707ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ branch with no open PR → no check, push goes on 689ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 332ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 652ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 628ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 1181ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1659ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 494ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 444ms
     ✓ untrusted .envrc still prints the direnv allow line 427ms
     ✓ no .envrc → no direnv call 579ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1416ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1613ms
     ✓ base fetch fails → warns, gates run 2195ms
     ✓ dev push → no PR lookup 1359ms
     ✓ min push of a conflicting PR → blocked 1908ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 323ms
     ✓ refuses a code conflict and aborts the rebase on the spot 387ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 771ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 335ms
     ✓ produces byte-identical output to merge=union 806ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 519ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 933ms
     ✓ refuses a lockfile whose regenerate command fails 664ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 783ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 600ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 502ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 343ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 373ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 491ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 303ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 917ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1542ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 382ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1142ms
     ✓ --mode=abort pushes when the branch has no open PR 689ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 649ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 356ms
     ✓ --open-pr carries the MCP answer and skips gh 498ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 866ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 949ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3078ms
     ✓ skip-ci HEAD on the replay is refused 522ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1608ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 491ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 798ms
     ✓ a fetch that fails exits 10 327ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 454ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 556ms
     ✓ scan-diff attributes deletion to its old test ins… 837ms
     ✓ scan-diff consumes each moved assertion once and … 602ms
     ✓ scan-diff does not match identical assertions fro… 500ms
     ✓ scan-diff does not match the same leaf test name … 444ms
     ✓ scan-diff does not match a same-named test with d… 429ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 418ms
     ✓ scan-diff ignores a removed comment in a test file 455ms
     ✓ scan-diff ignores an assertion moved within the file 427ms
     ✓ scan-diff still reports a removed assertion 545ms
     ✓ scan-diff reports an assertion re-added only outside the test file 490ms
     ✓ scan-diff finds an added pytest mark skip 481ms
     ✓ scan-diff finds an added unittest skip 428ms
     ✓ scan-diff finds an added bare skip call 422ms
     ✓ scan-diff ignores a quoted skip in a documentation file 430ms
     ✓ scan-diff ignores a marker literal in a non-test source file 401ms
     ✓ scan-diff ignores an assertion whose expectation changed 425ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 400ms
     ✓ scan-diff reports a deleted test file 484ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 319ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 2124ms
     ✓ publishes local code with a CI running head before bookkeeping 2391ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3790ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3079ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3078ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 962ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1047ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 861ms
     ✓ --merge-docs skips an empty bkit:generate script 941ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 725ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 981ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1176ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1071ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1940ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1599ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 695ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 459ms
     ✓ exits 10 when the fetch fails 340ms
     ✓ refuses --merge-docs with --head, and an unknown --head 327ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 680ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 915ms
     ✓ a failed install stops ship (16) 1000ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 720ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 806ms
     ✓ exits 10 when the fetch fails 741ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 416ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1588ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1894ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1668ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 837ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1933ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 488ms
     ✓ reports undeclared and runs nothing with an empty script 371ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 458ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 500ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 321ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 1881ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1629ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 2175ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6678ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3110ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1621ms
     ✓ uses tested on a local formal row with no source discriminator 1949ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4523ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4057ms
     ✓ diagnostic comparison runs each unchanged failed file once 1272ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 915ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 470ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 795ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1138ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2153ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1134ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 7124ms
     ✓ does not attribute a later report generation to the original suite 1879ms
     ✓ compares distinct classes in one file with one runner invocation 1450ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3658ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1180ms
     ✓ keeps gate generations separate across resume and reused log retries 2447ms
     ✓ recognizes passing reports and custom logs by captured provenance 1702ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 2130ms
     ✓ a pull_request-event CI run at the base sha does not settle none 485ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 387ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 397ms
     ✓ the base test run does not inherit the hooks-off git config 394ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1509ms
     ✓ vitest — with no report path the test file is left as it was 1138ms
     ✓ a run naming files of two kinds is refused as a usage error 662ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 812ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 879ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 689ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 830ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31019ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 400 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's linear entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's jira entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's github entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's linear entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's jira entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes a 100%-bkit markered-text file (residual == shipped scaffold, not a dead husk)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after strip): .claude/hooks/bkit-preflight.sh
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude/hooks
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves a markered-text file when the consumer added content outside the block
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] strip-block: .claude/hooks/bkit-preflight.sh
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes opencode.json on full uninstall (renders @@sentinel@@ keys before strip-scope)
[bkit-uninstall-test] delete (empty after JSON scope strip): .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .opencode

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes opencode.json holding every provider block and tracker entry earlier installs left
[bkit-uninstall-test] delete (empty after JSON scope strip): .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .opencode

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a github tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a linear tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a jira tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves opencode.json when the consumer added their own key
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > deletes .bkit/version on a full/core uninstall (bkit install-state, zero-footprint)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > prunes deleted paths from .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete mirror: .claude/agents/bkit-foo.md
[bkit-uninstall-test] prune empty dir: .claude/agents
[bkit-uninstall-test] update version pin: .bkit/version (pruned 1)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > leaves .bkit/version byte-identical on a targeted uninstall that prunes nothing
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > does not rewrite .bkit/version on a targeted dry-run (no writes)
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do

[bkit-uninstall-test] [dry-run] update version pin: .bkit/version (pruned 1)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (github)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (linear)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > strips package.json bkit install-state block on full/core uninstall (jira)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] package.json: removed bkit install-state block

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (github)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (linear)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps package.json bkit block on targeted (non-core) uninstall (jira)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > strip-block is idempotent: running on already-stripped file no-ops
[bkit-uninstall-test] preserve: AGENTS.md (markered-text but no bkit markers found — 100% consumer content)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — nuke > --nuke --yes deletes all present files without interactive prompt
[bkit-uninstall-test] delete: AGENTS.md
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/.env.example
[bkit-uninstall-test] delete: .bkit/version
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > strips allow/deny/ask together, including install's WebFetch enrichment
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/settings.json leaves no grants behind > preserves a permission the consumer added themselves
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .claude/settings.json
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > deletes .claude/bkit-cloud.md when the claude host is uninstalled
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .claude/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .claude/bkit-cloud.md cleanup > leaves .claude/bkit-cloud.md untouched when claude is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > deletes .cursor/bkit-cloud.md when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.cursor/hooks.json                               | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.cursor/cli.json                                 | skip-absent            | file not found — nothing to do
.cursor/rules/bkit-rules.mdc                     | skip-absent            | file not found — nothing to do
.cursor/mcp.json                                 | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .cursor/bkit-cloud.md cleanup > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup doc)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .codex/bkit-cloud.md cleanup > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > leaves .bkit/templates/ and the payload links in a linked worktree of the package root
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > still deletes .bkit/templates/ and the payload links in an ordinary consumer folder
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/version (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/allowlist.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/authoring.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cloud.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/cli.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/comparison.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/install.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/jsonl.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/LICENSE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/pipeline.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/providers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/prompts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/router.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/templates.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/trackers.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/workflows.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/README.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .bkit/templates/
[bkit-uninstall-test] delete: .bkit/core (payload view link)
[bkit-uninstall-test] delete: .bkit/shared (payload view link)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — bkit's own repository > install and uninstall agree on a linked worktree: neither changes .bkit/templates/
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
AGENTS.md                                        | skip-absent            | file not found — nothing to do
.gitignore                                       | skip-absent            | file not found — nothing to do
.gitattributes                                   | skip-absent            | file not found — nothing to do
.bkit/.env.example                               | skip-absent            | file not found — nothing to do
.bkit/version                                    | skip-absent            | file not found — nothing to do
.bkit/allowlist.json                             | skip-absent            | file not found — nothing to do
.bkit/authoring.md                               | skip-absent            | file not found — nothing to do
.bkit/cloud.md                                   | skip-absent            | file not found — nothing to do
.bkit/cli.md                                     | skip-absent            | file not found — nothing to do
.bkit/comparison.md                              | skip-absent            | file not found — nothing to do
.bkit/install.md                                 | skip-absent            | file not found — nothing to do
.bkit/jsonl.md                                   | skip-absent            | file not found — nothing to do
.bkit/LICENSE.md                                 | skip-absent            | file not found — nothing to do
.bkit/pipeline.md                                | skip-absent            | file not found — nothing to do
.bkit/providers.md                               | skip-absent            | file not found — nothing to do
.bkit/prompts.md                                 | skip-absent            | file not found — nothing to do
.bkit/router.md                                  | skip-absent            | file not found — nothing to do
.bkit/templates.md                               | skip-absent            | file not found — nothing to do
.bkit/trackers.md                                | skip-absent            | file not found — nothing to do
.bkit/workflows.md                               | skip-absent            | file not found — nothing to do
.bkit/README.md                                  | skip-absent            | file not found — nothing to do
.agents/context.md                               | skip-absent            | file not found — nothing to do
.agents/docs.md                                  | skip-absent            | file not found — nothing to do
.agents/rules.md                                 | skip-absent            | file not found — nothing to do
.agents/skills.md                                | skip-absent            | file not found — nothing to do
.agents/shortcuts.md                             | skip-absent            | file not found — nothing to do
.bkit/lite.md                                    | skip-absent            | file not found — nothing to do


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 1418ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 756ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (14 tests) 465ms
(node:15884) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (113 tests) 664ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 558ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 330ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 80ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 119ms
(node:18236) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:18236) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 89ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/architecture.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/setup.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/testing.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/observability.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/data-schema.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/deployments.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > inserts later adoptions around existing topics, equivalents and project-specific rows
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/design.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > migrates the wrapper and registers a row, then repeats as a no-op
[bkit-install] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] register: docs/noise.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > writes nothing on a dry run
[bkit-install] [dry-run] migrate: docs/noise.md — removed the bkit ownership wrapper, now a project document (text inside and outside the wrapper kept)
[bkit-install] [dry-run] register: docs/noise.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > keeps an ambiguous wrapper and reports it
[bkit-install] docs/noise.md: left as it is — one of `bkit:start` / `bkit:end` is missing, so bkit cannot tell its wrapper from your text. Delete any `bkit:start` / `bkit:end` / `bkit:managed` lines by hand; the file is yours.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row when an indexed equivalent covers the topic
[bkit-install] skip: docs/noise.md — .agents/docs.md already lists docs/other/noise.md for this topic, so no row was added. Add a row by hand if both documents matter.

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > reports instead of throwing when docs is a regular file
[bkit-install] docs/technology.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/design.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/architecture.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/setup.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/security.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/testing.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/observability.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/data-schema.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/deployments.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.
[bkit-install] docs/noise.md: skipped — it could not be inspected (ENOTDIR). bkit neither reads nor indexes it.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers a present default doc when its only equivalent row points at a missing file
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > syncProjectDocs registers a present docs/{topic}.md beside a Not equivalent row
[bkit-install] register: docs/security.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > adds no row and reports a problem when the index has a row it cannot read
[bkit-install] .agents/docs.md: not edited — .agents/docs.md has a Project Documents row bkit cannot read (| **docs/noise.md** | Noise |), so it may already list the document. Add a row for the project documents you copied under a `## Project Documents` table below `<!-- bkit:end -->` by hand.

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 86ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 53271ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1235ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 991ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 326ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 326ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 318ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 315ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 317ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 317ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 322ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 305ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 541ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 372ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 390ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 371ms
     ✓ PASS is 0 failures with or without reports 477ms
     ✓ clears a previous attempt's reports before the gate runs 337ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 442ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 705ms
     ✓ a log under the outbox is named main-checkout relative in the record 677ms
     ✓ a log small enough is copied whole: not clamped, raw null 519ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 470ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1199ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 469ms
     ✓ numbers runs within the workflow's active run and per step 698ms
     ✓ tests run --file records the tested snapshot on its test-run row 356ms
     ✓ a FAIL test-run row records each failing case as file and name 330ms
     ✓ a PASS test-run row records no failed tests 726ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 331ms
     ✓ preserves the formal result when local evidence capture is unavailable 731ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 432ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 425ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 706ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 575ms
     ✓ --since-pass-of skips failing runs and steps it does not name 974ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 867ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 484ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 445ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 456ms
     ✓ a failed importer search runs the whole check 436ms
     ✓ --changed-since=feature-base starts at the feature's start commit 456ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 643ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 413ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 391ms
     ✓ a failing required push gate leaves the failed marker 341ms
     ✓ uncommitted code blocks the receipt until it is committed 492ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 362ms
     ✓ only the required push gate records a receipt 472ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 471ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 416ms
     ✓ a planned test that passes is a vacuous gap, exit 1 302ms
     ✓ a file that fails to load is a red of kind red-not-loaded 353ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 431ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 704ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 520ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 373ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 482ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 450ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 411ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 382ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 486ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 373ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 474ms
       ✓ a resumed tests red skips a taken-over entry 367ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 475ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 541ms
     ✓ green: a passed-accepted test is already landed, not a gap 328ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 484ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 495ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 502ms
       ✓ green leaves a changed test the plan no longer names out of changed 616ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 879ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 411ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 619ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 384ms
     ✓ green: --group audits only that group's tasks 372ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 537ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 641ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 519ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 545ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 530ms
     ✓ green: lists each gap kind, with the runner output 555ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 956ms
   ✓ bkit tests run — status lock and compatibility publication (4)
     ✓ retries status append lock when a competing holder releases between stat and read 439ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 416ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 393ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 435ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 12231ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 7367ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3139ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1715ms
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (24 tests | 3 failed) 269767ms
   ❯ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 1799ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 1148ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 1132ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 886ms
     × tests run waits for a held tests lock and runs the gate once the holder finishes 10898ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 2016ms
     × tests run holds the tests lock for the whole gate, so a second tests run waits 11004ms
     ✓ tests red runs its test file without waiting for a held tests lock 1192ms
     ✓ tests run under CI=true never waits on a held tests lock 2048ms
     ✓ tests run under CI=1 never waits on a held tests lock 946ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 707ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 820ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 1041ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 1081ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 1039ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 4256ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 3920ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 1558ms
     ✓ observes a unique helper identity through the real changed-files gate 3006ms
     ✓ charges an unavailable queue observation before a later verified wait 3780ms
   ❯ bkit tests jump (3)
     × tests jump moves a waiting run to the front of the tests line 180093ms
     ✓ tests jump refuses a run name no waiting run carries 31388ms
     ✓ tests jump refuses a run name two waiting runs share 683ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 3324ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > tests lock through a consumer's wrapped gate > tests run waits for a held tests lock and runs the gate once the holder finishes
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-3WXdgN/consumer/logs/run.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
    201|   }
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:335:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > tests lock through a consumer's wrapped gate > tests run holds the tests lock for the whole gate, so a second tests run waits
Error: process exited before writing waiting for tests to /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-tests-lock-4vXDb7/consumer/logs/second.md
 ❯ waitForFile .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:199:13
    197|     if (fs.existsSync(file) && fs.readFileSync(file, "utf-8").includes…
    198|     if (child.exitCode !== null || child.signalCode !== null)
    199|       throw new Error(`process exited before writing ${text} to ${file…
       |             ^
    200|     await delay(20);
    201|   }
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:382:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts > bkit tests jump > tests jump moves a waiting run to the front of the tests line
Error: Test timed out in 180000ms.
If this is a long-running test, pass a timeout value as the last argument or configure it globally with "testTimeout".
 ❯ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts:700:3
    698|   ];
    699|
    700|   it("tests jump moves a waiting run to the front of the tests line", …
       |   ^
    701|     const holder = await hold();
    702|     const runs = [];

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed | 17 passed (18)
      Tests  3 failed | 1641 passed | 3 skipped (1647)
   Start at  23:08:44
   Duration  269.89s (tests 100%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-2.log.reports/vitest-99384.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-2.log.reports/bats-inCU23 tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 586 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 360 ms
ok 3 refresh drops a file deleted in the index from the build # in 304 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 368 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 110 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 71 ms
ok 7 an absent doc is built from the starter # in 55 ms
ok 8 a doc with one marker stops the run and is not written # in 55 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 54 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 53 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 54 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts
Found 0 warnings and 0 errors.
Finished in 209ms on 8 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck
.../generator/checkout                   |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
.../generator/checkout                   |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc --noEmit && pnpm bkit:typecheck:tests

.../generator/checkout                   |  WARN  The field "pnpm.overrides" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.overrides" at the root of the workspace instead.
.../generator/checkout                   |  WARN  The field "pnpm.patchedDependencies" was found in /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build/tmp/1052-outside-review/generator/checkout/package.json. This will not take effect. You should configure "pnpm.patchedDependencies" at the root of the workspace instead.

> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: related, named
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2102 of 3480 lines (172 KB of 281 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
