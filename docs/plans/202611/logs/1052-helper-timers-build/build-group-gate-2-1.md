
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 60903ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 11124ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1355ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1124ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 787ms
     ✓ node — with no report path the test file is left as it was 9299ms
     ✓ bats — with no report path the test file is left as it was 1406ms
     ✓ node — with no report path the test file is left as it was 945ms
     ✓ vitest — with no report path the test file is left as it was 767ms
     ✓ a run naming files of two kinds is refused as a usage error 445ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 543ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 668ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 427ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 362ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 572ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 520ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30556ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 63944ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1156ms
   ✓ preserves the requested event for selected-workflow verification 645ms
   ✓ requires selected other-workflow success at the exact pushed head 1211ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1184ms
     ✓ saves the failed job count without the capstone job 321ms
     ✓ a CI selection keeps the failed job names, capstone left out 773ms
     ✓ counts the capstone job when it is the only failed job 487ms
     ✓ saves no failed job count when no job failed 309ms
     ✓ filters branch and PR discovery by configured workflow and exact head 576ms
     ✓ freezes explicit workflow run attempt and all failed job pages 398ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1075ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1786ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 332ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 339ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 625ms
     ✓ rejects a workflow result count smaller than its returned records 304ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 744ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1003ms
     ✓ checks the named repository base and fails closed on missing evidence 572ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 474ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 488ms
     ✓ rejects MCP capstone jobs belonging to another run 728ms
     ✓ --fetch refreshes origin/<branch> before gating 391ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 305ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 375ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 688ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 510ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1057ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 466ms
     ✓ a failed re-trigger push names the cause in the log 769ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 922ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1117ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 573ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 637ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 555ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 355ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 640ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 645ms
     ✓ CLI: verdict JSON, body scan, exit codes 562ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 353ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 758ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 880ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 832ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 829ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 330ms
     ✓ re-trigger on dev only uses the record of its own FID 413ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 485ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 467ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1167ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1157ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 781ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 902ms
     ✓ debug: a failure test run is a failed run 647ms
     ✓ debug: a timed_out test run is a failed run 1712ms
     ✓ debug: a startup_failure test run is a failed run 1088ms
     ✓ debug: a test run still in progress or cancelled is not returned 726ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1277ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 532ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1728ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 421ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 632ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 505ms
     ✓ --file and --step go together 387ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2001ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 450ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 456ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 419ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 506ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 416ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 436ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 533ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 748ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 536ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 162759ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 937ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 7332ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 738ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 664ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 676ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 867ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1234ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1609ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 834ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 565ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 717ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 721ms
     ✓ design installs dependencies like build and debug 564ms
     ✓ plan installs dependencies like build and debug 562ms
     ✓ design stops on a failed install (5) 556ms
     ✓ plan stops on a failed install (5) 513ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 701ms
     ✓ tracks origin/feat/{fid} when only the remote has it 635ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 517ms
     ✓ reports a package manager that could not run (127) apart from a failed install 586ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1230ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1906ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1916ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1650ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1614ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1269ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1500ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1072ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 803ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 829ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 784ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 798ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1140ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1196ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1101ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1136ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1173ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1251ms
     ✓ build: a leftover in a path with a space is set aside 1544ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1220ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1136ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1325ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1375ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1208ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1387ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1417ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1371ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1268ms
     ✓ build: restoring a file over a fully saved directory succeeds 1094ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 921ms
     ✓ build: saves an ignored submodule commit alone 1432ms
     ✓ build: saves an ignored submodule commit beside a source edit 1573ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1901ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1623ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1769ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1332ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1149ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1418ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1120ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1586ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1584ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1801ms
     ✓ build: honors a stable excludes file with different case in the config 1545ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1148ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1690ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1391ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1465ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1339ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1483ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2165ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1699ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1555ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1611ms
     ✓ build: a submodule with a changed commit survives resume 2885ms
     ✓ build: a submodule with an inner edit survives resume 2546ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1964ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1881ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1943ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2547ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3072ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 318ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1647ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2075ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2010ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2246ms
     ✓ commits leftovers when a copy entry points outside the checkout 2057ms
     ✓ never commits the entries setup copies in from the main checkout 1790ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2533ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1034ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 899ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 939ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 870ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 948ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 940ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1241ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1972ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1861ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 838ms
     ✓ leaves a clean worktree's history alone 1737ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2302ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2440ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2431ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2750ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2668ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2281ms
     ✓ does not mark a resumed worktree it did not create 1217ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 447ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 397ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 337ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 812ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1350ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1881ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1029ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 166410ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 810ms
     ✓ produces byte-identical output to merge=union 551ms
     ✓ restores a trailing newline so the next append starts on its own line 335ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 378ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 589ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 338ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 684ms
     ✓ refuses a lockfile whose regenerate command fails 355ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 384ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 343ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 354ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 390ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 322ms
     ✓ refuses and aborts when a side deleted the install record 302ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 350ms
     ✓ resolves a conflict in each of two replayed commits across rounds 310ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 461ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 353ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 387ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 339ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 319ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 343ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 384ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 307ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 354ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 493ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 464ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 376ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 386ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 868ms
     ✓ runs exactly one git push 599ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 448ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 709ms
     ✓ --require-ci pushes as-is when dev has not moved 304ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 745ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 976ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 590ms
     ✓ --mode=abort pushes when the branch has no open PR 822ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 422ms
     ✓ --open-pr carries the MCP answer and skips gh 328ms
     ✓ --mode=abort on dev pushes plainly without probing 338ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1036ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 557ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 629ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1806ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 707ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1076ms
     ✓ a level local dev is a plain push, recording nothing extra 301ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 756ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 378ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 308ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 309ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 311ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 379ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 352ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 413ms
   ✓ branches scan-diff (41)
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 308ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 314ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 315ms
     ✓ scan-diff finds an added skip 311ms
     ✓ scan-diff reports a disabled test with its line 381ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 303ms
     ✓ scan-diff ignores a removed comment in a test file 308ms
     ✓ scan-diff still reports a removed assertion 329ms
     ✓ scan-diff finds an added unittest skip 303ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 935ms
     ✓ a title that already carries the marker is left alone 574ms
     ✓ with no open PR: pushes the marker commit and edits no title 509ms
     ✓ a re-run is deduped: no second marker commit 744ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 741ms
     ✓ --title-set skips gh entirely 369ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 734ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1291ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 620ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1585ms
     ✓ continues only the explicitly recorded target through the public merge command 1064ms
     ✓ fetches the unseen feature head before classifying the base 657ms
     ✓ fast forwards the feature before either base path is chosen 1317ms
     ✓ merges divergent feature tips without rebasing either side 832ms
     ✓ continues the feature merge before starting a dev merge 1367ms
     ✓ publishes local code with a CI running head before bookkeeping 1613ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2419ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1781ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1261ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 366ms
     ✓ Path B once dev moved; --head checks a given commit 541ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 456ms
     ✓ --merge-docs merges dev when docs/ is behind 700ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 534ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 853ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 921ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 845ms
     ✓ --merge-docs skips an empty bkit:generate script 763ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 653ms
     ✓ --merge-docs never merges on dev itself 648ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 971ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 761ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 782ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 775ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 464ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1088ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1518ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1030ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 878ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 884ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1305ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 985ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1124ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 896ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 513ms
     ✓ exits 10 when the fetch fails 349ms
     ✓ refuses --merge-docs with --head, and an unknown --head 384ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 626ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 980ms
     ✓ a failed install stops ship (16) 1024ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 731ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 630ms
     ✓ exits 10 when the fetch fails 569ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 357ms
     ✓ preserves unlanded file type changes in the shared landed comparison 368ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 806ms
     ✓ names only the file whose branch version never reached dev 817ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 850ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1037ms
     ✓ a path under a directory named : that dev never touched is not reported landed 380ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 377ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1499ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1659ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1821ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1681ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3828ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4913ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 903ms
     ✓ local: names unpushed dev as the cause when the branch carries it 821ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 912ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2547ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2929ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1810ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7234ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1567ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1781ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1469ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1154ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2873ms
     ✓ land removes the worktree when only the copied .env is untracked 2066ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1895ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2156ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3183ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1614ms
     ✓ landPr refuses a main-based PR without retrying 694ms
     ✓ landPr refuses when the PR base is unknown 629ms
     ✓ PR not open (closed): stops (17) at once, no retry 1019ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 666ms
     ✓ --attempt names the merge round in a fix commit 734ms
     ✓ commits a rewritten and a deleted tracked file 1072ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 605ms
     ✓ reports undeclared and runs nothing with no scripts 791ms
     ✓ reports undeclared and runs nothing with an empty script 372ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 596ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 842ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 613ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 716ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 930ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 706ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 684ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 353ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 193728ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 339ms
   ✓ bkit workflows fail (47)
     ✓ aborts a rebase only when one is in progress 406ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 318ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 341ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 308ms
   ✓ bkit workflows close (27)
     ✓ defaults the close row to ending done 301ms
     ✓ writes one completeness row per close 425ms
     ✓ still closes when the completeness check throws 365ms
     ✓ still closes when the completeness row write throws 307ms
     ✓ ship: run.pr, size of the squash commit, and coverage 313ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 391ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 304ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 309ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 311ms
   ✓ bkit workflows handover (61)
     ✓ handover --push commits the record when a copy entry points outside the checkout 303ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 711ms
     ✓ --flush with nothing to record commits and pushes nothing 384ms
     ✓ --flush carries the named worktree's logs into the dev commit 815ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1130ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2186ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1852ms
     ✓ closePr titles the PR by the record it carries 1866ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12769ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1923ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2275ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1200ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1387ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1288ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1376ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1246ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2019ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12020ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1909ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1504ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2338ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1678ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1789ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2269ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1915ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1949ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1328ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1969ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1780ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2861ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3259ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3085ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1890ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1864ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2671ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1878ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1903ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 444ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 372ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1068ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 441ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1171ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1066ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1227ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1032ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1601ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1525ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1469ms
     ✓ --push on dev never carries a row whose references name another feature 1497ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1524ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2798ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2124ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2877ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1246ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1306ms
     ✓ a close that landed releases the lock 1966ms
     ✓ removes the worktree before it releases the lock 1708ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows links (2)
     ✓ names the branch, not the remote-tracking ref, in each URL 300ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 641ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 313ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1633ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1542ms
       ✓ a run closed by workflow-failed keeps no parked copy 1532ms
       ✓ a run closed by workflow-done keeps no parked copy 1528ms
       ✓ a FAILED run gets no row 1545ms
       ✓ a DONE run gets no row 1551ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1412ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 358ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 515ms
     ✓ finishes validated CI evidence rounds without local clamp records 328ms
     ✓ finishes a CI round only with its own failed job count 312ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 313ms
     ✓ reports a failed commit with exit 8 without writing the row 635ms
     ✓ a failed commit leaves no row staged in the index 808ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 488ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 768ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 961ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 754ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1289ms
   ✓ bkit steps gate (8)
     ✓ fails when the row does not list the artifact, or carries another attempt 376ms
   ✓ bkit steps finish (30)
     ✓ --commit=auto never stages a copied-in worktree.copy file 313ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 374ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 693ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 454ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 504ms
     ✓ a step that is not a code step never runs bkit:generate 492ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 695ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 711ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 739ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1009ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 697ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 904ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 390ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 459ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 447ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 511ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 363ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 423ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 374ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 932ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 55470ms
   ✓ bkit worktrees setup — adopt in place (10)
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1245ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1193ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 851ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 923ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 932ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 496ms
     ✓ runs the full gate for replayed debug code 868ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1078ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1361ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1143ms
     ✓ a push that fails without a server answer is returned once, never retried 1113ms
     ✓ a failed fetch is returned before anything is built 370ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1529ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1014ms
     ✓ lands from a clone whose fetch refspec omits dev 968ms
     ✓ build throwing stops the landing and removes the throwaway checkout 317ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ prMarker writes a FID-only marker with github wired and no issue 433ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 519ms
     ✓ retries a failed create once, and exits 5 when it fails twice 408ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 490ms
     ✓ prs open still opens against any other base 411ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 386ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 415ms
     ✓ exits 4 when gh errors and 80 when it needs auth 389ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 426ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 300ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 367ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 360ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 319ms
     ✓ prs merge refuses when the PR base is unknown 461ms
     ✓ prs merge reads the base from the one pr view it already makes 379ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 406ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 304ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 345ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 388ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 343ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 367ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 366ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 360ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 338ms
   ✓ bkit prs verbose-ci (4)
     ✓ is a no-op when the title already says so 420ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1513ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 61429ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1426ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1009ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 358ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 375ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 366ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 412ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 357ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 361ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 373ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 316ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 493ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 357ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 375ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 356ms
     ✓ PASS is 0 failures with or without reports 470ms
     ✓ clears a previous attempt's reports before the gate runs 364ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 348ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 377ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 864ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 500ms
     ✓ numbers runs within the workflow's active run and per step 870ms
     ✓ tests run --file records the tested snapshot on its test-run row 477ms
     ✓ a FAIL test-run row records each failing case as file and name 497ms
     ✓ a PASS test-run row records no failed tests 958ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 489ms
     ✓ without --file no row is written and the output carries row null 400ms
     ✓ preserves the formal result when local evidence capture is unavailable 1175ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 978ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 823ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1102ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 856ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 799ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 660ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 826ms
     ✓ a deleted file that no file mentions passes and the log says so 364ms
     ✓ a failed importer search runs the whole check 798ms
     ✓ --changed-since=feature-base starts at the feature's start commit 807ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 679ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 546ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 516ms
     ✓ a failing required push gate leaves the failed marker 444ms
     ✓ uncommitted code blocks the receipt until it is committed 602ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 433ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 332ms
     ✓ a planned test absent from a loaded report is a missing gap 376ms
     ✓ a file that fails to load is a red of kind red-not-loaded 446ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 556ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 598ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 426ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 349ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 511ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 592ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 440ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 653ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 392ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 480ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 398ms
     ✓ green: lists each gap kind, with the runner output 395ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 763ms
   ✓ bkit tests run — status lock and compatibility publication (4)
     ✓ retries status append lock when a competing holder releases between stat and read 434ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 403ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 403ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 461ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (49 tests) 99507ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1636ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2967ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2555ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 2764ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4451ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2064ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1141ms
     ✓ uses tested on a local formal row with no source discriminator 2846ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4448ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5542ms
     ✓ diagnostic comparison runs each unchanged failed file once 1614ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1313ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 680ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1078ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1338ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2276ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1351ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4811ms
     ✓ does not attribute a later report generation to the original suite 2236ms
     ✓ compares distinct classes in one file with one runner invocation 1985ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5246ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1288ms
     ✓ keeps gate generations separate across resume and reused log retries 2291ms
     ✓ recognizes passing reports and custom logs by captured provenance 1867ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 718ms
     ✓ a failing file absent at the base commit is the branch's 346ms
     ✓ a failed base install reads unknown and removes the worktree 356ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 494ms
     ✓ copies the worktreeCopy entries into the base checkout 480ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 2810ms
     ✓ a pull_request-event CI run at the base sha does not settle none 434ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 411ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 413ms
     ✓ the base test run does not inherit the hooks-off git config 479ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 770ms
     ✓ counts files committed since --base 443ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 557ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 309ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 566ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3204ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2142ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 3761ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1317ms
     ✓ runGit names ENOBUFS when output passes the limit 553ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 676ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2866ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2460ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 2701ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4656ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2134ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1262ms
     ✓ uses tested on a local formal row with no source discriminator 2745ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3783ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5194ms
     ✓ diagnostic comparison runs each unchanged failed file once 1638ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1207ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 619ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 932ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1169ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2201ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1469ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4552ms
     ✓ does not attribute a later report generation to the original suite 2998ms
     ✓ compares distinct classes in one file with one runner invocation 3214ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7393ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1769ms
     ✓ keeps gate generations separate across resume and reused log retries 2747ms
     ✓ recognizes passing reports and custom logs by captured provenance 1655ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 689ms
     ✓ a failing file absent at the base commit is the branch's 382ms
     ✓ an undeclared bkit:test:file reads unknown 363ms
     ✓ a failed base install reads unknown and removes the worktree 451ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 577ms
     ✓ copies the worktreeCopy entries into the base checkout 607ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3767ms
     ✓ a pull_request-event CI run at the base sha does not settle none 620ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 749ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 754ms
     ✓ the base test run does not inherit the hooks-off git config 829ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3622ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3332ms
     ✓ malformed .mcp.json fails install instead of being overwritten 656ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3044ms
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 5969ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (272 tests) 114206ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1801ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1610ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 1120ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 909ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 503ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 735ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 673ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1055ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 487ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 436ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1001ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 1109ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 684ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 524ms
     ✓ PASS is 0 failures with or without reports 1013ms
     ✓ clears a previous attempt's reports before the gate runs 1398ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 1036ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 900ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1616ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 627ms
     ✓ numbers runs within the workflow's active run and per step 1550ms
     ✓ tests run --file records the tested snapshot on its test-run row 855ms
     ✓ a FAIL test-run row records each failing case as file and name 877ms
     ✓ a PASS test-run row records no failed tests 1175ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 716ms
     ✓ without --file no row is written and the output carries row null 452ms
     ✓ preserves the formal result when local evidence capture is unavailable 1406ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2059ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1423ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1907ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1624ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1265ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1423ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 943ms
     ✓ a deleted file that no file mentions passes and the log says so 455ms
     ✓ a failed importer search runs the whole check 1387ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1248ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 985ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 888ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 868ms
     ✓ a failing required push gate leaves the failed marker 1021ms
     ✓ uncommitted code blocks the receipt until it is committed 1654ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1205ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 1067ms
     ✓ a planned test absent from a loaded report is a missing gap 1355ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1292ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 789ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1155ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 568ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 539ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 994ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1160ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1803ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1285ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 1060ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 876ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 589ms
     ✓ green: lists each gap kind, with the runner output 748ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1296ms
   ✓ bkit tests run — status lock and compatibility publication (4)
     ✓ retries status append lock when a competing holder releases between stat and read 831ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 641ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 702ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 945ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 527ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 513ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 329ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 351ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 436ms
     ✓ .husky/pre-push: first and last lines name the log 633ms
     ✓ .husky/pre-push: the hook body runs once 423ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 600ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 513ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 556ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 636ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 710ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 660ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 530ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 494ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 611ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 532ms
     ✓ .husky/pre-push: a gate fails → no disk prune 840ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 577ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 530ms
     ✓ a stale register stops the push before any gate runs 537ms
     ✓ bkit check fails → the push stops before any gate runs 521ms
     ✓ the dependency audit runs before any gate, when its script is present 580ms
     ✓ no dependency-audit script → skipped, the gates still run 528ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 644ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 589ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 650ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 622ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 962ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 613ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 731ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 787ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ branch with an open PR into dev, register current → push goes on 434ms
     ✓ branch with no open PR → no check, push goes on 623ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 678ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 435ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 975ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1944ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 1517ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 1284ms
     ✓ untrusted .envrc still prints the direnv allow line 868ms
     ✓ no .envrc → no direnv call 1402ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 2424ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2144ms
     ✓ base fetch fails → warns, gates run 4150ms
     ✓ dev push → no PR lookup 2730ms
     ✓ min push of a conflicting PR → blocked 3517ms
> [bkit] TRUNCATED HERE — 526 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 20027ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 10622ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5076ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4317ms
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 2423ms
(node:60200) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (113 tests) 801ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 599ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 252ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 611ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 512ms
(node:63006) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:63006) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 145ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 108ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 117ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 28ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 261814ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 309ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 484ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 593ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 363ms
     ✓ a refused --continue carries git's own reason 458ms
     ✓ --file records nothing for a refused rebase 425ms
     ✓ refuses a code conflict and aborts the rebase on the spot 460ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 885ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 523ms
     ✓ produces byte-identical output to merge=union 944ms
     ✓ restores a trailing newline so the next append starts on its own line 487ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 446ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 639ms
     ✓ refuses a union that leaves a line which is not JSON 470ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 515ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 674ms
     ✓ refuses a lockfile whose regenerate command fails 602ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 713ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 786ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 794ms
     ✓ refuses and aborts when both sides changed the hand-written region 410ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 463ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 498ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 698ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 397ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 509ms
     ✓ refuses and aborts when a side deleted the install record 407ms
     ✓ refuses a conflicted doc the repo's script does not list 361ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 350ms
     ✓ removes a stale sentinel when the rebase succeeds 518ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 689ms
     ✓ resolves a conflict in each of two replayed commits across rounds 559ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 499ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 657ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 536ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 540ms
     ✓ refuses another feature's plan log and names the rule in the reason 368ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 366ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 535ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 497ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 359ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 561ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 421ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 507ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 374ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 486ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 482ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 622ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 694ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 312ms
       ✓ skips (12) when the base is unreachable in this clone 311ms
       ✓ skips (12) when nothing landed since the base 317ms
       ✓ runs (0) with the landed path count once dev moved 583ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 325ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 879ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 407ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 494ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 753ms
     ✓ runs exactly one git push 1209ms
     ✓ --set-upstream records the upstream 518ms
     ✓ refuses with no branch checked out 340ms
     ✓ --mode=dev refuses a feature checkout 331ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 857ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1355ms
     ✓ --require-ci pushes as-is when dev has not moved 567ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 890ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1255ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 322ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 729ms
     ✓ --mode=abort pushes when the branch has no open PR 690ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 537ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 349ms
     ✓ --open-pr carries the MCP answer and skips gh 512ms
     ✓ --mode=abort on dev pushes plainly without probing 662ms
     ✓ rejects an unknown mode 376ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1428ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 790ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 915ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2479ms
     ✓ skip-ci HEAD on the replay is refused 986ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2350ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3078ms
     ✓ a level local dev is a plain push, recording nothing extra 1161ms
     ✓ a record with no commits pushes nothing 873ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 610ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1264ms
     ✓ a rewritten branch is refused, never forced 867ms
     ✓ refuses dev and main with exit 21 and pushes nothing 501ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1239ms
     ✓ refuses a detached HEAD (exit 5) 567ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1026ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 714ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 746ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 831ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 348ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 810ms
     ✓ an up-to-date branch is a no-op 512ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 832ms
     ✓ a fetch that fails exits 10 399ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 497ms
     ✓ scan-diff still reports a new skip when its test … 488ms
     ✓ scan-diff reports a skip moved onto a different t… 431ms
     ✓ scan-diff does not cancel a skip moved between am… 441ms
     ✓ scan-diff does not spend an unchanged duplicate t… 466ms
     ✓ scan-diff recognizes a renamed test file 553ms
     ✓ scan-diff recognizes a suite moved into a differe… 437ms
     ✓ scan-diff does not let unrelated additions hide a… 454ms
     ✓ scan-diff attributes deletion to its old test ins… 454ms
     ✓ scan-diff consumes each moved assertion once and … 478ms
     ✓ scan-diff does not match identical assertions fro… 474ms
     ✓ scan-diff does not match the same leaf test name … 513ms
     ✓ scan-diff does not match a same-named test with d… 462ms
     ✓ scan-diff does not match a same-named test with c… 492ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 523ms
     ✓ --paths with no match exits 1 413ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 328ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 611ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 599ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 430ms
     ✓ --marker reads a diff over 1 MiB 472ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 545ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 505ms
     ✓ scan-diff finds an added skip 536ms
     ✓ scan-diff ignores a skip predating the base 453ms
     ✓ scan-diff reports a disabled test with its line 669ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 510ms
     ✓ scan-diff ignores a removed comment in a test file 479ms
     ✓ scan-diff ignores an assertion moved within the file 446ms
     ✓ scan-diff still reports a removed assertion 501ms
     ✓ scan-diff reports an assertion re-added only outside the test file 462ms
     ✓ scan-diff finds an added pytest mark skip 564ms
     ✓ scan-diff finds an added unittest skip 468ms
     ✓ scan-diff finds an added bare skip call 439ms
     ✓ scan-diff ignores a quoted skip in a documentation file 481ms
     ✓ scan-diff ignores a marker literal in a non-test source file 487ms
     ✓ scan-diff ignores an assertion whose expectation changed 556ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 525ms
     ✓ scan-diff reports a deleted test file 471ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 446ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1618ms
     ✓ a title that already carries the marker is left alone 1123ms
     ✓ with no open PR: pushes the marker commit and edits no title 1332ms
     ✓ a re-run is deduped: no second marker commit 1139ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1454ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 493ms
     ✓ --title-set skips gh entirely 998ms
     ✓ refuses dev and main (exit 21) 357ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1631ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2746ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1638ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3319ms
     ✓ continues only the explicitly recorded target through the public merge command 2680ms
     ✓ fetches the unseen feature head before classifying the base 1690ms
     ✓ fast forwards the feature before either base path is chosen 3940ms
     ✓ merges divergent feature tips without rebasing either side 1892ms
     ✓ continues the feature merge before starting a dev merge 3015ms
     ✓ publishes local code with a CI running head before bookkeeping 3367ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4364ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2837ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1905ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 676ms
     ✓ Path B once dev moved; --head checks a given commit 1298ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1176ms
     ✓ --merge-docs merges dev when docs/ is behind 1529ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1442ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1524ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1604ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1287ms
     ✓ --merge-docs skips an empty bkit:generate script 1224ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1022ms
     ✓ --merge-docs never merges on dev itself 999ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1521ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1191ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1030ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1268ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 603ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1222ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1790ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1612ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1970ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1618ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1772ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1294ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1514ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1211ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 788ms
     ✓ exits 10 when the fetch fails 418ms
     ✓ refuses --merge-docs with --head, and an unknown --head 450ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 802ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1317ms
     ✓ a failed install stops ship (16) 1974ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 840ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 771ms
     ✓ exits 10 when the fetch fails 642ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 479ms
     ✓ preserves unlanded file type changes in the shared landed comparison 401ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1162ms
     ✓ names only the file whose branch version never reached dev 1360ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1360ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1277ms
     ✓ a path under a directory named : that dev never touched is not reported landed 650ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 394ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 635ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2232ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2372ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2490ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3071ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5681ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 8779ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 910ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1103ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 976ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3508ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2509ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2457ms
     ✓ uses tree entry equivalence for design and plan land cleanup 9134ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2125ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1893ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2023ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1070ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3379ms
     ✓ land removes the worktree when only the copied .env is untracked 2583ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2321ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3452ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5026ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2761ms
     ✓ landPr refuses a main-based PR without retrying 652ms
     ✓ landPr refuses when the PR base is unknown 853ms
     ✓ PR not open (closed): stops (17) at once, no retry 799ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 550ms
     ✓ --attempt names the merge round in a fix commit 614ms
     ✓ commits a rewritten and a deleted tracked file 638ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 497ms
     ✓ reports undeclared and runs nothing with no scripts 366ms
     ✓ reports undeclared and runs nothing with an empty script 379ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 472ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 541ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 387ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 498ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 471ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 523ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 536ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 350ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 82015ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 15809ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2831ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1882ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1661ms
     ✓ node — with no report path the test file is left as it was 12586ms
     ✓ bats — with no report path the test file is left as it was 2761ms
     ✓ node — with no report path the test file is left as it was 2258ms
     ✓ vitest — with no report path the test file is left as it was 1693ms
     ✓ a run naming files of two kinds is refused as a usage error 1110ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1466ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 2124ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 1459ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 907ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1386ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1094ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30978ms

 Test Files  16 passed (16)
      Tests  1604 passed | 3 skipped (1607)
   Start at  20:17:48
   Duration  282.42s (tests 100%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-group-gate-2-1.log.reports/vitest-22642.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-group-gate-2-1.log.reports/bats-PhKswd tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 890 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 1046 ms
ok 3 refresh drops a file deleted in the index from the build # in 967 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 641 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 205 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 136 ms
ok 7 an absent doc is built from the starter # in 98 ms
ok 8 a doc with one marker stops the run and is not written # in 89 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 113 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 113 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 113 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts
Found 0 warnings and 0 errors.
Finished in 350ms on 5 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js docs/capabilities.md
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


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1925 of 3178 lines (157 KB of 258 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
