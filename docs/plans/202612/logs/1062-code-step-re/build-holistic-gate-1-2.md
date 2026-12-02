
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tests.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tests.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 92815ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20219ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2235ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2263ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1438ms
     ✓ node — with no report path the test file is left as it was 20194ms
     ✓ bats — with no report path the test file is left as it was 2882ms
     ✓ node — with no report path the test file is left as it was 2798ms
     ✓ vitest — with no report path the test file is left as it was 2069ms
     ✓ a run naming files of two kinds is refused as a usage error 949ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1207ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1709ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 1365ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 742ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1116ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 789ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30828ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 145883ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 2006ms
   ✓ preserves the requested event for selected-workflow verification 2463ms
   ✓ requires selected other-workflow success at the exact pushed head 2231ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2878ms
     ✓ saves the failed job count without the capstone job 1406ms
     ✓ a CI selection keeps the failed job names, capstone left out 2052ms
     ✓ counts the capstone job when it is the only failed job 2087ms
     ✓ saves no failed job count when no job failed 1141ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 338ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1482ms
     ✓ freezes explicit workflow run attempt and all failed job pages 1243ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2342ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 4778ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 1586ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 1792ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 1757ms
     ✓ rejects a workflow result count smaller than its returned records 2048ms
     ✓ validates normalized fallback evidence against the requested identity 357ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 2300ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2483ms
     ✓ checks the named repository base and fails closed on missing evidence 954ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 737ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 756ms
     ✓ rejects MCP capstone jobs belonging to another run 1020ms
     ✓ --fetch refreshes origin/<branch> before gating 732ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 612ms
       ✓ a source change past the validated head refuses (17) and names the path 438ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 494ms
       ✓ --validated without --month / --fid is a usage error (2) 407ms
       ✓ a validated sha that is not an ancestor refuses (17) 404ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 1223ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 1015ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1144ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 442ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1289ms
     ✓ a failed re-trigger push names the cause in the log 2527ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1950ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1900ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1269ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 543ms
     ✓ gh-error: every poll errored 444ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1330ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1187ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 663ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1245ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1855ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 1348ms
     ✓ CLI: verdict JSON, body scan, exit codes 1722ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 1744ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 1200ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 1091ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 831ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 618ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 457ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1384ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 2298ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 3304ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 2332ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 592ms
     ✓ re-trigger on dev only uses the record of its own FID 767ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 817ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 906ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 372ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 309ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1551ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 390ms
       ✓ without --repo no call gains a --repo flag 574ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2174ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 356ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 355ms
     ✓ refuses an unknown --reason 344ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 669ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 610ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 399ms
     ✓ CI_DEV refuses the slug "../../etc" (exit 9) 309ms
     ✓ CI_DEV refuses the slug "12;rm -rf" (exit 9) 376ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 541ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 483ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 525ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 871ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 1416ms
     ✓ debug: a failure test run is a failed run 1174ms
     ✓ debug: a timed_out test run is a failed run 2060ms
     ✓ debug: a startup_failure test run is a failed run 1248ms
     ✓ debug: a test run still in progress or cancelled is not returned 1794ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 1410ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 1983ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 3399ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 1118ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 1045ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 907ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1454ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 1148ms
     ✓ --file and --step go together 911ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4089ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 1617ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 1470ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 936ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1472ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1130ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 834ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 825ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 1429ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 1127ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 368490ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2268ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 15899ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1314ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1055ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 996ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1231ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1781ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2717ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1061ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 850ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 439ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 966ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1078ms
     ✓ design installs dependencies like build and debug 1094ms
     ✓ plan installs dependencies like build and debug 1107ms
     ✓ design stops on a failed install (5) 974ms
     ✓ plan stops on a failed install (5) 1067ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 952ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1212ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 951ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1149ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1487ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3113ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 4272ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 4187ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3766ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3956ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3723ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2844ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2119ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2579ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1920ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2380ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2682ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2498ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2626ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2611ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3371ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3710ms
     ✓ build: a leftover in a path with a space is set aside 4186ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 3629ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 3032ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 4063ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2941ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3256ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 4380ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 4313ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 3595ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 3835ms
     ✓ build: restoring a file over a fully saved directory succeeds 2578ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2698ms
     ✓ build: saves an ignored submodule commit alone 5072ms
     ✓ build: saves an ignored submodule commit beside a source edit 4685ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 5594ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 4471ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3917ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2396ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 2498ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 4227ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 5211ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3808ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 4072ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 3870ms
     ✓ build: honors a stable excludes file with different case in the config 3146ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2372ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2890ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 3465ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 3606ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2550ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2822ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 4060ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2665ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 5353ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 3259ms
     ✓ build: a submodule with a changed commit survives resume 6498ms
     ✓ build: a submodule with an inner edit survives resume 6018ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4623ms
     ✓ build: a staged edit outside the record never rides into the carry commit 7136ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 4403ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 4383ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 4722ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 594ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 3649ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 3234ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3021ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 4283ms
     ✓ commits leftovers when a copy entry points outside the checkout 2717ms
     ✓ never commits the entries setup copies in from the main checkout 2729ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 3344ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1603ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1562ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 2363ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 2058ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1666ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1497ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2376ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2153ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3210ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1237ms
     ✓ leaves a clean worktree's history alone 2152ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3622ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3769ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 11066ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 9162ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 5978ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 8177ms
     ✓ does not mark a resumed worktree it did not create 2005ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1625ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 1850ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 1969ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 1491ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 1142ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 1161ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 3129ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 4006ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1892ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 129118ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 549ms
     ✓ adopts the main checkout even when called from a linked worktree 950ms
     ✓ design refuses to work in place on dev 925ms
     ✓ plan refuses to work in place on dev 606ms
     ✓ build refuses to work in place on dev 578ms
     ✓ ship refuses to work in place on dev 848ms
     ✓ build in place on main is refused 312ms
     ✓ design and plan in place on main are refused 506ms
     ✓ still adopts a cloud session branch whose upstream is main 377ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2943ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 739ms
     ✓ the adopted linked worktree holds the log directory 548ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 518ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2906ms
     ✓ says so when the adopted worktree has no hooks directory 1605ms
     ✓ does not report a ~ hooks directory that exists 1450ms
     ✓ names no package install for a missing hooks directory outside the checkout 931ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 993ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1111ms
     ✓ may debug in place on dev 489ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1165ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1799ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1207ms
     ✓ a new run of the same FID rewrites startSha 1574ms
     ✓ a resume of the same FID reuses the record 1853ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 2287ms
       ✓ drops a commit id that is not on the branch 2752ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1852ms
       ✓ writes an empty commit list when the run has no run-commits row 1983ms
       ✓ ignores a row from before the open run started 1755ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2294ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 2958ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 2364ms
       ✓ ignores the row on origin/dev when the run there is closed 3594ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2207ms
         ✓ wins over the row on origin/dev, which is then not needed 2457ms
         ✓ wins over the row in the checkout's own log while the run is open 2219ms
         ✓ still drops a commit id that is not on the branch 1785ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2212ms
         ✓ is ignored when it was parked for another workflow 2079ms
         ✓ is removed once the record is rebuilt 1683ms
         ✓ is removed when the live record already stands for the open run 1864ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 773ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 692ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 985ms
     ✓ a stale record without a lock is replaced 1142ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 780ms
     ✓ refuses inherited unpublished dev commits in every ship mode 8474ms
     ✓ names inherited commits and ship recovery in the refusal 4017ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 4345ms
     ✓ ship names a missing feat branch 735ms
     ✓ ship on dev refuses with the releases-stay-manual text 390ms
     ✓ refuses dev / main as the ship branch 616ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 2479ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 539ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 368ms
     ✓ fails with a fetch error when there is no origin to rebase onto 535ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 393ms
       ✓ checks no disk when there are no cleanup step files 914ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 1015ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 470ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 446ms
     ✓ never commits an entry only the main checkout's copy list names 562ms
   ✓ bkit worktrees remove (20)
     ✓ leaves a worktree without the marker in place 333ms
     ✓ preserves a marked worktree with uncommitted changes and its marker 1157ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 603ms
     ✓ tells a caller inside the removed worktree where to cd 1298ms
     ✓ fails with its own exit code when git cannot remove a marked path 1467ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 2070ms
       ✓ preserves staged-only mode during landed cleanup 1205ms
       ✓ preserves staged-only type during landed cleanup 1104ms
       ✓ preserves staged-only deletion during landed cleanup 994ms
       ✓ removes landed staged content when both index and working contents are on dev 1501ms
       ✓ deletes the proved local and remote branch at their landed tips 2350ms
       ✓ retains the remote branch when origin refuses its conditional deletion 4164ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 3104ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 3539ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 1234ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 702ms
       ✓ a branch already gone is reported as unavailable without claiming deletion 528ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 578ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 1308ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 424614ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 488ms
     ✓ rejects missing explicit and ambiguous existing branch selections 417ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 696ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 550ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 399ms
     ✓ a refused --continue carries git's own reason 507ms
     ✓ --file records nothing for a refused rebase 392ms
     ✓ refuses a code conflict and aborts the rebase on the spot 437ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 888ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 447ms
     ✓ produces byte-identical output to merge=union 1111ms
     ✓ restores a trailing newline so the next append starts on its own line 586ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1263ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 914ms
     ✓ refuses a union that leaves a line which is not JSON 622ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 629ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1108ms
     ✓ refuses a lockfile whose regenerate command fails 826ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1046ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 793ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 711ms
     ✓ refuses and aborts when both sides changed the hand-written region 561ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 675ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 836ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1223ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 561ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 631ms
     ✓ refuses and aborts when a side deleted the install record 389ms
     ✓ refuses a conflicted doc the repo's script does not list 397ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 357ms
     ✓ removes a stale sentinel when the rebase succeeds 488ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 645ms
     ✓ resolves a conflict in each of two replayed commits across rounds 604ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 595ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 951ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 850ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 859ms
     ✓ refuses another feature's plan log and names the rule in the reason 380ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 612ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 804ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 614ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 382ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 629ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 496ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 732ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 440ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 695ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 825ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 987ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1085ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 417ms
       ✓ skips (12) with no anchor 401ms
       ✓ skips (12) when the base is unreachable in this clone 413ms
       ✓ skips (12) when nothing landed since the base 422ms
       ✓ runs (0) with the landed path count once dev moved 872ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 467ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 866ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 520ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 832ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1220ms
     ✓ runs exactly one git push 724ms
     ✓ --set-upstream records the upstream 375ms
     ✓ refuses with no branch checked out 356ms
     ✓ --mode=dev refuses a feature checkout 354ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 748ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2205ms
     ✓ --require-ci pushes as-is when dev has not moved 937ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1581ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2262ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 604ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1362ms
     ✓ --mode=abort pushes when the branch has no open PR 1226ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1129ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 640ms
     ✓ --open-pr carries the MCP answer and skips gh 862ms
     ✓ --mode=abort on dev pushes plainly without probing 1096ms
     ✓ rejects an unknown mode 949ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 2658ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1031ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 948ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4014ms
     ✓ skip-ci HEAD on the replay is refused 777ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1483ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3050ms
     ✓ a level local dev is a plain push, recording nothing extra 862ms
     ✓ a record with no commits pushes nothing 524ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 384ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1224ms
     ✓ a rewritten branch is refused, never forced 427ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 920ms
     ✓ refuses a detached HEAD (exit 5) 514ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 857ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 746ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 709ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 800ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 463ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1129ms
     ✓ an up-to-date branch is a no-op 681ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 991ms
     ✓ a fetch that fails exits 10 443ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 577ms
     ✓ scan-diff still reports a new skip when its test … 536ms
     ✓ scan-diff reports a skip moved onto a different t… 472ms
     ✓ scan-diff does not cancel a skip moved between am… 492ms
     ✓ scan-diff does not spend an unchanged duplicate t… 623ms
     ✓ scan-diff recognizes a renamed test file 600ms
     ✓ scan-diff recognizes a suite moved into a differe… 709ms
     ✓ scan-diff does not let unrelated additions hide a… 674ms
     ✓ scan-diff attributes deletion to its old test ins… 887ms
     ✓ scan-diff consumes each moved assertion once and … 987ms
     ✓ scan-diff does not match identical assertions fro… 616ms
     ✓ scan-diff does not match the same leaf test name … 585ms
     ✓ scan-diff does not match a same-named test with d… 606ms
     ✓ scan-diff does not match a same-named test with c… 650ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 592ms
     ✓ --paths with no match exits 1 622ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 598ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 743ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1540ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 603ms
     ✓ scan-diff ignores a removed comment in a test file 524ms
     ✓ scan-diff ignores an assertion moved within the file 672ms
     ✓ scan-diff still reports a removed assertion 711ms
     ✓ scan-diff reports an assertion re-added only outside the test file 634ms
     ✓ scan-diff finds an added pytest mark skip 693ms
     ✓ scan-diff finds an added unittest skip 546ms
     ✓ scan-diff finds an added bare skip call 600ms
     ✓ scan-diff ignores a quoted skip in a documentation file 791ms
     ✓ scan-diff ignores a marker literal in a non-test source file 979ms
     ✓ scan-diff ignores an assertion whose expectation changed 913ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 662ms
     ✓ scan-diff reports a deleted test file 561ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 463ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4041ms
     ✓ publishes local code with a CI running head before bookkeeping 4335ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6556ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 5929ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 5965ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1853ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1747ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1586ms
     ✓ --merge-docs skips an empty bkit:generate script 1306ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1263ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2399ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2168ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2190ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1808ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2210ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 2206ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1369ms
     ✓ exits 10 when the fetch fails 726ms
     ✓ refuses --merge-docs with --head, and an unknown --head 777ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1632ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 3224ms
     ✓ a failed install stops ship (16) 2209ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1911ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1314ms
     ✓ exits 10 when the fetch fails 1629ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 943ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 7636ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 9805ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 4752ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 2324ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 9537ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 951ms
     ✓ reports undeclared and runs nothing with an empty script 2269ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 2771ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1949ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1136ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 341ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 926ms
     ✓ writes no row when status.jsonl does not exist 340ms
     ✓ aborts a rebase only when one is in progress 638ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 493ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 492ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 305ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 314ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 322ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 333ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 347ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 937ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 942ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 558ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 500ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 375ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 397ms
     ✓ skips an error file in the log folder that is a directory 358ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 345ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 312ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 358ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 449ms
     ✓ an unwritable stats path is logged and never fails the close 455ms
     ✓ appends the completeness row before the workflow-done row 561ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 526ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 582ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 822ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 503ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 537ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 429ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 309ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2271ms
     ✓ --flush with nothing to record commits and pushes nothing 1107ms
     ✓ --flush carries the named worktree's logs into the dev commit 1855ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3491ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 5107ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3897ms
     ✓ closePr titles the PR by the record it carries 3401ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15742ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 4528ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5317ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3435ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4139ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4249ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4617ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4404ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6796ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16807ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3460ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3582ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6836ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2872ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2360ms
     ✓ a close that landed releases the lock 2519ms
     ✓ removes the worktree before it releases the lock 3132ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 594ms
     ✓ names the branch, not the remote-tracking ref, in each URL 556ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 1218ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 1261ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2569ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 924ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3693ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 14097ms
       ✓ a run closed by workflow-failed keeps no parked copy 7815ms
       ✓ a run closed by workflow-done keeps no parked copy 6333ms
       ✓ a FAILED run gets no row 5416ms
       ✓ a DONE run gets no row 5836ms
     ✓ failed handover from dev removes the record and keeps recorded paths 4498ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 506ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1711ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 302ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 349ms
     ✓ a folder outside the outbox sessions folder is kept 349ms
     ✓ without --session-dir prints no sessionRemoved 300ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 574ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 957ms
     ✓ retries a failed create once, and exits 5 when it fails twice 972ms
     ✓ exits 5 when the open-PR probe errors 931ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 864ms
     ✓ prs open still opens against any other base 885ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ --number reads one PR, mergeable included 1208ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 954ms
     ✓ exits 4 when gh errors and 80 when it needs auth 852ms
     ✓ refuses a bad --state or --number 381ms
   ✓ bkit prs scan-body (10)
     ✓ flags [skip ci] in the landed commit body (exit 1) 335ms
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 305ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 609ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 591ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ takes an explicit --subject 876ms
     ✓ runs no merge when the PR is already MERGED 576ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 712ms
     ✓ prs merge refuses a PR whose base is main 892ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 1196ms
     ✓ prs merge refuses when the PR base is unknown 876ms
     ✓ prs merge reads the base from the one pr view it already makes 592ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ asks gh to refresh the PR head server-side 620ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 813ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 834ms
     ✓ never reads dev's required checks without --only-if-required 458ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 1144ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 829ms
     ✓ is not green when a check failed, naming it (exit 1) 585ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 840ms
     ✓ is not green on an empty rollup (total 0) 1195ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 581ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 924ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 572ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 3570ms
     ✓ runs an audit template's project-section change through bkit:gate:min 3074ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2520ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2099ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1975ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1083ms
     ✓ runs the full gate for replayed debug code 2960ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2045ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 2761ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 3516ms
     ✓ a push that fails without a server answer is returned once, never retried 2435ms
     ✓ a failed fetch is returned before anything is built 1036ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 3113ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 2681ms
     ✓ lands from a clone whose fetch refspec omits dev 2777ms
     ✓ build throwing stops the landing and removes the throwaway checkout 1026ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 412ms
     ✓ finishes validated CI evidence rounds without local clamp records 1089ms
     ✓ finishes a CI round only with its own failed job count 1135ms
     ✓ preserves local clamp enforcement when completing test rounds 382ms
   ✓ progress command output (4)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rejects ["--verdict=MAYBE"] 342ms
     ✓ rejects ["--strategy=YOLO"] 470ms
     ✓ rejects ["--failures=-1"] 417ms
     ✓ rejects ["--status=SKIPPED"] 581ms
     ✓ needs a message unless --commit=none 686ms
     ✓ reports a failed commit with exit 8 without writing the row 1228ms
     ✓ a failed commit leaves no row staged in the index 1186ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1688ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 1037ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1143ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 986ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1606ms
   ✓ bkit steps verdict (11)
     ✓ returns the verdict and every header field 801ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --ref reads the status file as committed on that ref, not from disk 679ms
     ✓ --ref exits 3 when the ref does not carry the status file 889ms
     ✓ fails on a placeholder left in the artifact 720ms
     ✓ fails when the row's verdict differs from the artifact's 842ms
     ✓ fails when the row does not list the artifact, or carries another attempt 680ms
     ✓ fails on a missing artifact 601ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 498ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a row missing its attempt 313ms
     ✓ fails a diagnose row missing its strategy, passes with it 930ms
     ✓ fails a run-tests row missing its scope, and an empty scope 943ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 428ms
   ✓ bkit steps finish (30)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 1803ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 2240ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 974ms
     ✓ --post needs --number; without --post there is no tracker key 817ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks the FID's shape for the wired tracker 379ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 1014ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 932ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 1109ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 557ms
     ✓ --attempt-of checks the row carries the derived counter 470ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1640ms
   ✓ bkit steps finish (12)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 309ms
     ✓ reads None under ## CRITICAL as zero items 392ms
     ✓ refuses a verify Fixable that disagrees with its gap lines 326ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 1078ms
     ✓ a step that is not a code step never runs bkit:generate 1185ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2482ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 3138ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 2007ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1862ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 2341ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1880ms
     ✓ --commit=none does not run bkit:generate 438ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 2966ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1381ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1337ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1326ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1805ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1380ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1777ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (263 tests) 151460ms
   ✓ CI evidence test rounds (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ no package.json, no scripts, or unparseable -> null 368ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 1358ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 735ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 1263ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 573ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 594ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 535ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 1350ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 682ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 1005ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1020ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 985ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 1204ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 1220ms
     ✓ PASS is 0 failures with or without reports 1157ms
     ✓ clears a previous attempt's reports before the gate runs 694ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 829ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 1164ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2265ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 905ms
     ✓ numbers runs within the workflow's active run and per step 1815ms
     ✓ tests run --file records the tested snapshot on its test-run row 748ms
     ✓ a FAIL test-run row records each failing case as file and name 1089ms
     ✓ a PASS test-run row records no failed tests 1932ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 1225ms
     ✓ without --file no row is written and the output carries row null 1255ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2454ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2245ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2009ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 2260ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1214ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1055ms
     ✓ changed-since refuses a sha that names no commit 307ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1730ms
     ✓ a deleted file that no file mentions passes and the log says so 732ms
     ✓ a failed importer search runs the whole check 2018ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1648ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1735ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1304ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1684ms
     ✓ a failing required push gate leaves the failed marker 927ms
     ✓ uncommitted code blocks the receipt until it is committed 1357ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1509ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 842ms
     ✓ a planned test absent from a loaded report is a missing gap 1009ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1057ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 1135ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 633ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1405ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 782ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 747ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 1081ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1456ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1268ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1115ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 1148ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1638ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1587ms
     ✓ green: lists each gap kind, with the runner output 1146ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1480ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 580ms
       ✓ green clears an exception-only task from a human commit 492ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 841ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1201ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 741ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 826ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 311ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 321ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 1977ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1294ms
     ✓ a failing file absent at the base commit is the branch's 670ms
     ✓ no JUnit report reads unknown 510ms
     ✓ an undeclared bkit:test:file reads unknown 688ms
     ✓ a failed base install reads unknown and removes the worktree 740ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1062ms
     ✓ copies the worktreeCopy entries into the base checkout 1036ms
     ✓ no origin/dev ref reads unknown 352ms
     ✓ a base file run that writes no report reads unknown 898ms
     ✓ a missing required flag is a usage error 374ms
     ✓ a passing CI run at the exact base sha settles none without a local run 502ms
     ✓ a CI run that cannot settle the base falls back to the local run 6074ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1416ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1244ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 897ms
     ✓ the base test run does not inherit the hooks-off git config 968ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1207ms
     ✓ counts files committed since --base 748ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1222ms
     ✓ runs nothing and exits 0 when no file changed 827ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 724ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 14521ms
   ✓ bkit issues labels (25)
> [bkit] TRUNCATED HERE — 111 lines omitted. Dropped content was NOT read.
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 716ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1381ms
     ✓ runGit names ENOBUFS when output passes the limit 1314ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1735ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 677ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1986ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 664ms
     ✓ challenge gate without --base sizes only the branch's own lines 601ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 3868ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1529ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 1030ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 660ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 561ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 645ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 586ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 554ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 536ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 530ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 905ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 853ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 528ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 757ms
     ✓ PASS is 0 failures with or without reports 923ms
     ✓ clears a previous attempt's reports before the gate runs 1032ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 699ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 940ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1555ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 872ms
     ✓ numbers runs within the workflow's active run and per step 1517ms
     ✓ tests run --file records the tested snapshot on its test-run row 669ms
     ✓ a FAIL test-run row records each failing case as file and name 673ms
     ✓ a PASS test-run row records no failed tests 2317ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 788ms
     ✓ without --file no row is written and the output carries row null 479ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2011ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2407ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1562ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1309ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1104ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1317ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 842ms
     ✓ a deleted file that no file mentions passes and the log says so 654ms
     ✓ a failed importer search runs the whole check 1200ms
     ✓ --changed-since=feature-base starts at the feature's start commit 879ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1328ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 889ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 951ms
     ✓ a failing required push gate leaves the failed marker 657ms
     ✓ uncommitted code blocks the receipt until it is committed 1447ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1112ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 712ms
     ✓ a planned test absent from a loaded report is a missing gap 842ms
     ✓ a file that fails to load is a red of kind red-not-loaded 1012ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 760ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 372ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1508ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 494ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 666ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 824ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1000ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 940ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 896ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 871ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 961ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 684ms
     ✓ green: lists each gap kind, with the runner output 683ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1469ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 399ms
       ✓ green clears an exception-only task from a human commit 318ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1095ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 883ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 592ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 560ms
   ✓ lockBaselines across build restarts (1)
> [bkit] TRUNCATED HERE — 767 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 2339ms
   ✓ runUninstall — bkit's own repository (3)
     ✓ still deletes .bkit/templates/ and the payload links in an ordinary consumer folder 315ms
     ✓ install and uninstall agree on a linked worktree: neither changes .bkit/templates/ 311ms
(node:86735) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (113 tests) 905ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 727ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 107ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (87 tests) 286162ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1157ms
     ✓ install --claude does not write Serena or graphify examples 1975ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1631ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1281ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1026ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 982ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 3064ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2698ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2766ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4893ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 6246ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 9062ms
     ✓ malformed .mcp.json fails install instead of being overwritten 955ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5013ms
     ✓ an adopted copy of every template survives upgrade and check 5730ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4458ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 5053ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1889ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 8154ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4406ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2602ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3459ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5841ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 5880ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 5752ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6827ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5706ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4210ms
     ✓ a dry-run hook and CI token migration writes nothing 2114ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5112ms
     ✓ a second check-name migration writes nothing 5226ms
     ✓ a dry-run check-name migration writes and moves nothing 2289ms
     ✓ a second Vale migration and a dry run write nothing 6448ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 4337ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3859ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 5352ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2962ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2993ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2980ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2999ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 3128ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 3237ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2850ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3609ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4390ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 6309ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2653ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 719ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 767ms
     ✓ passes -w when the consumer is a pnpm workspace root 819ms
     ✓ starts the package runner for the install and the re-exec 1323ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 721ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 5006ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 5241ms
     ✓ migrates legacy ownership without changing project text or core ownership 6648ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4856ms
     ✓ previews project document migration without mutating the checkout 3941ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 5368ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 3520ms
     ✓ upgrade names the missing root lint-staged config with the copy command 3685ms
     ✓ install names the missing root lint-staged config under its own log prefix 3222ms
     ✓ check names the missing root lint-staged config under its own log prefix 3115ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 3260ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 5501ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 5515ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 4586ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 5271ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 6819ms
     ✓ upgrade names each retired entry it removed 3351ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 3252ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 5470ms
     ✓ upgrade over a contained settings file changes only the retired line 2290ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 2159ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (1)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 4080ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 360ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 150ms
(node:2460) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:2460) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 160ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 121ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 1645ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 41ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (150 tests) 292169ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 782ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 590ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 954ms
     ✓ .husky/pre-push: empty stdin → gates still run 738ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 668ms
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 568ms
     ✓ .bkit/templates/.husky/pre-push: the hook body runs once 673ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 599ms
     ✓ .husky/pre-push: first and last lines name the log 466ms
     ✓ .husky/pre-push: the hook body runs once 567ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 615ms
     ✓ tag delete alongside that tag → still skipped 476ms
     ✓ tag on a commit no origin branch holds → gates run 1119ms
     ✓ tag pushed with a branch → gates run 1078ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 550ms
     ✓ release branch and a tag, both already tested → still skipped 525ms
     ✓ branch with files no origin dev / main tip has → gates run 976ms
     ✓ dev push with the files origin/dev already has → gates run 906ms
     ✓ main push with the files origin/main already has → gates run 1003ms
     ✓ no origin dev / main ref fetched → a branch push gates 1385ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 1264ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 977ms
   ✓ .husky/pre-push CI-suppressor guard (12)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 2147ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 2364ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2547ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 2226ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 2007ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 2267ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1605ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 2033ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2534ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1983ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 1577ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 1474ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 722ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 887ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 757ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 1087ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 886ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 814ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 692ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 988ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 700ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 766ms
     ✓ .husky/pre-push: a gate fails → no disk prune 1107ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 716ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 710ms
     ✓ a stale register stops the push before any gate runs 705ms
     ✓ bkit check fails → the push stops before any gate runs 806ms
     ✓ the dependency audit runs before any gate, when its script is present 732ms
     ✓ no dependency-audit script → skipped, the gates still run 1084ms
     ✓ no register script → skipped, the gates still run 799ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1123ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 843ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 879ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 1023ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1127ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 1247ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1056ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 2029ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 692ms
     ✓ revert push to dev → no check, push goes on 336ms
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 564ms
     ✓ branch with an open PR into dev, register current → push goes on 869ms
     ✓ branch with no open PR → no check, push goes on 986ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 321ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 814ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 955ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 1258ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 1029ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 1095ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 1591ms
   ✓ .husky/pre-push min push (40)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 4437ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 4808ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 3485ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 6120ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 3131ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 2837ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 2719ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 3055ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 3186ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 3086ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2659ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 2833ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 3130ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2832ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 2711ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 3815ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 2820ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 2878ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 4343ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 5105ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 2731ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 4896ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 2700ms
     ✓ .husky/pre-push: a code file in the push → the full gate 2712ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 3014ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 3688ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 3155ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 3403ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 3039ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 5154ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 4507ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 4168ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 3326ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 3356ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 3568ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 2982ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 2801ms
     ✓ .husky/pre-push: a code push still runs them 2547ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 4324ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 3295ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 1878ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 702ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 637ms
     ✓ untrusted .envrc still prints the direnv allow line 604ms
     ✓ no .envrc → no direnv call 958ms
     ✓ direnv not on PATH → gates run, no warning 2502ms
     ✓ CI set → no direnv call 1072ms
     ✓ delete-only push through direnv exec → exit 0, no gate 801ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 2554ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 2539ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 3229ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 3532ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 4415ms
     ✓ open PR that merges cleanly → gates run, no message 3491ms
     ✓ no open PR → no fetch, gates run 3537ms
     ✓ gh not on PATH → warns, gates run 2785ms
     ✓ gh not on PATH → warns, gates run for both hook copies 3207ms
     ✓ base fetch fails → warns, gates run 4128ms
     ✓ dev push → no PR lookup 2484ms
     ✓ min push of a conflicting PR → blocked 3737ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 3240ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 4641ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 3267ms
     ✓ fork PR with the same head branch name → ignored, gates run 2408ms
     ✓ shallow clone → no base fetch, warns, gates run 2914ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 2699ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 2775ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 3854ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 103588ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 21974ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 4045ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 3265ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1800ms
     ✓ node — with no report path the test file is left as it was 23034ms
     ✓ bats — with no report path the test file is left as it was 5520ms
     ✓ node — with no report path the test file is left as it was 3123ms
     ✓ vitest — with no report path the test file is left as it was 2072ms
     ✓ a run naming files of two kinds is refused as a usage error 1052ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1353ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1401ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 862ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 968ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1309ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 882ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30918ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 330315ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 680ms
     ✓ rejects missing explicit and ambiguous existing branch selections 585ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1222ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1204ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 1182ms
     ✓ a refused --continue carries git's own reason 961ms
     ✓ --file records nothing for a refused rebase 537ms
     ✓ refuses a code conflict and aborts the rebase on the spot 674ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1021ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 502ms
     ✓ produces byte-identical output to merge=union 1293ms
     ✓ restores a trailing newline so the next append starts on its own line 890ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 697ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 959ms
     ✓ refuses a union that leaves a line which is not JSON 527ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 789ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 2034ms
     ✓ refuses a lockfile whose regenerate command fails 1178ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 878ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 856ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1153ms
     ✓ refuses and aborts when both sides changed the hand-written region 630ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 735ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 891ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1246ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 846ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1306ms
     ✓ refuses and aborts when a side deleted the install record 730ms
     ✓ refuses a conflicted doc the repo's script does not list 705ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 694ms
     ✓ removes a stale sentinel when the rebase succeeds 1295ms
     ✓ exits 4 when no rebase is in progress 522ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 2153ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1344ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 966ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 2066ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1126ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 898ms
     ✓ refuses another feature's plan log and names the rule in the reason 650ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 733ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 970ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1039ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 601ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 857ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 737ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 884ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 652ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 640ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 856ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1028ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1098ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 421ms
       ✓ skips (12) with no anchor 442ms
       ✓ skips (12) when the base is unreachable in this clone 455ms
       ✓ skips (12) when nothing landed since the base 436ms
       ✓ runs (0) with the landed path count once dev moved 921ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 428ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 864ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 566ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 791ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1470ms
     ✓ runs exactly one git push 1621ms
     ✓ --set-upstream records the upstream 982ms
     ✓ refuses with no branch checked out 551ms
     ✓ --mode=dev refuses a feature checkout 571ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1674ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2783ms
     ✓ --require-ci pushes as-is when dev has not moved 1230ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1515ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2477ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 577ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1228ms
     ✓ --mode=abort pushes when the branch has no open PR 1140ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 979ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 410ms
     ✓ --open-pr carries the MCP answer and skips gh 709ms
     ✓ --mode=abort on dev pushes plainly without probing 742ms
     ✓ rejects an unknown mode 508ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1722ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1147ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1351ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3600ms
     ✓ skip-ci HEAD on the replay is refused 1121ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3174ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 4472ms
     ✓ a level local dev is a plain push, recording nothing extra 1576ms
     ✓ a record with no commits pushes nothing 1080ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 889ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1610ms
     ✓ a rewritten branch is refused, never forced 736ms
     ✓ refuses dev and main with exit 21 and pushes nothing 631ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1387ms
     ✓ refuses a detached HEAD (exit 5) 539ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1099ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1092ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 960ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1292ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 475ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1124ms
     ✓ an up-to-date branch is a no-op 863ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1439ms
     ✓ a fetch that fails exits 10 550ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 745ms
     ✓ scan-diff still reports a new skip when its test … 675ms
     ✓ scan-diff reports a skip moved onto a different t… 704ms
     ✓ scan-diff does not cancel a skip moved between am… 627ms
     ✓ scan-diff does not spend an unchanged duplicate t… 632ms
     ✓ scan-diff recognizes a renamed test file 648ms
     ✓ scan-diff recognizes a suite moved into a differe… 815ms
     ✓ scan-diff does not let unrelated additions hide a… 778ms
     ✓ scan-diff attributes deletion to its old test ins… 651ms
     ✓ scan-diff consumes each moved assertion once and … 702ms
     ✓ scan-diff does not match identical assertions fro… 760ms
     ✓ scan-diff does not match the same leaf test name … 697ms
     ✓ scan-diff does not match a same-named test with d… 726ms
     ✓ scan-diff does not match a same-named test with c… 719ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 798ms
     ✓ --paths with no match exits 1 760ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 599ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 914ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 969ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 664ms
     ✓ --marker reads a diff over 1 MiB 819ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 900ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 776ms
     ✓ scan-diff finds an added skip 1019ms
     ✓ scan-diff ignores a skip predating the base 755ms
     ✓ scan-diff reports a disabled test with its line 986ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 861ms
     ✓ scan-diff ignores a removed comment in a test file 1074ms
     ✓ scan-diff ignores an assertion moved within the file 904ms
     ✓ scan-diff still reports a removed assertion 849ms
     ✓ scan-diff reports an assertion re-added only outside the test file 841ms
     ✓ scan-diff finds an added pytest mark skip 1056ms
     ✓ scan-diff finds an added unittest skip 789ms
     ✓ scan-diff finds an added bare skip call 756ms
     ✓ scan-diff ignores a quoted skip in a documentation file 827ms
     ✓ scan-diff ignores a marker literal in a non-test source file 904ms
     ✓ scan-diff ignores an assertion whose expectation changed 789ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 830ms
     ✓ scan-diff reports a deleted test file 902ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 635ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1781ms
     ✓ a title that already carries the marker is left alone 1441ms
     ✓ with no open PR: pushes the marker commit and edits no title 1673ms
     ✓ a re-run is deduped: no second marker commit 1639ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1933ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 588ms
     ✓ --title-set skips gh entirely 1032ms
     ✓ refuses dev and main (exit 21) 588ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1970ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3741ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2082ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4590ms
     ✓ continues only the explicitly recorded target through the public merge command 3036ms
     ✓ fetches the unseen feature head before classifying the base 1980ms
     ✓ fast forwards the feature before either base path is chosen 4278ms
     ✓ merges divergent feature tips without rebasing either side 2865ms
     ✓ continues the feature merge before starting a dev merge 5820ms
     ✓ publishes local code with a CI running head before bookkeeping 5335ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 7206ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4331ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2903ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 729ms
     ✓ Path B once dev moved; --head checks a given commit 1268ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1381ms
     ✓ --merge-docs merges dev when docs/ is behind 1420ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1318ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1993ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2764ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 2303ms
     ✓ --merge-docs skips an empty bkit:generate script 1810ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1770ms
     ✓ --merge-docs never merges on dev itself 1230ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1724ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1803ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1824ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1729ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1009ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2192ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2729ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2669ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2411ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3069ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3442ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2392ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2472ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1975ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1740ms
     ✓ exits 10 when the fetch fails 1073ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1116ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 2590ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2040ms
     ✓ a failed install stops ship (16) 1745ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1640ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1728ms
     ✓ exits 10 when the fetch fails 1156ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 790ms
     ✓ preserves unlanded file type changes in the shared landed comparison 798ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1864ms
     ✓ names only the file whose branch version never reached dev 1722ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1447ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 2051ms
     ✓ a path under a directory named : that dev never touched is not reported landed 711ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 504ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 602ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2392ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2766ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2995ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2509ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 6884ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5147ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 952ms
     ✓ local: names unpushed dev as the cause when the branch carries it 840ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 826ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1438ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2088ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 905ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4265ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1206ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 966ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 882ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 629ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1108ms
     ✓ land removes the worktree when only the copied .env is untracked 1882ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1280ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 963ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1464ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 873ms
     ✓ landPr refuses a main-based PR without retrying 523ms
     ✓ landPr refuses when the PR base is unknown 527ms
     ✓ PR not open (closed): stops (17) at once, no retry 613ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 333ms
     ✓ --attempt names the merge round in a fix commit 316ms
     ✓ commits a rewritten and a deleted tracked file 338ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 457ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 661ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 495ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 858ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 616ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 492ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 366ms

 Test Files  15 passed (15)
      Tests  1550 passed | 3 skipped (1553)
   Start at  11:21:42
   Duration  331.29s (tests 100%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1062-code-step-re/build-holistic-gate-2.log.reports/vitest-73071.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1062-code-step-re/build-holistic-gate-2.log.reports/bats-zo8FTu tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 577 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 376 ms
ok 3 refresh drops a file deleted in the index from the build # in 305 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 377 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 121 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 79 ms
ok 7 an absent doc is built from the starter # in 57 ms
ok 8 a doc with one marker stops the run and is not written # in 59 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 59 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 61 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 60 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts
Found 0 warnings and 0 errors.
Finished in 254ms on 3 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tests.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1062-code-step-re
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1983 of 3687 lines (159 KB of 296 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
