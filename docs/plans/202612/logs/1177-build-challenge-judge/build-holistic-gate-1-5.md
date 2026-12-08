
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/challenge.ts dist/commands/workflow/challenge.js

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1177-build-challenge-judge build-holistic-gate is waiting for tests (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1772-live-tests-send build-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1772-live-tests-send (pid 82865, since 12:26:10), no earlier run; bkit tests run bkit:gate:changed 1171-use-each-host build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host (pid 14154, since 12:31:21), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1177-build-challenge-judge build-holistic-gate is waiting for tests (still, 1 min so far) (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1772-live-tests-send build-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1772-live-tests-send (pid 82865, since 12:26:10), no earlier run; bkit tests run bkit:gate:changed 1171-use-each-host build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host (pid 14154, since 12:31:21), last run took 0m2s
[machine-lock] ⏳ bkit tests run bkit:gate:changed 1177-build-challenge-judge build-holistic-gate is waiting for tests (still, 2 min so far) (up to 1200s), 1st in line: in use by bkit tests run bkit:gate:changed 1772-live-tests-send build-holistic-gate — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1772-live-tests-send (pid 82865, since 12:26:10), no earlier run; bkit tests run bkit:gate:changed 1171-use-each-host build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1171-use-each-host (pid 14154, since 12:31:21), last run took 0m2s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/challenge.ts dist/commands/workflow/challenge.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 263392ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 2702ms
     ✓ isolates two overlapping executed gates sharing requested output paths 4862ms
     ✓ keeps a queue-only contender from changing another gate's evidence 4709ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 6229ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 10623ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 4551ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2261ms
     ✓ uses tested on a local formal row with no source discriminator 6594ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 11917ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 9130ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 11871ms
     ✓ diagnostic comparison runs each unchanged failed file once 3398ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2957ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1614ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2639ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2784ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4532ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2702ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 9806ms
     ✓ does not attribute a later report generation to the original suite 4163ms
     ✓ compares distinct classes in one file with one runner invocation 4886ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 11621ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2405ms
     ✓ keeps gate generations separate across resume and reused log retries 5985ms
     ✓ recognizes passing reports and custom logs by captured provenance 3979ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 12594ms
     ✓ rejects source edits and unsafe generated output claims 17155ms
     ✓ invalidates passing observations when source or capture changes during comparison 10760ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1900ms
     ✓ a failing file absent at the base commit is the branch's 1158ms
     ✓ no JUnit report reads unknown 425ms
     ✓ an undeclared bkit:test:file reads unknown 933ms
     ✓ a failed base install reads unknown and removes the worktree 1052ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1392ms
     ✓ copies the worktreeCopy entries into the base checkout 1399ms
     ✓ no origin/dev ref reads unknown 647ms
     ✓ a base file run that writes no report reads unknown 1445ms
     ✓ a missing required flag is a usage error 388ms
     ✓ a passing CI run at the exact base sha settles none without a local run 1481ms
     ✓ a CI run that cannot settle the base falls back to the local run 8383ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1481ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1330ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1311ms
     ✓ the base test run does not inherit the hooks-off git config 1384ms
     ✓ adopt follows the run's runtimeWorktrees 2323ms
     ✓ worktreeInstall off reads unknown 619ms
     ✓ preserves pinned plain base numbers and nested-report case order 5878ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 7952ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 14497ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 8593ms
     ✓ refuses to overwrite a symlink target at --out 5813ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 4992ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 7175ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 127988ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1912ms
   ✓ preserves the requested event for selected-workflow verification 1363ms
   ✓ requires selected other-workflow success at the exact pushed head 2692ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 2553ms
     ✓ saves the failed job count without the capstone job 1239ms
     ✓ a CI selection keeps the failed job names, capstone left out 1604ms
     ✓ counts the capstone job when it is the only failed job 994ms
     ✓ saves no failed job count when no job failed 949ms
     ✓ counts fallback evidence jobs without the capstone job 375ms
     ✓ rejects ambiguous cross-repository and malformed attempt references 541ms
     ✓ filters branch and PR discovery by configured workflow and exact head 1214ms
     ✓ freezes explicit workflow run attempt and all failed job pages 1197ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 2258ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 3460ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 691ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 704ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 1457ms
     ✓ rejects a workflow result count smaller than its returned records 660ms
     ✓ validates normalized fallback evidence against the requested identity 556ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 2652ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 3242ms
     ✓ checks the named repository base and fails closed on missing evidence 1713ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 2305ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 1731ms
     ✓ rejects MCP capstone jobs belonging to another run 1831ms
     ✓ --fetch refreshes origin/<branch> before gating 811ms
     ✓ tells an API error (20) from no run (10) 321ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 309ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 925ms
       ✓ a source change past the validated head refuses (17) and names the path 717ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 724ms
       ✓ --validated without --month / --fid is a usage error (2) 470ms
       ✓ a validated sha that is not an ancestor refuses (17) 575ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 721ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 573ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1143ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 795ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1395ms
     ✓ a failed re-trigger push names the cause in the log 1524ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1916ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2511ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1233ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 542ms
     ✓ gh-error: every poll errored 458ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1141ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1136ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 1050ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1308ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 1453ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 527ms
     ✓ CLI: verdict JSON, body scan, exit codes 1097ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 823ms
     ✓ CLI: dispatch without a run's invocation is refused, and nothing is polled or committed 393ms
     ✓ CLI: --poll-result=found is not a dispatch flag: a turn loop records what it saw with runs handoff 446ms
     ✓ CLI: --attempts=3 is not a dispatch flag: a turn loop records what it saw with runs handoff 441ms
     ✓ CLI: --all-errored is not a dispatch flag: a turn loop records what it saw with runs handoff 502ms
     ✓ CLI: --retriggered is not a dispatch flag: a turn loop records what it saw with runs handoff 488ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1518ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 2009ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 1994ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1675ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 735ms
     ✓ re-trigger on dev only uses the record of its own FID 834ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 901ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 920ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 460ms
     ✓ --snapshot scopes its run list and dev lookups to --repo 304ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1280ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 431ms
       ✓ without --repo no call gains a --repo flag 618ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2787ms
     ✓ an unmoved head needs no CI wait: validated at the code head, nothing dispatched 344ms
     ✓ exits 1 when the PR head cannot be read, 80 when gh needs auth 340ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 310ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 504ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 324ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 817ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 1040ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 470ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 744ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 796ms
     ✓ debug: a failure test run is a failed run 818ms
     ✓ debug: a timed_out test run is a failed run 1068ms
     ✓ debug: a startup_failure test run is a failed run 807ms
     ✓ debug: a test run still in progress or cancelled is not returned 768ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 832ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 809ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1384ms
     ✓ an unknown phase exits 3; gh needing auth exits 80 397ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 800ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1082ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 967ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 942ms
     ✓ --file and --step go together 704ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4132ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 864ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 844ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 908ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1051ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1205ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 958ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 895ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 863ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 943ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 449015ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 4508ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 30524ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 2190ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1619ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 2392ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 3020ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2767ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3782ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1778ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1280ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 801ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1617ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1525ms
     ✓ design installs dependencies like build and debug 1328ms
     ✓ plan installs dependencies like build and debug 1443ms
     ✓ design stops on a failed install (5) 1498ms
     ✓ plan stops on a failed install (5) 1410ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1636ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1663ms
     ✓ fails without minting when origin cannot be reached 418ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1283ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1702ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 4460ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 7052ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 7002ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 4062ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 4234ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 5180ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 6725ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 5745ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 4976ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3563ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 3193ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 3784ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 5178ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 5399ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 5130ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 5324ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 5241ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 4689ms
     ✓ build: a leftover in a path with a space is set aside 5120ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 4508ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 4194ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 5965ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 5459ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 6040ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 6234ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 5628ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 3671ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 4076ms
     ✓ build: restoring a file over a fully saved directory succeeds 4795ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 4494ms
     ✓ build: saves an ignored submodule commit alone 7196ms
     ✓ build: saves an ignored submodule commit beside a source edit 6414ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 8156ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 5723ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 7706ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 3395ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 3411ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 4502ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 3825ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 4532ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 4605ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 5716ms
     ✓ build: honors a stable excludes file with different case in the config 5017ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 3157ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 6945ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 4112ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 3738ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 3455ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 3434ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 4861ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 3193ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 3144ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2478ms
     ✓ build: a submodule with a changed commit survives resume 5033ms
     ✓ build: a submodule with an inner edit survives resume 4167ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 3347ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3984ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3224ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3328ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3710ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 700ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 3529ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 3021ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 3344ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3359ms
     ✓ commits leftovers when a copy entry points outside the checkout 3372ms
     ✓ never commits the entries setup copies in from the main checkout 3786ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 3251ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1955ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1852ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 2066ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1964ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1668ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1759ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2137ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2917ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3177ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1335ms
     ✓ leaves a clean worktree's history alone 2508ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3224ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 4394ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 4522ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 4053ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 7342ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 5168ms
     ✓ does not mark a resumed worktree it did not create 2009ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1390ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 1001ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 756ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 583ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 810ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 1233ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 2577ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2907ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1793ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests) 481464ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 475ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1778ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 400ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 404ms
     ✓ writes no limits for a workflow with no ask point 387ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 355ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 371ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 544ms
       ✓ a new run in the same chat gets its own session row 570ms
       ✓ writes none outside Claude Code 442ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 440ms
     ✓ opens the next run after a finished one, and after another workflow's run 468ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 504ms
     ✓ design / plan / build / debug book in the current worktree 485ms
     ✓ refuses when the lock is live, writing no row 350ms
     ✓ --lock-held checks the lock is ours 593ms
     ✓ rejects an unknown workflow 368ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 598ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 762ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 454ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 386ms
     ✓ an OPEN decision of an earlier run never resurfaces 598ms
     ✓ an OPEN decision mid-build prints its header fields 398ms
     ✓ openDecision carries the Gate header 434ms
     ✓ openDecision carries the Source changed header 434ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 459ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 815ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 461ms
     ✓ openDecision gate is null without the header 528ms
     ✓ openDecision gate ignores a Gate line below the header 394ms
     ✓ reads Test attempt from a tests pause 449ms
   ✓ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 721ms
     ✓ writes no row when status.jsonl does not exist 536ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 526ms
     ✓ aborts a rebase only when one is in progress 1144ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 862ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 892ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 567ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1982ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 588ms
     ✓ --max-exceeded says a handover is due without any sentinel 584ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 924ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 955ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 1051ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 505ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 557ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 537ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 663ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 373ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 576ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 569ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 589ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 520ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 464ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 414ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 623ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 499ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1620ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1499ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 757ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 692ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 723ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1352ms
     ✓ skips an error file in the log folder that is a directory 1399ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1357ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 857ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1031ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 577ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 662ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 526ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 538ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 422ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 453ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 359ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 343ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 653ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 339ms
     ✓ bkit workflows fail treats an empty --next-step as absent 413ms
     ✓ a debug run in SOAK mode always needs a handover 571ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 1071ms
       ✓ counts subagents of an earlier chat the run's session rows name 945ms
       ✓ records no context block, and still closes, outside a Claude Code session 1021ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 973ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1407ms
     ✓ records ending held and publish false on the workflow-done row 1550ms
     ✓ defaults the close row to ending done 943ms
     ✓ refuses an unknown ending 408ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 1070ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 1126ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 1000ms
     ✓ always writes the telemetry, whatever the runtime 1074ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 910ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 894ms
     ✓ an unwritable stats path is logged and never fails the close 907ms
     ✓ appends the completeness row before the workflow-done row 1056ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 910ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 1081ms
     ✓ writes one completeness row per close 1755ms
     ✓ leaves out the previous run's rows that share a second with this run's start 962ms
     ✓ still closes when the completeness check throws 1034ms
     ✓ still closes when the completeness row write throws 1128ms
     ✓ refuses without status.jsonl and writes nothing 508ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1386ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1567ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 984ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 941ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1518ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1399ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1671ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1113ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1365ms
     ✓ --record-step writes the close step's row before workflow-done 872ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 793ms
     ✓ --number without --outbox is a usage error 788ms
     ✓ --flush is ship only 317ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1203ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1080ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1214ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1486ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 919ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 448ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 441ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3033ms
     ✓ --flush with nothing to record commits and pushes nothing 1707ms
     ✓ --flush carries the named worktree's logs into the dev commit 3310ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3883ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4474ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 6403ms
     ✓ closePr titles the PR by the record it carries 4337ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 19191ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 7369ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 7648ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4632ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4460ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4920ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4642ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 6235ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 7450ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 19065ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4930ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 6259ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 7314ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 4986ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4760ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 5740ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 5323ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 6397ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 5210ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 6278ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 5397ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 8071ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 8590ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 8287ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 6509ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 4263ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 6387ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 4264ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3731ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1148ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 855ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1281ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1027ms
       ✓ --ref, no push → route stop, no message 675ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1236ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2680ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3057ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2674ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2933ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2544ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2515ms
     ✓ --push on dev never carries a row whose references name another feature 2835ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2224ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4325ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2869ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1131ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3508ms
     ✓ preserves unlanded file deletions and ledger additions on close 6464ms
     ✓ preserves dirty work and uncertain branch evidence during close 5373ms
     ✓ preserves a local feature ref changed after its cleanup proof 6697ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3561ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2654ms
     ✓ a close that landed releases the lock 3513ms
     ✓ removes the worktree before it releases the lock 2968ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4135ms
       ✓ a second refused close for one FID reuses the open ship-close PR 16447ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 6635ms
       ✓ closePr refuses when the PR base is unknown 4490ms
     ✓ leaves a worktree no workflow created, and its branch, in place 4810ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 444ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 394ms
     ✓ stamps the anchor from the runtime-resolved base commit 472ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 733ms
     ✓ promote copies the plan only 335ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 426ms
     ✓ names the branch, not the remote-tracking ref, in each URL 375ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 398ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 473ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1353ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 573ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1616ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 746ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 718ms
     ✓ a second run's record does not let this FID's close commit 936ms
     ✓ record is present after workflows close and before the push 2648ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4008ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2955ms
       ✓ a run closed by workflow-failed keeps no parked copy 3119ms
       ✓ a run closed by workflow-done keeps no parked copy 2860ms
       ✓ a FAILED run gets no row 3211ms
       ✓ a DONE run gets no row 2676ms
     ✓ failed handover from dev removes the record and keeps recorded paths 3102ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 642ms
     ✓ --plan is appended when the file exists and skipped when it does not 503ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 952ms
     ✓ a missing prompt file exits 13 410ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 524ms
     ✓ a grill file that was never appended is appended once, after a blank line 424ms
     ✓ a workflow with no grill file writes exactly the sections 463ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1562ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1343ms
     ✓ puts each --line after the summary, in flag order 1199ms
     ✓ refuses --final-return without --summary-file 365ms
     ✓ --summary prints the file and keeps a copy in --outbox 1315ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1358ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 332ms
     ✓ a missing summary file exits 13 before anything is written 547ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 462ms
     ✓ a folder outside the outbox sessions folder is kept 321ms
     ✓ without --session-dir prints no sessionRemoved 341ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 513ms
     ✓ a resumed start with another session keeps the run's first link 673ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 667ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (320 tests) 530291ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 878ms
     ✓ rejects missing explicit and ambiguous existing branch selections 744ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1243ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1252ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 1057ms
     ✓ a refused --continue carries git's own reason 1185ms
     ✓ --file records nothing for a refused rebase 840ms
     ✓ refuses a code conflict and aborts the rebase on the spot 849ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1401ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 1017ms
     ✓ produces byte-identical output to merge=union 2232ms
     ✓ restores a trailing newline so the next append starts on its own line 1510ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1531ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1657ms
     ✓ refuses a union that leaves a line which is not JSON 976ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1210ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1802ms
     ✓ refuses a lockfile whose regenerate command fails 1155ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1675ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 3019ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 2593ms
     ✓ refuses and aborts when both sides changed the hand-written region 1066ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1208ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1346ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1638ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1035ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1161ms
     ✓ refuses and aborts when a side deleted the install record 918ms
     ✓ refuses a conflicted doc the repo's script does not list 862ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 1278ms
     ✓ removes a stale sentinel when the rebase succeeds 2184ms
     ✓ exits 4 when no rebase is in progress 493ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 2015ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1711ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1211ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1590ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1421ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1535ms
     ✓ refuses another feature's plan log and names the rule in the reason 805ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 849ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1384ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1741ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 1160ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1277ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 979ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1446ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 832ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1419ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1265ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1477ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1782ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ skips (12) with no plan file 790ms
       ✓ skips (12) with no anchor 868ms
       ✓ skips (12) when the base is unreachable in this clone 844ms
       ✓ skips (12) when nothing landed since the base 803ms
       ✓ runs (0) with the landed path count once dev moved 1785ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 836ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1590ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 901ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1145ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1873ms
     ✓ runs exactly one git push 1799ms
     ✓ --set-upstream records the upstream 1356ms
     ✓ refuses with no branch checked out 802ms
     ✓ --mode=dev refuses a feature checkout 816ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 2158ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2858ms
     ✓ --require-ci pushes as-is when dev has not moved 1146ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2311ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3101ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 872ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1474ms
     ✓ --mode=abort pushes when the branch has no open PR 1432ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1224ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 799ms
     ✓ --open-pr carries the MCP answer and skips gh 1181ms
     ✓ --mode=abort on dev pushes plainly without probing 998ms
     ✓ rejects an unknown mode 724ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 3344ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1957ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2405ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 6434ms
     ✓ skip-ci HEAD on the replay is refused 1422ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3526ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 4384ms
     ✓ a level local dev is a plain push, recording nothing extra 1982ms
     ✓ a record with no commits pushes nothing 1338ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 845ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1993ms
     ✓ a rewritten branch is refused, never forced 1362ms
     ✓ refuses dev and main with exit 21 and pushes nothing 767ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1950ms
     ✓ refuses a detached HEAD (exit 5) 1026ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 2065ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1845ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 2217ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 2379ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 1008ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 2286ms
     ✓ an up-to-date branch is a no-op 1365ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2266ms
     ✓ a fetch that fails exits 10 911ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1203ms
     ✓ scan-diff still reports a new skip when its test … 1145ms
     ✓ scan-diff reports a skip moved onto a different t… 1193ms
     ✓ scan-diff does not cancel a skip moved between am… 1154ms
     ✓ scan-diff does not spend an unchanged duplicate t… 1126ms
     ✓ scan-diff recognizes a renamed test file 1283ms
     ✓ scan-diff recognizes a suite moved into a differe… 1175ms
     ✓ scan-diff does not let unrelated additions hide a… 1323ms
     ✓ scan-diff attributes deletion to its old test ins… 1455ms
     ✓ scan-diff consumes each moved assertion once and … 1160ms
     ✓ scan-diff does not match identical assertions fro… 1162ms
     ✓ scan-diff does not match the same leaf test name … 1050ms
     ✓ scan-diff does not match a same-named test with d… 1457ms
     ✓ scan-diff does not match a same-named test with c… 1066ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1254ms
     ✓ --paths with no match exits 1 1127ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 999ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1941ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 2012ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 1086ms
     ✓ --marker reads a diff over 1 MiB 1254ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1522ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1367ms
     ✓ scan-diff finds an added skip 1430ms
     ✓ scan-diff ignores a skip predating the base 1356ms
     ✓ scan-diff reports a disabled test with its line 2087ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1472ms
     ✓ scan-diff ignores a removed comment in a test file 1559ms
     ✓ scan-diff ignores an assertion moved within the file 1728ms
     ✓ scan-diff still reports a removed assertion 1234ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1251ms
     ✓ scan-diff finds an added pytest mark skip 1306ms
     ✓ scan-diff finds an added unittest skip 1479ms
     ✓ scan-diff finds an added bare skip call 1169ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1419ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1227ms
     ✓ scan-diff ignores an assertion whose expectation changed 1052ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1068ms
     ✓ scan-diff reports a deleted test file 1131ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 953ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 2536ms
     ✓ a title that already carries the marker is left alone 2391ms
     ✓ with no open PR: pushes the marker commit and edits no title 2360ms
     ✓ a re-run is deduped: no second marker commit 3570ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2999ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 1132ms
     ✓ --title-set skips gh entirely 1711ms
     ✓ refuses dev and main (exit 21) 795ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 3433ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 5576ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 3044ms
   ✓ branches sync feature reconciliation (16)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 7080ms
     ✓ continues only the explicitly recorded target through the public merge command 4549ms
     ✓ fetches the unseen feature head before classifying the base 4459ms
     ✓ fast forwards the feature before either base path is chosen 7275ms
     ✓ merges divergent feature tips without rebasing either side 4186ms
     ✓ continues the feature merge before starting a dev merge 7005ms
     ✓ publishes local code with a CI running head before bookkeeping 7363ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 10082ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 6833ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 5411ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2789ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4936ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2476ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 3075ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3786ms
     ✓ --reconcile-feature refuses to follow a symlink at --sentinel checked out from the remote feature branch on pending conflict 2807ms
   ✓ branches sync (34)
     ✓ Path A when origin/dev is an ancestor of HEAD 890ms
     ✓ Path B once dev moved; --head checks a given commit 1285ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1405ms
     ✓ --merge-docs merges dev when docs/ is behind 1508ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1406ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1952ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2209ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1676ms
     ✓ --merge-docs skips an empty bkit:generate script 1482ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1343ms
     ✓ --merge-docs never merges on dev itself 1154ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1586ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1694ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1571ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1920ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 861ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1963ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2161ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2524ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1780ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1944ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 3246ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1788ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 3281ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1463ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 675ms
     ✓ exits 10 when the fetch fails 635ms
     ✓ refuses --merge-docs with --head, and an unknown --head 716ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1687ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1685ms
     ✓ --merge refuses to follow a symlink at --sentinel checked out from the merge target on pending conflict 1911ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 935ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor or symlink loop with usage exit 2 1282ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 5284ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 1571ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1959ms
     ✓ a failed install stops ship (16) 1772ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1577ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1297ms
     ✓ exits 10 when the fetch fails 1057ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 705ms
     ✓ preserves unlanded file type changes in the shared landed comparison 750ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1736ms
     ✓ names only the file whose branch version never reached dev 1699ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1695ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 2010ms
     ✓ a path under a directory named : that dev never touched is not reported landed 816ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 514ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 586ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3055ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3080ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 4404ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3787ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 8197ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 11500ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1454ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1611ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 2817ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4527ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 4758ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2520ms
     ✓ uses tree entry equivalence for design and plan land cleanup 11563ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 4769ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3498ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3511ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1726ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 7012ms
     ✓ land removes the worktree when only the copied .env is untracked 5310ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 3308ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3795ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 5270ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 4770ms
     ✓ landPr refuses a main-based PR without retrying 1249ms
     ✓ landPr refuses when the PR base is unknown 1522ms
     ✓ PR not open (closed): stops (17) at once, no retry 1918ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1649ms
     ✓ --attempt names the merge round in a fix commit 2019ms
     ✓ commits a rewritten and a deleted tracked file 1749ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1196ms
     ✓ reports undeclared and runs nothing with no scripts 857ms
     ✓ reports undeclared and runs nothing with an empty script 883ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 996ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1193ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 976ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 1197ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 903ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 990ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 998ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 422ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 614ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (294 tests) 162861ms
   ✓ reviewer repair paths (11)
     ✓ keeps redirected reviewer files and parents ineligible for repair 307ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 491ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3073ms
     ✓ requires nonempty unfenced reviewer sections 651ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 518ms
     ✓ requires local evidence for the Build producer named by its clamp log 924ms
     ✓ finishes validated CI evidence rounds without local clamp records 557ms
     ✓ finishes a CI round only with its own failed job count 444ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 369ms
     ✓ done --group writes group on the row 330ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 590ms
     ✓ carries extra fields, parsed as JSON when they are JSON 326ms
     ✓ reports a failed commit with exit 8 without writing the row 525ms
     ✓ a failed commit leaves no row staged in the index 530ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 723ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 948ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 652ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 582ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 773ms
   ✓ bkit steps verdict (11)
     ✓ reads a header with a leftover Fingerprint line 336ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 535ms
     ✓ --ref reads the status file as committed on that ref, not from disk 438ms
     ✓ --ref exits 3 when the ref does not carry the status file 430ms
     ✓ fails on a placeholder left in the artifact 376ms
     ✓ fails when the row's verdict differs from the artifact's 405ms
     ✓ fails when the row does not list the artifact, or carries another attempt 346ms
     ✓ fails on a missing artifact 361ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 402ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 308ms
     ✓ fails a run-tests row missing its scope, and an empty scope 595ms
   ✓ bkit steps finish (31)
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 507ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 347ms
       ✓ keeps derived text out of comment bodies and commit descriptions 525ms
       ✓ rejects filesystem aliases across authored and derived roles 480ms
       ✓ requires copied evidence without reading it as authored content 440ms
       ✓ refuses missing and empty required copied evidence before a row is written 649ms
       ✓ requires a local file for required copied evidence 515ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 305ms
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 306ms
       ✓ a PENDING in --optional-artifact still refuses while a --derived-artifact is passed 317ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 319ms
     ✓ records the header's Strategy on the row 307ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 839ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 654ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 1009ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1442ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 644ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 719ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1137ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 935ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 340ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 652ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 522ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 363ms
     ✓ --attempt-of checks the row carries the derived counter 398ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 1660ms
     ✓ writeStepRow refuses when a recorded path changed 2024ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 859ms
     ✓ writeStepRow appends its commit sha to the record 1395ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 1462ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 522ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 734ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 730ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 1035ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 563ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1411ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 918ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 868ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 469ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1074ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 544ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 599ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 949ms
     ✓ the tests step's finish passes its own group's and taken-over tests 854ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 529ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 565ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 471ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 518ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 502ms
     ✓ the refusal names the recorded baseline to restore 388ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 848ms
     ✓ refuses a later code step that changes a BLOCKED change again 783ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 1269ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1343ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 587ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 1130ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 1158ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 752ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 940ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 863ms
     ✓ the same contradicted finish run again adds no second task or row 971ms
     ✓ exit 11 adds a takeover while the owning task is open 817ms
     ✓ a mixed refusal names both tests and words the problem for each kind 833ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 1083ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 795ms
     ✓ preserves the baseline blob in a legacy additive change record 755ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 1496ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 946ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 1177ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 1157ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 796ms
     ✓ refuses a --field changedTests on a step finish 359ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 892ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 1027ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 1159ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1727ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 963ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 1682ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 783ms
     ✓ does not count an artifact the run found committed when it started 625ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 464ms
     ✓ commits a package.json change outside bkit.workflows 578ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 996ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1323ms
     ✓ the gaps-remediate and holistic steps build the output too 4250ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 1055ms
     ✓ an empty bkit:generate script counts as undeclared 922ms
     ✓ a step that is not a code step never runs bkit:generate 974ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2498ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 2400ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 3078ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1403ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1614ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1338ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 893ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 2005ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1357ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1355ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1642ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4354ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 2257ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1804ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1678ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 2382ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1557ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 2130ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1741ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1461ms
     ✓ refuses steps done for build-plan-tests in the build workflow 372ms
     ✓ refuses steps finish build-plan-tests when the group already has proven reds and no verify loosened restore 3446ms
     ✓ refuses steps finish build-plan-tests when --plan points inside the status log directory or mismatches the run plan 777ms
     ✓ allows steps finish build-plan-tests in an unenforced repo when an open test is missing or newly added, and refuses once all open tests have non-missing baselines 2159ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 107477ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 22981ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 5851ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 5493ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 2085ms
     ✓ node — with no report path the test file is left as it was 21745ms
     ✓ bats — with no report path the test file is left as it was 4888ms
     ✓ node — with no report path the test file is left as it was 3468ms
     ✓ vitest — with no report path the test file is left as it was 1486ms
     ✓ a run naming files of two kinds is refused as a usage error 727ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 863ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1091ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 617ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 558ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1094ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 2221ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 32297ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 141229ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2312ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 345ms
     ✓ expires conservatively for unreadable Darwin identity null 348ms
     ✓ expires conservatively for unreadable Darwin identity "" 442ms
     ✓ expires conservatively for unreadable Darwin identity "malformed boot identity" 358ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1619ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 724ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 494ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 641ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 949ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 522ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 591ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 962ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 421ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 729ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 752ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 718ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 429ms
     ✓ PASS is 0 failures with or without reports 990ms
     ✓ clears a previous attempt's reports before the gate runs 629ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 615ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 932ms
     ✓ a log under the outbox is named main-checkout relative in the record 930ms
     ✓ a log small enough is copied whole: not clamped, raw null 740ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 656ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2006ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 946ms
     ✓ numbers runs within the workflow's active run and per step 2217ms
     ✓ tests run --file records the tested snapshot on its test-run row 937ms
     ✓ a FAIL test-run row records each failing case as file and name 1163ms
     ✓ a PASS test-run row records no failed tests 2292ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 883ms
     ✓ without --file no row is written and the output carries row null 621ms
     ✓ preserves the formal result when local evidence capture is unavailable 2707ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 1392ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 1126ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 776ms
     ✓ the nothing-to-run row records the tested snapshot 682ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 900ms
     ✓ an empty selection whose raw log cannot be written records no PASS 776ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1985ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1405ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2219ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1467ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 937ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1063ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 996ms
     ✓ a deleted file that no file mentions passes and the log says so 482ms
     ✓ a failed importer search runs the whole check 1296ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1655ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 351ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 1038ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 1022ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 875ms
     ✓ a failing required push gate leaves the failed marker 814ms
     ✓ uncommitted code blocks the receipt until it is committed 1588ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 1002ms
     ✓ only the required push gate records a receipt 1336ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 1130ms
   ✓ bkit tests plan-check (41)
     ✓ reports a planned test of an open task whose name its file already carries, and never refuses for it 321ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 531ms
   ✓ bkit tests red / green (57)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 605ms
     ✓ a planned test that passes is a vacuous gap, exit 1 599ms
     ✓ a planned test absent from a loaded report is a missing gap 500ms
     ✓ a file that fails to load is a red of kind red-not-loaded 782ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 624ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 954ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 689ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 1082ms
     ✓ a ticked task is skipped, and a plan with no task markers is refused 308ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1492ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 946ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 1201ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1218ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 893ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 875ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1112ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1143ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 825ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 1163ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 783ms
       ✓ a resumed tests red skips a taken-over entry 1285ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 1042ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 1105ms
     ✓ green: a passed-accepted test is already landed, not a gap 717ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 660ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 994ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1008ms
       ✓ green leaves a changed test the plan no longer names out of changed 1087ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 1172ms
       ✓ green lists a changed test when test-first is not enforced 458ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 932ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 695ms
     ✓ green: not enforced (exit 0, report says why) when the test-file script is undeclared 309ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 897ms
     ✓ green: --group audits only that group's tasks 757ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 982ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 1421ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 941ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1230ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 833ms
     ✓ green: lists each gap kind, with the runner output 995ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1517ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 752ms
       ✓ green clears an exception-only task from a human commit 528ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 982ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1269ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 714ms
     ✓ refuses tests red when the only open build-plan-tests row is uncommitted 868ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 323ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 431ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 755ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 1114ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 1040ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 967ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 818ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 2311ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 2398ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 4390ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 3067ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 1630ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (158 tests) 65071ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 618ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 486ms
     ✓ brand-new untracked ledger is staged and committed 514ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 535ms
     ✓ path containing a space is staged and committed 447ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 381ms
     ✓ staging failure: exit 4 and no commit is created, no false success 398ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 509ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 569ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 411ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 403ms
     ✓ --mode=stage stages the sweep but creates no commit 482ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1322ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 671ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 620ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 366ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 396ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 307ms
     ✓ --root defaults to the working directory 373ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 676ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 668ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 517ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 784ms
     ✓ commits a deleted literal file and a filename beginning with two dots 901ms
     ✓ commits a new dangling symlink as one file 547ms
     ✓ refuses removed directories and staged directory replacements without changing the index 787ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 637ms
     ✓ a path outside the checkout exits 6 with nothing committed 311ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 583ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 966ms
     ✓ --path records its commit on the run's record, like every other commit mode 1428ms
     ✓ a recorded ledger commits only the rows the run appended 1458ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 1896ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 1761ms
     ✓ commitBookkeeping refuses when a recorded path changed 836ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 947ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 1032ms
     ✓ under --mode=commit counts the squashed paths as something to commit 1044ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 682ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 409ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 526ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 535ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 309ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 865ms
     ✓ carries untracked ledgers too 1022ms
     ✓ keeps rows on separate lines when the destination has no final newline 892ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 1099ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 1846ms
     ✓ a source file in the range: exit 7, path listed 1364ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 936ms
     ✓ only-bookkeeping refuses --month=* from the command line 689ms
     ✓ another FID's plan file in the range: exit 7 986ms
     ✓ from not an ancestor of to: exit 7 847ms
     ✓ unknown commit exits 3; a missing flag exits 2 501ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 431ms
     ✓ append refuses a flat top-level field the top section moved into by 422ms
     ✓ append writes nothing when one row is invalid 403ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 319ms
     ✓ append refuses a writer not listed for the kind 448ms
     ✓ append writes status OPEN on a failure row given none 466ms
     ✓ append keeps a given status next to a defaulted one 357ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 4817ms
   ✓ bkit ledgers triage (13)
     ✓ triage refuses a plan whose task blocks do not parse 318ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 309ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 773ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 462ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 629ms
     ✓ lands a standalone corrected candidate and reports the spend 355ms
     ✓ the correction-events file has mode 0600 382ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 388ms
     ✓ issues the same operation for rows whose keys are reordered 346ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 621ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 324ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 353ms
     ✓ is invisible to the record listing and removes by fid 352ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 360ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 132184ms
   ✓ bkit worktrees setup — usage (9)
     ✓ refuses ["--workflow=deploy","--fid=42-thing","--month=202610"] 353ms
   ✓ bkit worktrees setup — adopt in place (10)
     ✓ works in the main checkout on its own branch: no worktree, no copy, no install 526ms
     ✓ adopts the main checkout even when called from a linked worktree 571ms
     ✓ plan refuses to work in place on dev 349ms
     ✓ ship refuses to work in place on dev 497ms
     ✓ design and plan in place on main are refused 498ms
     ✓ still adopts a cloud session branch whose upstream is main 562ms
     ✓ refuses a detached HEAD 347ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 2644ms
     ✓ ship run from a linked worktree on its target branch adopts that worktree 804ms
     ✓ the adopted linked worktree holds the log directory 662ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 750ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 2880ms
     ✓ says so when the adopted worktree has no hooks directory 1708ms
     ✓ does not report a ~ hooks directory that exists 915ms
     ✓ names no package install for a missing hooks directory outside the checkout 901ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 839ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 1208ms
     ✓ may debug in place on dev 566ms
     ✓ adopts in place when the session is already on feat/{fid} 321ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 1276ms
     ✓ debug in place on dev from a linked worktree records its own checkout 1248ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 1307ms
     ✓ a new run of the same FID rewrites startSha 2644ms
     ✓ a resume of the same FID reuses the record 2356ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 3084ms
       ✓ drops a commit id that is not on the branch 3226ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 2950ms
       ✓ writes an empty commit list when the run has no run-commits row 3159ms
       ✓ ignores a row from before the open run started 3074ms
       ✓ restores the commits from the row on origin/dev when the handover landed 3622ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 4128ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 3188ms
       ✓ ignores the row on origin/dev when the run there is closed 2857ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 2769ms
         ✓ wins over the row on origin/dev, which is then not needed 3169ms
         ✓ wins over the row in the checkout's own log while the run is open 2921ms
         ✓ still drops a commit id that is not on the branch 2903ms
         ✓ is ignored and removed when the checkout's log shows the run closed 2718ms
         ✓ is ignored when it was parked for another workflow 3018ms
         ✓ is removed once the record is rebuilt 3194ms
         ✓ is removed when the live record already stands for the open run 2872ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 1415ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 1618ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 1881ms
     ✓ a stale record without a lock is replaced 2209ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 1364ms
     ✓ refuses inherited unpublished dev commits in every ship mode 10588ms
     ✓ names inherited commits and ship recovery in the refusal 1861ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 2444ms
     ✓ ship names a missing feat branch 411ms
     ✓ refuses dev / main as the ship branch 315ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 1514ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 863ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 541ms
     ✓ fails with a fetch error when there is no origin to rebase onto 525ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 302ms
       ✓ checks no disk when there are no cleanup step files 461ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 576ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 597ms
   ✓ addAllButCopied (3)
     ✓ omits a copied entry git ignores instead of naming it in the exclude pathspec (#700) 368ms
     ✓ never commits an entry only the main checkout's copy list names 410ms
   ✓ bkit worktrees remove (20)
     ✓ preserves a marked worktree with uncommitted changes and its marker 607ms
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 305ms
     ✓ tells a caller inside the removed worktree where to cd 422ms
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 1180ms
       ✓ preserves staged-only mode during landed cleanup 1211ms
       ✓ preserves staged-only type during landed cleanup 1147ms
       ✓ preserves staged-only deletion during landed cleanup 1260ms
       ✓ removes landed staged content when both index and working contents are on dev 1257ms
       ✓ deletes the proved local and remote branch at their landed tips 1611ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1997ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 2251ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 2088ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 523ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 508ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that cannot mint worktrees adopts the checkout in place 476ms
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 940ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 77870ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1960ms
     ✓ runs code.ts through its declared gate in the built checkout 1982ms
     ✓ runs code.ts through its declared gate in the built checkout 1921ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1963ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2333ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1681ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1894ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1695ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1387ms
     ✓ runs the full gate for replayed debug code 1909ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2644ms
     ✓ installs local dependencies against the built target tree 2903ms
     ✓ runs the configured frozen install even without root dependencies 2593ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 2523ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 2676ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 6210ms
     ✓ never pushes local dev commits missing from origin/dev 4812ms
     ✓ dev moved: rebuilds on the new dev and pushes again 5841ms
     ✓ dev moved before every push: exhausted, nothing landed 6152ms
     ✓ any other refusal is returned, not retried 2058ms
     ✓ pushToDev replays a commit range onto origin/dev 2158ms
     ✓ a replay retries on the new dev when dev moved 3564ms
     ✓ pushToDev log line names what it lands 1942ms
     ✓ runs no git hooks in the throwaway checkout, and says so 2028ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1932ms
     ✓ a push that fails without a server answer is returned once, never retried 1614ms
     ✓ a failed fetch is returned before anything is built 514ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2411ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1738ms
     ✓ lands from a clone whose fetch refspec omits dev 2077ms
     ✓ build throwing stops the landing and removes the throwaway checkout 713ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (23 tests) 119406ms
   ✓ the planned-test lock across groups (7)
     ✓ a persisted cross-group code change remains readable by later steps and green 8210ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 5175ms
     ✓ blocks a code step from reopening tests red with an uncommitted steps done build-plan-tests row 7581ms
     ✓ blocks a code step from reopening tests red with a committed steps done build-plan-tests row 6326ms
     ✓ blocks a code step from reopening tests red via steps finish build-plan-tests after group reds are proven 5548ms
     ✓ blocks a code step from reopening tests red by forging a build-plan-verify loosened row before a committed code step 4605ms
     ✓ blocks a code step from reopening tests red with a crafted --plan file under logs/ 3347ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 2304ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 2103ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 2325ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 2441ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 2134ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 1271ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 2718ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 2750ms
     ✓ the code step's refusal identifies the recorded red to restore 3676ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 6880ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 16753ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 8631ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 9251ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 7257ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 2169ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 5948ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 21252ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 12383ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5046ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3809ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 35108ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 433ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 665ms
     ✓ always writes the marker, even with no plan 542ms
     ✓ writes the linear marker shape, taking the tracker from package.json 455ms
     ✓ writes the jira marker shape, taking the tracker from package.json 400ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 486ms
     ✓ refuses a PR from dev, main, or the base itself 376ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 449ms
     ✓ retries a failed create once, and exits 5 when it fails twice 491ms
     ✓ exits 5 when the open-PR probe errors 455ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 482ms
     ✓ prs open still opens against any other base 432ms
     ✓ exits 6 when the created PR's base is not --base 473ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2056ms
     ✓ refuses merged entry when current feature evidence cannot be read 720ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 782ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 437ms
     ✓ exits 1 with found=false when there is none 346ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 730ms
     ✓ --number reads one PR, mergeable included 338ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 457ms
     ✓ exits 4 when gh errors and 80 when it needs auth 531ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 391ms
     ✓ classifies a refused merge with a new dev conflict as integration 407ms
     ✓ returns an explicit terminal reason for other merge refusals 910ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 468ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 575ms
     ✓ drops the force-build marker from the title subject 404ms
     ✓ takes an explicit --subject 420ms
     ✓ runs no merge when the PR is already MERGED 471ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 631ms
     ✓ prs merge refuses a PR whose base is main 399ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 417ms
     ✓ prs merge refuses when the PR base is unknown 401ms
     ✓ prs merge reads the base from the one pr view it already makes 512ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 499ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 344ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 343ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 713ms
     ✓ never reads dev's required checks without --only-if-required 349ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 442ms
     ✓ updates when a dev ruleset requires status checks 425ms
     ✓ updates when dev's branch protection requires status checks 437ms
     ✓ ignores dev rulesets that require no checks 567ms
     ✓ updates when the repo cannot be resolved 361ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 488ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 351ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 528ms
     ✓ is not green when a check failed, naming it (exit 1) 359ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 665ms
     ✓ is not green on an empty rollup (total 0) 354ms
     ✓ treats NEUTRAL and SKIPPED conclusions as passing 372ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 689ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 427ms
     ✓ is a no-op when the title already says so 465ms
     ✓ strips the marker, with or without its bkit prefix 504ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 588ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 38311ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 4729ms
     ✓ a foreign commit made mid-run never reaches the remote 4720ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 5604ms
     ✓ push from a level local dev is a plain push 2660ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4797ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 3097ms
     ✓ two records on dev: each push selects its own FID's commits 4757ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2005ms
     ✓ close commit tree excludes foreign files 2812ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 3129ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 26178ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 566ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 384ms
     ✓ snapshotting leaves the index and working tree as they were 655ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 698ms
     ✓ changedBetween is null when the snapshot is gone 330ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 821ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 514ms
   ✓ importersOf (5)
     ✓ importersOf returns null when the base tree cannot be searched 320ms
     ✓ importersOf returns null when a blob is unreadable even though another file matched 335ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 990ms
     ✓ counts files committed since --base 855ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 913ms
     ✓ runs nothing and exits 0 when no file changed 662ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 627ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 931ms
     ✓ runs the --fallback gate even when no file changed, as it did before 1129ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 649ms
     ✓ exits 4 when the gate could not run 941ms
     ✓ changed-since exits 81 with the holder read from the status file 976ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 997ms
     ✓ exits 1 when the gate exits 75 and writes no status file 965ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 991ms
     ✓ lists the same file when it is left uncommitted 937ms
     ✓ leaves out a file only the previous step's own commit touched 1060ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 892ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1219ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 1026ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1213ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1368ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (120 tests) 16398ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 566ms
     ✓ keeps each context's own section banner and drops every other context's 1345ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 317ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 540ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 440ms
     ✓ --base narrows the range to the commits after a group's start sha 437ms
     ✓ diff from a group start covers only the group's commits 476ms
     ✓ an empty range writes a one-line note and zero numbers 395ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 613ms
     ✓ --reset-log empties the step's clamp log before the record lands 948ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 410ms
     ✓ whole: nothing omitted and no copy kept 458ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 349ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 566ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 332ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 404ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 861ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 847ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 344ms
     ✓ context diff without --base leaves out an unpushed local dev commit 549ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (108 tests) 11794ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 401ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 494ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ checks the run proof before skipping an issue-less call 410ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 619ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (164 tests) 14919ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --confirm writes the owner's decision row and the real Accept; --reject marks it rejected 305ms
   ✓ bkit decisions counts (38)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 335ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 500ms
     ✓ Try again is offered for every base verdict 741ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 10385ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 387ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 402ms
     ✓ currency emits no hunk outside the matched set 372ms
     ✓ currency exits 0 with no hunks when no task matches 374ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 562ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 680ms
     ✓ a conflicting takeover allocation preserves the plan and status 333ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 326ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 301ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 453ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 773ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 590ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 473ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 29553ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ skips a call made outside the run's worktree 314ms
     ✓ writes nothing when no run is active in the cwd 308ms
     ✓ a call launched from a git hook writes no engine-call row 1079ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1026ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 594ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 492ms
     ✓ completes missing subagent attribution before a real append 555ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 310ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 637ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2611ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 663ms
     ✓ resolves a pending ledger intent after its invocation is stale 682ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 466ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 344ms
     ✓ prepares afresh when nothing landed and a foreign row followed 433ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 409ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 11497ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1644ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 2301ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 593ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1872ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 9899ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1225ms
     ✓ workflow progress command wiring progress specialized completion producers 4683ms
     ✓ workflow progress command wiring progress gate only completions 643ms
     ✓ progress excludes noncompletions 1874ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (69 tests) 7151ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 709ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1355ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 466ms
     ✓ challenge gate without --base sizes only the branch's own lines 522ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5959ms
   ✓ repo facts on a real repository (5)
     ✓ a host-made linked worktree holds the run 402ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1340ms
     ✓ runGit names ENOBUFS when output passes the limit 909ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1265ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 418ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (56 tests) 5678ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 313ms
     ✓ counts deleted lines into changed 487ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 636ms
     ✓ is null when first is not an ancestor of last, or either is missing 408ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 3097ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 3142ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 655ms
   ✓ bkit counters progress (19)
     ✓ judges codeChanged on source only, from the rounds' parent commits 364ms
     ✓ judges codeChanged between the compared same-scope rounds 377ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 2511ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3239ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1206ms
     ✓ validates adapted legacy and fallback context through the same receipt path 425ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (112 tests) 3942ms
   ✓ bkit status invocation (7)
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 301ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 399ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (96 tests) 1337ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1907ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2141ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 317ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 394ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 324ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 325ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1187ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 348ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 465ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (361 tests) 925ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 757ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 390ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 319ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 756ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ an out-of-goal row passes the ledger check and triage keeps it Exempt 396ms
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 357ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (113 tests) 129ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 84ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 87ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 80ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 44ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (13 tests) 65ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 34ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 54ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (6 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 13ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

 Test Files  48 passed (48)
   Affected  48 of 265 test files (related to 2 files)
      Tests  4000 passed (4000)
   Start at  12:35:42
   Duration  735.52s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1796610816148-10019-4694bc1fcdc0-KFXcEe/reports/vitest-40396.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/challenge.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/challenge.ts dist/commands/workflow/challenge.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1177-build-challenge-judge
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
