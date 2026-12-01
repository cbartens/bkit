
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tasks.js dist/commands/workflow/tests.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tasks.js dist/commands/workflow/tests.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 54218ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 9131ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 948ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 802ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 529ms
     ✓ node — with no report path the test file is left as it was 8006ms
     ✓ bats — with no report path the test file is left as it was 902ms
     ✓ node — with no report path the test file is left as it was 749ms
     ✓ vitest — with no report path the test file is left as it was 573ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 337ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 385ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 423ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 301ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30334ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 39414ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 640ms
   ✓ preserves the requested event for selected-workflow verification 508ms
   ✓ requires selected other-workflow success at the exact pushed head 1050ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1295ms
     ✓ a CI selection keeps the failed job names, capstone left out 632ms
     ✓ filters branch and PR discovery by configured workflow and exact head 429ms
     ✓ freezes explicit workflow run attempt and all failed job pages 332ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 540ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 706ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 413ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 467ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 410ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 560ms
     ✓ checks the named repository base and fails closed on missing evidence 327ms
     ✓ rejects MCP capstone jobs belonging to another run 372ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 355ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 646ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1035ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 305ms
     ✓ a failed re-trigger push names the cause in the log 546ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 540ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 541ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 308ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 302ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 339ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 392ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 452ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 470ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 446ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1107ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 616ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 756ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 784ms
     ✓ debug: a failure test run is a failed run 658ms
     ✓ debug: a timed_out test run is a failed run 605ms
     ✓ debug: a startup_failure test run is a failed run 614ms
     ✓ debug: a test run still in progress or cancelled is not returned 613ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 435ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 931ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1408ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1102ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 103410ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 518ms
     ✓ produces byte-identical output to merge=union 329ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 527ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 333ms
   ✓ branches push (21)
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 597ms
     ✓ runs exactly one git push 569ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 348ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 574ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 413ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 597ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 469ms
     ✓ --mode=abort pushes when the branch has no open PR 772ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 363ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 638ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 344ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 393ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1830ms
     ✓ skip-ci HEAD on the replay is refused 326ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 773ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1049ms
     ✓ a level local dev is a plain push, recording nothing extra 313ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 547ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 332ms
   ✓ branches push --commit (5)
     ✓ a re-run after the commit landed pushes again without a second marker commit 348ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 345ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 328ms
   ✓ branches scan-diff (41)
     ✓ scan-diff still reports a new skip when its test … 380ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 624ms
     ✓ a title that already carries the marker is left alone 521ms
     ✓ with no open PR: pushes the marker commit and edits no title 380ms
     ✓ a re-run is deduped: no second marker commit 593ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 805ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 477ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 843ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 494ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1059ms
     ✓ continues only the explicitly recorded target through the public merge command 669ms
     ✓ fetches the unseen feature head before classifying the base 497ms
     ✓ fast forwards the feature before either base path is chosen 1025ms
     ✓ merges divergent feature tips without rebasing either side 552ms
     ✓ continues the feature merge before starting a dev merge 891ms
     ✓ publishes local code with a CI running head before bookkeeping 1048ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1386ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 929ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 621ms
   ✓ branches sync (28)
     ✓ --merge-docs merges dev when docs/ is behind 310ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 312ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 459ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 532ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 388ms
     ✓ --merge-docs skips an empty bkit:generate script 325ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 317ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 394ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 380ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 365ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 414ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 518ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 910ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 636ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 538ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 543ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 715ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 504ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 593ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 378ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 382ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 714ms
     ✓ a failed install stops ship (16) 558ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 436ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 378ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 565ms
     ✓ names only the file whose branch version never reached dev 446ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 442ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 501ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 806ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 848ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 830ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 835ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2088ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2729ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 338ms
     ✓ local: names unpushed dev as the cause when the branch carries it 422ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 415ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1338ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1441ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 948ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4603ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 802ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1233ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1300ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 646ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1435ms
     ✓ land removes the worktree when only the copied .env is untracked 1097ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 923ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1032ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1767ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1086ms
     ✓ landPr refuses a main-based PR without retrying 535ms
     ✓ landPr refuses when the PR base is unknown 641ms
     ✓ PR not open (closed): stops (17) at once, no retry 1102ms
   ✓ branches regenerate (9)
     ✓ commits a rewritten and a deleted tracked file 307ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 333ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 304ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 314ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 110089ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 785ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 4918ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 587ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 522ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 495ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 616ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 903ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1246ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 579ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 491ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 485ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 463ms
     ✓ design installs dependencies like build and debug 486ms
     ✓ plan installs dependencies like build and debug 481ms
     ✓ design stops on a failed install (5) 768ms
     ✓ plan stops on a failed install (5) 627ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 467ms
     ✓ tracks origin/feat/{fid} when only the remote has it 528ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 468ms
     ✓ reports a package manager that could not run (127) apart from a failed install 519ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 818ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1639ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1495ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1170ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1076ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1198ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1486ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1363ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 704ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 830ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 759ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 848ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 992ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 997ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 964ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 988ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1032ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1259ms
     ✓ build: a leftover in a path with a space is set aside 1016ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1067ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 856ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1027ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1021ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1055ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1034ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1318ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 801ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 833ms
     ✓ build: restoring a file over a fully saved directory succeeds 781ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 729ms
     ✓ build: saves an ignored submodule commit alone 1178ms
     ✓ build: saves an ignored submodule commit beside a source edit 1153ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1346ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1062ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1193ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 719ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 797ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 832ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 900ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 982ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1001ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 966ms
     ✓ build: honors a stable excludes file with different case in the config 1077ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 809ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1004ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 980ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1043ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1073ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1000ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1373ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 900ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 971ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 794ms
     ✓ build: a submodule with a changed commit survives resume 1821ms
     ✓ build: a submodule with an inner edit survives resume 1581ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1320ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1234ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1144ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1349ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1459ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1011ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 924ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1031ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1333ms
     ✓ commits leftovers when a copy entry points outside the checkout 1282ms
     ✓ never commits the entries setup copies in from the main checkout 1028ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1011ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 375ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 424ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 492ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 500ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 503ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 493ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 812ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 952ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1103ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 807ms
     ✓ leaves a clean worktree's history alone 1048ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1262ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1733ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1858ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1493ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1640ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1504ms
     ✓ does not mark a resumed worktree it did not create 645ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 334ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 448ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 673ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 880ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 552ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (248 tests) 133446ms
   ✓ bkit workflows start (18)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 304ms
   ✓ bkit workflows close (26)
     ✓ writes one completeness row per close 314ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 317ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 558ms
     ✓ --flush carries the named worktree's logs into the dev commit 570ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 718ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1871ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1335ms
     ✓ closePr titles the PR by the record it carries 1447ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12548ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1473ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1590ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1014ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1235ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1049ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1108ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 880ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1437ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11755ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 903ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1192ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1390ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 936ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 984ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1004ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1035ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1042ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1011ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1224ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 995ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2218ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1613ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1831ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1002ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1143ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1613ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1021ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1136ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 10, the push refused → route stop with the not-pushed line 357ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 653ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 826ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 720ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 740ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 582ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 591ms
     ✓ --push on dev never carries a row whose references name another feature 591ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 570ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1153ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1258ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 674ms
     ✓ preserves unlanded file deletions and ledger additions on close 1704ms
     ✓ preserves dirty work and uncertain branch evidence during close 1746ms
     ✓ preserves a local feature ref changed after its cleanup proof 1826ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 904ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 731ms
     ✓ a close that landed releases the lock 959ms
     ✓ removes the worktree before it releases the lock 951ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2170ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12289ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2873ms
       ✓ closePr refuses when the PR base is unknown 1597ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1074ms
   ✓ --post on fail / links (4)
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 337ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 706ms
     ✓ record is present after workflows close and before the push 523ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1136ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1113ms
       ✓ a run closed by workflow-failed keeps no parked copy 1055ms
       ✓ a run closed by workflow-done keeps no parked copy 970ms
       ✓ a FAILED run gets no row 988ms
       ✓ a DONE run gets no row 1071ms
     ✓ failed handover from dev removes the record and keeps recorded paths 996ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 406ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 315ms
     ✓ puts each --line after the summary, in flag order 305ms
     ✓ --summary prints the file and keeps a copy in --outbox 321ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 316ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 34393ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 580ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 644ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 319ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 353ms
     ✓ debug in place on dev from a linked worktree records its own checkout 363ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 307ms
     ✓ a new run of the same FID rewrites startSha 495ms
     ✓ a resume of the same FID reuses the record 431ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 550ms
       ✓ drops a commit id that is not on the branch 613ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 616ms
       ✓ writes an empty commit list when the run has no run-commits row 651ms
       ✓ ignores a row from before the open run started 718ms
       ✓ restores the commits from the row on origin/dev when the handover landed 964ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 883ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 825ms
       ✓ ignores the row on origin/dev when the run there is closed 1107ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 849ms
         ✓ wins over the row on origin/dev, which is then not needed 998ms
         ✓ wins over the row in the checkout's own log while the run is open 843ms
         ✓ still drops a commit id that is not on the branch 1119ms
         ✓ is ignored and removed when the checkout's log shows the run closed 840ms
         ✓ is ignored when it was parked for another workflow 904ms
         ✓ is removed once the record is rebuilt 841ms
         ✓ is removed when the live record already stands for the open run 737ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 351ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 345ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 487ms
     ✓ a stale record without a lock is replaced 470ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 354ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1319ms
     ✓ names inherited commits and ship recovery in the refusal 337ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 399ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 392ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 433ms
       ✓ preserves staged-only mode during landed cleanup 426ms
       ✓ preserves staged-only type during landed cleanup 433ms
       ✓ preserves staged-only deletion during landed cleanup 471ms
       ✓ removes landed staged content when both index and working contents are on dev 480ms
       ✓ deletes the proved local and remote branch at their landed tips 528ms
       ✓ retains the remote branch when origin refuses its conditional deletion 894ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 837ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 871ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 397ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (17 tests) 28440ms
   ✓ the planned-test lock across groups (1)
     ✓ a persisted cross-group code change remains readable by later steps and green 1599ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 870ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 910ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 874ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 801ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 780ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 619ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 584ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 576ms
     ✓ the code step's refusal identifies the recorded red to restore 541ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 985ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3137ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 3745ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 4515ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 3875ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 1183ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 2844ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (243 tests) 46758ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 889ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 515ms
     ✓ a failed commit leaves no row staged in the index 863ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 733ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 670ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 823ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 652ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 552ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 348ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 367ms
     ✓ the tests step's finish passes its own group's and taken-over tests 329ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 324ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 472ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 404ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 365ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 308ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 445ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 301ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 396ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 384ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 351ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4665ms
     ✓ the gaps-remediate and holistic steps build the output too 858ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 409ms
     ✓ an empty bkit:generate script counts as undeclared 397ms
     ✓ a step that is not a code step never runs bkit:generate 392ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 548ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 524ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 528ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 625ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 550ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 729ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 617ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 518ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 540ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 750ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1174ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 335ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 339ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 369ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 584ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (143 tests) 15739ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 452ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 325ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ a recorded ledger commits only the rows the run appended 386ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 477ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 425ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 20587ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 463ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 319ms
     ✓ writes the linear marker shape, taking the tracker from package.json 543ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 358ms
     ✓ retries a failed create once, and exits 5 when it fails twice 358ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 333ms
     ✓ exits 6 when the created PR's base is not --base 321ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1095ms
     ✓ refuses merged entry when current feature evidence cannot be read 608ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 373ms
   ✓ bkit prs probe (7)
     ✓ exits 1 with found=false when there is none 306ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 350ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 365ms
     ✓ exits 4 when gh errors and 80 when it needs auth 346ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge with a new dev conflict as integration 325ms
     ✓ returns an explicit terminal reason for other merge refusals 465ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 336ms
     ✓ takes an explicit --subject 320ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 400ms
     ✓ prs merge refuses a PR whose base is main 394ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ updates when dev's branch protection requires status checks 342ms
     ✓ updates when the repo cannot be resolved 334ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 306ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 316ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 432ms
   ✓ bkit prs verbose-ci (4)
     ✓ is a no-op when the title already says so 300ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 376ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 26724ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 705ms
     ✓ runs code.ts through its declared gate in the built checkout 700ms
     ✓ runs code.ts through its declared gate in the built checkout 770ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 776ms
     ✓ runs an audit template's project-section change through bkit:gate:min 903ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 633ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 658ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 688ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 344ms
     ✓ runs the full gate for replayed debug code 625ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 752ms
     ✓ installs local dependencies against the built target tree 865ms
     ✓ runs the configured frozen install even without root dependencies 759ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 745ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 986ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 882ms
     ✓ never pushes local dev commits missing from origin/dev 780ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1470ms
     ✓ dev moved before every push: exhausted, nothing landed 2317ms
     ✓ any other refusal is returned, not retried 1090ms
     ✓ pushToDev replays a commit range onto origin/dev 948ms
     ✓ a replay retries on the new dev when dev moved 1564ms
     ✓ pushToDev log line names what it lands 816ms
     ✓ runs no git hooks in the throwaway checkout, and says so 779ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 821ms
     ✓ a push that fails without a server answer is returned once, never retried 706ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1136ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 977ms
     ✓ lands from a clone whose fetch refspec omits dev 954ms
     ✓ build throwing stops the landing and removes the throwaway checkout 338ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (33 tests) 12124ms
   ✓ tests changed (13)
     ✓ runs bkit:gate:changed with the changed files as its arguments 681ms
     ✓ counts files committed since --base 327ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 428ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 500ms
     ✓ runs the --fallback gate even when no file changed, as it did before 519ms
     ✓ exits 4 when the gate could not run 607ms
     ✓ changed-since exits 81 with the holder read from the status file 506ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 485ms
     ✓ exits 1 when the gate exits 75 and writes no status file 484ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 544ms
     ✓ lists the same file when it is left uncommitted 468ms
     ✓ leaves out a file only the previous step's own commit touched 513ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 681ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 666ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 556ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 636ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 743ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 16222ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 1962ms
     ✓ a foreign commit made mid-run never reaches the remote 2090ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2149ms
     ✓ push from a level local dev is a plain push 860ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2187ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1301ms
     ✓ two records on dev: each push selects its own FID's commits 2160ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 906ms
     ✓ close commit tree excludes foreign files 1250ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1356ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 14349ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 604ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 498ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 303ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 319ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2165ms
     ✓ resolves a pending ledger intent after its invocation is stale 329ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 4965ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 744ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 972ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 823ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (146 tests) 6456ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 340ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 8255ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 333ms
     ✓ keeps each context's own section banner and drops every other context's 775ms
   ✓ bkit context diff (10)
     ✓ --reset-log empties the step's clamp log before the record lands 435ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 392ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 400ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 9396ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 624ms
     ✓ a failing file absent at the base commit is the branch's 325ms
     ✓ a failed base install reads unknown and removes the worktree 342ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 466ms
     ✓ copies the worktreeCopy entries into the base checkout 469ms
     ✓ a base file run that writes no report reads unknown 478ms
     ✓ a CI run that cannot settle the base falls back to the local run 2494ms
     ✓ a pull_request-event CI run at the base sha does not settle none 473ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 460ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 467ms
     ✓ the base test run does not inherit the hooks-off git config 547ms
     ✓ adopt follows the run's runtimeWorktrees 1060ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (103 tests) 5246ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 565ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4207ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 606ms
     ✓ workflow progress command wiring progress specialized completion producers 1858ms
     ✓ progress excludes noncompletions 848ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 3548ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1307ms
     ✓ runGit names ENOBUFS when output passes the limit 550ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 513ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 1755ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (43 tests) 2495ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 337ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 560ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1491ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 557ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests) 51491ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 694ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 571ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 306ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 312ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 317ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 317ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 311ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 304ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 406ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 344ms
     ✓ PASS is 0 failures with or without reports 405ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 302ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 364ms
     ✓ a log under the outbox is named main-checkout relative in the record 317ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 310ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 596ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 336ms
     ✓ numbers runs within the workflow's active run and per step 647ms
     ✓ tests run --file records the tested snapshot on its test-run row 357ms
     ✓ a FAIL test-run row records each failing case as file and name 328ms
     ✓ a PASS test-run row records no failed tests 617ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 378ms
     ✓ without --file no row is written and the output carries row null 331ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 539ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 470ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 729ms
     ✓ --since-pass-of skips failing runs and steps it does not name 861ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 690ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 482ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 471ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 634ms
     ✓ a failed importer search runs the whole check 532ms
     ✓ --changed-since=feature-base starts at the feature's start commit 638ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 431ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 393ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 359ms
     ✓ a failing required push gate leaves the failed marker 343ms
     ✓ uncommitted code blocks the receipt until it is committed 532ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 462ms
     ✓ only the required push gate records a receipt 498ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 554ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 401ms
     ✓ a planned test that passes is a vacuous gap, exit 1 318ms
     ✓ a planned test absent from a loaded report is a missing gap 388ms
     ✓ a file that fails to load is a red of kind red-not-loaded 536ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 483ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 522ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 348ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 458ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 867ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 449ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 572ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 567ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 544ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 420ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 444ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 529ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 456ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 521ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 360ms
       ✓ a resumed tests red skips a taken-over entry 466ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 526ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 690ms
     ✓ green: a passed-accepted test is already landed, not a gap 432ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 403ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 531ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 567ms
       ✓ green leaves a changed test the plan no longer names out of changed 633ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 680ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 477ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 439ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 486ms
     ✓ green: --group audits only that group's tasks 394ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 474ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 569ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 677ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 454ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 386ms
     ✓ green: lists each gap kind, with the runner output 406ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 789ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 771ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 1424ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 1072ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 650ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (68 tests) 4606ms
   ✓ bkit tasks takeover (26)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 410ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 316ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1364ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (82 tests) 611ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1355ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (48 tests) 1136ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 320ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1112ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 223ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 576ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 427ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (352 tests) 482ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 65ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 62ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 55ms
 ✓ .bkit/core/engine/cli.test.ts (151 tests) 36ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 31ms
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

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 28ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 4ms

 Test Files  44 passed (44)
   Affected  44 of 249 test files (related to 9 files)
      Tests  3716 passed (3716)
   Start at  20:32:51
   Duration  193.89s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1002-build-one-planned/build-holistic-gate-4.log.reports/vitest-95681.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/repo/readme-models.test.ts .bkit/core/engine/audits/repo/test-file-script.integration.test.ts .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts .bkit/core/engine/audits/templates/template-path-refs.test.ts .bkit/core/engine/audits/templates/templates-content.test.ts .bkit/core/engine/audits/templates/templates.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/install/uninstall.test.ts .bkit/core/engine/commands/install/upgrade.integration.test.ts .bkit/core/engine/commands/workflow/branches.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/install/project-docs.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > does not silently overwrite consumer drift in --non-interactive mode
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > conflict list has relPath and both content versions for AI-actionable diff
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitignore — consumer secret-protection rules survive; bkit block is updated (the #129 case)
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > .gitattributes — consumer custom attributes outside the block survive
[bkit-upgrade] upgrade (merge): .gitattributes

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > docs/*.md — consumer prose AFTER bkit:end survives even with NO manifest entry (content-detected)
[bkit-upgrade] upgrade (merge): docs/testing.md

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer content outside the bkit block (markered-text) > dest has NO bkit markers — block is appended at EOF, all consumer content preserved
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade preserves consumer keys (json deep-merge) > .claude/settings.json — consumer mcpServers survives; bkit keys merged in (the #129 case)
[bkit-upgrade] upgrade (merge): .claude/settings.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade is idempotent for block-merge formats > records the merged on-disk hash and skips on the second run
[bkit-upgrade] upgrade (merge): .gitignore

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > auto-updates when there is no consumer drift
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade of an owned whole-file candidate > honors contentOverride — writes rendered content, never the raw template
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade-preservation > upgrade substitutes template tokens (#129 §2) > seeds an absent byte-equal file with {{DEFAULT_BRANCH}} resolved, not literal
[bkit-upgrade] upgrade: .bkit/owned/bkit-owned.sh

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 62505ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 10931ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1737ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1354ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 907ms
     ✓ node — with no report path the test file is left as it was 9716ms
     ✓ bats — with no report path the test file is left as it was 1644ms
     ✓ node — with no report path the test file is left as it was 1443ms
     ✓ vitest — with no report path the test file is left as it was 819ms
     ✓ a run naming files of two kinds is refused as a usage error 398ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 522ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 621ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 375ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 374ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 553ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 515ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30592ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (86 tests) 115605ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 439ms
     ✓ install --claude does not write Serena or graphify examples 710ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 616ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 487ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 489ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 441ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1479ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1448ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1294ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2182ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2554ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2769ms
     ✓ malformed .mcp.json fails install instead of being overwritten 529ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2197ms
     ✓ an adopted copy of every template survives upgrade and check 2621ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2136ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1974ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 887ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3615ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2028ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1514ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1581ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2178ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1398ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1558ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2718ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2710ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1798ms
     ✓ a dry-run hook and CI token migration writes nothing 968ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2267ms
     ✓ a second check-name migration writes nothing 2185ms
     ✓ a dry-run check-name migration writes and moves nothing 1198ms
     ✓ a second Vale migration and a dry run write nothing 2350ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1719ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1572ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1743ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1259ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1281ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1441ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1287ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1328ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1412ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1464ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1695ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2141ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2018ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1200ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ passes -w when the consumer is a pnpm workspace root 319ms
     ✓ starts the package runner for the install and the re-exec 768ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 300ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2055ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2426ms
     ✓ migrates legacy ownership without changing project text or core ownership 2951ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2283ms
     ✓ previews project document migration without mutating the checkout 1332ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2233ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1437ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1486ms
     ✓ install names the missing root lint-staged config under its own log prefix 1389ms
     ✓ check names the missing root lint-staged config under its own log prefix 1336ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1094ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1460ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1534ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1569ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1543ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2834ms
     ✓ upgrade names each retired entry it removed 1411ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1209ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2582ms
     ✓ upgrade over a contained settings file changes only the retired line 1398ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1150ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (251 tests) 53928ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 894ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 441ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 494ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 321ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 500ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 386ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 363ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 496ms
     ✓ PASS is 0 failures with or without reports 367ms
     ✓ clears a previous attempt's reports before the gate runs 303ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 365ms
     ✓ a log under the outbox is named main-checkout relative in the record 507ms
     ✓ a log small enough is copied whole: not clamped, raw null 471ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 627ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 355ms
     ✓ numbers runs within the workflow's active run and per step 634ms
     ✓ tests run --file records the tested snapshot on its test-run row 480ms
     ✓ a FAIL test-run row records each failing case as file and name 365ms
     ✓ a PASS test-run row records no failed tests 632ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 479ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 468ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 433ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 776ms
     ✓ --since-pass-of skips failing runs and steps it does not name 898ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 847ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 477ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 716ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 475ms
     ✓ a failed importer search runs the whole check 611ms
     ✓ --changed-since=feature-base starts at the feature's start commit 559ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 474ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 701ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 376ms
     ✓ a failing required push gate leaves the failed marker 369ms
     ✓ uncommitted code blocks the receipt until it is committed 560ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 509ms
     ✓ only the required push gate records a receipt 508ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 527ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 384ms
     ✓ a planned test that passes is a vacuous gap, exit 1 332ms
     ✓ a planned test absent from a loaded report is a missing gap 330ms
     ✓ a file that fails to load is a red of kind red-not-loaded 479ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 510ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 525ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 320ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 320ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 774ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 438ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 518ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 548ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 450ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 404ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 707ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 501ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 397ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 775ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 326ms
       ✓ a resumed tests red skips a taken-over entry 458ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 474ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 771ms
     ✓ green: a passed-accepted test is already landed, not a gap 491ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 736ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 561ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 573ms
       ✓ green leaves a changed test the plan no longer names out of changed 799ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 670ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 565ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 384ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 685ms
     ✓ green: --group audits only that group's tasks 480ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 468ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 563ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 431ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 662ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 588ms
     ✓ green: lists each gap kind, with the runner output 518ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 787ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 687ms
   ✓ changedTests approval matching and ordering (3)
     ✓ changedTestItemMatches rejects substring cross-test approvals and accepts name-before-file legacy titles 1317ms
     ✓ changedTestItemMatches does not approve a different file or substring test name from a prose or single-span CHANGED_TESTS item 1019ms
     ✓ a CHANGED_TESTS decision does not retroactively approve a later changedTests row recorded after the decision 639ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (68 tests) 4145ms
   ✓ bkit tasks takeover (26)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 337ms
stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips only the managed blocks of .agents/context.md and .agents/skills.md, marker included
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
[bkit-uninstall-test] strip-block: .agents/context.md
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] strip-block: .agents/skills.md
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > strips a managed lite.md block and keeps the consumer section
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
[bkit-uninstall-test] strip-block: .bkit/lite.md

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > docs/ > leaves the project docs and their wrapper text alone, because the project owns them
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > docs/ > deletes the owned docs/templates/bkit-*.md and keeps the consumer's own templates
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
[bkit-uninstall-test] delete: docs/templates/bkit-audit-security.md
[bkit-uninstall-test] delete: docs/templates/bkit-plan.md

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > docs/ > prunes docs/templates when only bkit's files were in it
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
[bkit-uninstall-test] delete: docs/templates/bkit-plan.md
[bkit-uninstall-test] prune empty dir: docs/templates

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > buildDecisionTable — markered-text format > docs/ > leaves docs/ alone on a targeted (non-core) uninstall, and on a dry run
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
docs/templates/bkit-plan.md                      | delete                 | bkit-owned docs template — removed on full/core uninstall


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > formatDecisionTable — P2.T7 > dry-run snapshot: decision table is printed, nothing deleted
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
CLAUDE.md                                        | skip-absent            | file not found — nothing to do
.claude/settings.json                            | strip-block            | json (deep-containment) — strip bkit-owned scope, preserve consumer keys
.claude/hooks/bkit-preflight.sh                  | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-gateguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-readguard.cjs                 | skip-absent            | file not found — nothing to do
.claude/hooks/bkit-guardrails.cjs                | skip-absent            | file not found — nothing to do
.mcp.json                                        | skip-absent            | file not found — nothing to do
AGENTS.md                                        | strip-block            | markered-text — strip bkit block, preserve consumer content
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


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > strips bkit block from markered-text file, preserving consumer content
[bkit-uninstall-test] strip-block: AGENTS.md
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > deletes markered-text file when stripping leaves only whitespace
[bkit-uninstall-test] delete (empty after strip): AGENTS.md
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > preserves markered-text file when no bkit markers present (100% consumer)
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > preserves byte-equal-text file when hash unknown
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] preserve: .bkit/.env.example (byte-equal-text: no recorded install-time hash — preserve (consumer may have modified it))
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > reclaims an unedited owned byte-equal file via canonicalHashes
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — round-trip > preserves byte-equal-text file when hash mismatches (consumer modified)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] preserve: .bkit/.env.example (byte-equal-text: content differs from install-time hash — consumer modified, preserve)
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's github entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (97 tests) 784ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (51 tests) 693ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 266ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 85ms
(node:88789) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:88789) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (79 tests) 72ms
(node:89192) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (107 tests) 70ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 56ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (40 tests) 68ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (17 tests) 25850ms
   ✓ the planned-test lock across groups (1)
     ✓ a persisted cross-group code change remains readable by later steps and green 2143ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1168ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 987ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 949ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1016ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 905ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 571ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 601ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 592ms
     ✓ the code step's refusal identifies the recorded red to restore 591ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 842ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 2155ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 3462ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 3578ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 2976ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 977ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 2336ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (150 tests) 146678ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 398ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 490ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 502ms
     ✓ .husky/pre-push: empty stdin → gates still run 490ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 456ms
     ✓ .husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 316ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 633ms
     ✓ tag pushed with a branch → gates run 627ms
     ✓ branch with files no origin dev / main tip has → gates run 627ms
     ✓ dev push with the files origin/dev already has → gates run 583ms
     ✓ main push with the files origin/main already has → gates run 575ms
     ✓ no origin dev / main ref fetched → a branch push gates 566ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 541ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 541ms
   ✓ .husky/pre-push CI-suppressor guard (12)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 944ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 819ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1186ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1099ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 845ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 850ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 846ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 863ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1092ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1096ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 865ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 789ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 470ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 426ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 460ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 516ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 711ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 481ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 427ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 420ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 462ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 513ms
     ✓ .husky/pre-push: a gate fails → no disk prune 511ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 508ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 518ms
     ✓ a stale register stops the push before any gate runs 455ms
     ✓ bkit check fails → the push stops before any gate runs 442ms
     ✓ the dependency audit runs before any gate, when its script is present 486ms
     ✓ no dependency-audit script → skipped, the gates still run 482ms
     ✓ no register script → skipped, the gates still run 503ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 581ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 542ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 622ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 586ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 666ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 563ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 578ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 620ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 368ms
     ✓ branch with an open PR into dev, register current → push goes on 368ms
     ✓ branch with no open PR → no check, push goes on 487ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 459ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 585ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 546ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 589ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 681ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 832ms
   ✓ .husky/pre-push min push (40)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1894ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 1969ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1298ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2073ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1198ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1264ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1300ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1648ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1555ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1672ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1313ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1400ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1526ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1326ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1349ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1521ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1552ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1773ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2488ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2508ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1566ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2543ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1410ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1842ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1512ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1785ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1770ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 2018ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1584ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1852ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1898ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1734ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1836ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1723ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1626ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1718ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1673ms
     ✓ .husky/pre-push: a code push still runs them 1594ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1857ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1518ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 1114ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 426ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 519ms
     ✓ untrusted .envrc still prints the direnv allow line 522ms
     ✓ no .envrc → no direnv call 617ms
     ✓ direnv not on PATH → gates run, no warning 1239ms
     ✓ CI set → no direnv call 569ms
     ✓ delete-only push through direnv exec → exit 0, no gate 506ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1004ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 1018ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1287ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 2755ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 2195ms
     ✓ open PR that merges cleanly → gates run, no message 2058ms
     ✓ no open PR → no fetch, gates run 1783ms
     ✓ gh not on PATH → warns, gates run 1330ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1093ms
     ✓ base fetch fails → warns, gates run 1622ms
     ✓ dev push → no PR lookup 1223ms
     ✓ min push of a conflicting PR → blocked 2030ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1525ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 1934ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 2211ms
     ✓ fork PR with the same head branch name → ignored, gates run 1959ms
     ✓ shallow clone → no base fetch, warns, gates run 1762ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1402ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1557ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1791ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 150546ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 336ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 356ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 403ms
     ✓ a refused --continue carries git's own reason 380ms
     ✓ refuses a code conflict and aborts the rebase on the spot 304ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 557ms
     ✓ produces byte-identical output to merge=union 571ms
     ✓ restores a trailing newline so the next append starts on its own line 363ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 320ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 469ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 403ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 505ms
     ✓ refuses a lockfile whose regenerate command fails 445ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 471ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 423ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 406ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 313ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 349ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 437ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 318ms
     ✓ removes a stale sentinel when the rebase succeeds 356ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 503ms
     ✓ resolves a conflict in each of two replayed commits across rounds 437ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 424ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 562ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 467ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 460ms
     ✓ refuses another feature's plan log and names the rule in the reason 305ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 415ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 429ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 401ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 302ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 416ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 351ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 359ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 439ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 517ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 386ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 417ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 332ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 572ms
     ✓ runs exactly one git push 628ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 541ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 948ms
     ✓ --require-ci pushes as-is when dev has not moved 449ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 836ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1304ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 629ms
     ✓ --mode=abort pushes when the branch has no open PR 585ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 447ms
     ✓ --open-pr carries the MCP answer and skips gh 352ms
     ✓ --mode=abort on dev pushes plainly without probing 342ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1209ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 621ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 551ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1406ms
     ✓ skip-ci HEAD on the replay is refused 329ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 811ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1568ms
     ✓ a level local dev is a plain push, recording nothing extra 417ms
     ✓ a record with no commits pushes nothing 334ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 672ms
     ✓ a rewritten branch is refused, never forced 361ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 539ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 461ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 430ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 457ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 567ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 583ms
     ✓ an up-to-date branch is a no-op 369ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 578ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 303ms
     ✓ scan-diff still reports a new skip when its test … 301ms
     ✓ scan-diff recognizes a renamed test file 302ms
     ✓ scan-diff does not let unrelated additions hide a… 302ms
     ✓ scan-diff attributes deletion to its old test ins… 315ms
     ✓ scan-diff consumes each moved assertion once and … 313ms
     ✓ scan-diff does not match identical assertions fro… 309ms
     ✓ scan-diff does not match the same leaf test name … 304ms
     ✓ scan-diff does not match a same-named test with c… 302ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 416ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 396ms
     ✓ --marker reads a diff over 1 MiB 332ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 358ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 316ms
     ✓ scan-diff finds an added skip 325ms
     ✓ scan-diff reports a disabled test with its line 450ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 421ms
     ✓ scan-diff ignores a removed comment in a test file 313ms
     ✓ scan-diff ignores an assertion moved within the file 300ms
     ✓ scan-diff reports an assertion re-added only outside the test file 317ms
     ✓ scan-diff finds an added pytest mark skip 335ms
     ✓ scan-diff finds an added bare skip call 334ms
     ✓ scan-diff ignores a quoted skip in a documentation file 316ms
     ✓ scan-diff ignores a marker literal in a non-test source file 336ms
     ✓ scan-diff ignores an assertion whose expectation changed 319ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 659ms
     ✓ a title that already carries the marker is left alone 632ms
     ✓ with no open PR: pushes the marker commit and edits no title 595ms
     ✓ a re-run is deduped: no second marker commit 934ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 730ms
     ✓ --title-set skips gh entirely 395ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 749ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1513ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 911ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1865ms
     ✓ continues only the explicitly recorded target through the public merge command 1222ms
     ✓ fetches the unseen feature head before classifying the base 921ms
     ✓ fast forwards the feature before either base path is chosen 2042ms
     ✓ merges divergent feature tips without rebasing either side 1062ms
     ✓ continues the feature merge before starting a dev merge 1855ms
     ✓ publishes local code with a CI running head before bookkeeping 2073ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2823ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1919ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1183ms
   ✓ branches sync (28)
     ✓ Path A when origin/dev is an ancestor of HEAD 377ms
     ✓ Path B once dev moved; --head checks a given commit 509ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 551ms
     ✓ --merge-docs merges dev when docs/ is behind 690ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 557ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 853ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 898ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 794ms
     ✓ --merge-docs skips an empty bkit:generate script 704ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 577ms
     ✓ --merge-docs never merges on dev itself 546ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 812ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 778ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 768ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 706ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 387ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 976ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 850ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1131ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 876ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 920ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1145ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 783ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 996ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 646ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 465ms
     ✓ exits 10 when the fetch fails 321ms
     ✓ refuses --merge-docs with --head, and an unknown --head 358ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 579ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 928ms
     ✓ a failed install stops ship (16) 981ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 794ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 586ms
     ✓ exits 10 when the fetch fails 444ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 349ms
     ✓ preserves unlanded file type changes in the shared landed comparison 349ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 691ms
     ✓ names only the file whose branch version never reached dev 777ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 765ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 802ms
     ✓ a path under a directory named : that dev never touched is not reported landed 330ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1396ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1444ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1428ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1497ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3444ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4004ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 611ms
     ✓ local: names unpushed dev as the cause when the branch carries it 629ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 696ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1687ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1646ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1089ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4978ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1047ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1136ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 992ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 685ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1589ms
     ✓ land removes the worktree when only the copied .env is untracked 1317ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1003ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 838ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1412ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 818ms
     ✓ landPr refuses a main-based PR without retrying 574ms
     ✓ landPr refuses when the PR base is unknown 700ms
     ✓ PR not open (closed): stops (17) at once, no retry 567ms

 Test Files  16 passed (16)
      Tests  1592 passed | 3 skipped (1595)
   Start at  20:36:05
   Duration  150.77s (tests 100%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1002-build-one-planned/build-holistic-gate-4.log.reports/vitest-78466.xml

[bkit:gate:changed] named: bats tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register
ok 3 refresh drops a file deleted in the index from the build
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept
ok 7 an absent doc is built from the starter
ok 8 a doc with one marker stops the run and is not written
ok 9 a doc with the markers out of order stops the run and is not written
ok 10 a hand-written doc without markers stops the run and is not written
ok 11 a marker named inside a sentence is not taken for a marker line

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts
Found 0 warnings and 0 errors.
Finished in 184ms on 5 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts DETAILS.md dist/commands/workflow/tasks.js dist/commands/workflow/tests.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
