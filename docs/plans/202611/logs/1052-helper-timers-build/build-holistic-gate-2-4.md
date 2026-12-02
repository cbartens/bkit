
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 56121ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 9355ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1046ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 900ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 637ms
     ✓ node — with no report path the test file is left as it was 8558ms
     ✓ bats — with no report path the test file is left as it was 1046ms
     ✓ node — with no report path the test file is left as it was 911ms
     ✓ vitest — with no report path the test file is left as it was 648ms
     ✓ a run naming files of two kinds is refused as a usage error 325ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 391ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 483ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 491ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 354ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30418ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 43634ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 691ms
   ✓ preserves the requested event for selected-workflow verification 602ms
   ✓ requires selected other-workflow success at the exact pushed head 981ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1182ms
     ✓ saves the failed job count without the capstone job 325ms
     ✓ a CI selection keeps the failed job names, capstone left out 838ms
     ✓ counts the capstone job when it is the only failed job 336ms
     ✓ saves no failed job count when no job failed 452ms
     ✓ filters branch and PR discovery by configured workflow and exact head 367ms
     ✓ freezes explicit workflow run attempt and all failed job pages 320ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 657ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1079ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 742ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 325ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 535ms
     ✓ rejects a workflow result count smaller than its returned records 379ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 510ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 627ms
     ✓ checks the named repository base and fails closed on missing evidence 358ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 302ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 335ms
     ✓ rejects MCP capstone jobs belonging to another run 387ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 396ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 497ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1041ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 337ms
     ✓ a failed re-trigger push names the cause in the log 989ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 692ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 628ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 390ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 332ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 333ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 331ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 401ms
     ✓ CLI: verdict JSON, body scan, exit codes 317ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 494ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 499ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 520ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 494ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1111ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 716ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 432ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 775ms
     ✓ debug: a failure test run is a failed run 759ms
     ✓ debug: a timed_out test run is a failed run 473ms
     ✓ debug: a startup_failure test run is a failed run 832ms
     ✓ debug: a test run still in progress or cancelled is not returned 536ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 458ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 1086ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1555ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1024ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 115488ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 538ms
     ✓ produces byte-identical output to merge=union 406ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 584ms
     ✓ refuses a lockfile whose regenerate command fails 323ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 375ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 341ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 301ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 337ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 325ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 340ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 304ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 310ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 302ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 327ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 321ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 766ms
     ✓ runs exactly one git push 608ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 401ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 659ms
     ✓ --require-ci pushes as-is when dev has not moved 327ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 481ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 763ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 714ms
     ✓ --mode=abort pushes when the branch has no open PR 630ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 467ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 793ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 381ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 449ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1995ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 792ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1267ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 554ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 358ms
   ✓ branches push --commit (5)
     ✓ a re-run after the commit landed pushes again without a second marker commit 314ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 324ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 350ms
   ✓ branches scan-diff (41)
     ✓ scan-diff finds an added pytest mark skip 310ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 728ms
     ✓ a title that already carries the marker is left alone 751ms
     ✓ with no open PR: pushes the marker commit and edits no title 408ms
     ✓ a re-run is deduped: no second marker commit 818ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 795ms
     ✓ --title-set skips gh entirely 303ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 632ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1028ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 579ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1122ms
     ✓ continues only the explicitly recorded target through the public merge command 740ms
     ✓ fetches the unseen feature head before classifying the base 464ms
     ✓ fast forwards the feature before either base path is chosen 1133ms
     ✓ merges divergent feature tips without rebasing either side 713ms
     ✓ continues the feature merge before starting a dev merge 1010ms
     ✓ publishes local code with a CI running head before bookkeeping 1175ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1524ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1100ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 744ms
   ✓ branches sync (28)
     ✓ Path B once dev moved; --head checks a given commit 336ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 329ms
     ✓ --merge-docs merges dev when docs/ is behind 332ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 405ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 631ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 802ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 578ms
     ✓ --merge-docs skips an empty bkit:generate script 467ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 423ms
     ✓ --merge-docs never merges on dev itself 364ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 538ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 501ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 468ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 408ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 666ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 726ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 803ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 658ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 665ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 838ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 595ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 704ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 456ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 323ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 436ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 858ms
     ✓ a failed install stops ship (16) 875ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 397ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 368ms
     ✓ exits 10 when the fetch fails 321ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 454ms
     ✓ names only the file whose branch version never reached dev 514ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 502ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 542ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 302ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 991ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 965ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1081ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1049ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2263ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2493ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 415ms
     ✓ local: names unpushed dev as the cause when the branch carries it 433ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 481ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1103ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1575ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1478ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5270ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 947ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1232ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 955ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 752ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1467ms
     ✓ land removes the worktree when only the copied .env is untracked 1049ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 904ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 971ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1765ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 839ms
     ✓ landPr refuses a main-based PR without retrying 1172ms
     ✓ landPr refuses when the PR base is unknown 566ms
     ✓ PR not open (closed): stops (17) at once, no retry 936ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 374ms
     ✓ --attempt names the merge round in a fix commit 337ms
     ✓ commits a rewritten and a deleted tracked file 348ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 338ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 315ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 123319ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 782ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 5599ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 667ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 570ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 552ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 642ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 952ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1274ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 616ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 510ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 522ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 524ms
     ✓ design installs dependencies like build and debug 624ms
     ✓ plan installs dependencies like build and debug 516ms
     ✓ design stops on a failed install (5) 531ms
     ✓ plan stops on a failed install (5) 772ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 680ms
     ✓ tracks origin/feat/{fid} when only the remote has it 606ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 490ms
     ✓ reports a package manager that could not run (127) apart from a failed install 578ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1000ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1733ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1998ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1181ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1516ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1225ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1250ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1134ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 767ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 828ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1230ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 759ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1023ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1173ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1191ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1103ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1157ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1180ms
     ✓ build: a leftover in a path with a space is set aside 1335ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 980ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1306ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1305ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1280ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1145ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1423ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1061ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 985ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 898ms
     ✓ build: restoring a file over a fully saved directory succeeds 880ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 779ms
     ✓ build: saves an ignored submodule commit alone 1243ms
     ✓ build: saves an ignored submodule commit beside a source edit 1236ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1552ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1318ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1351ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1064ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 970ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1040ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 994ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1357ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1033ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1088ms
     ✓ build: honors a stable excludes file with different case in the config 1197ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 840ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1152ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1241ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1101ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1263ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 991ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1433ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1056ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1053ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 950ms
     ✓ build: a submodule with a changed commit survives resume 1890ms
     ✓ build: a submodule with an inner edit survives resume 1790ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1656ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1171ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1200ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1577ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1574ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1761ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1200ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1303ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1417ms
     ✓ commits leftovers when a copy entry points outside the checkout 1051ms
     ✓ never commits the entries setup copies in from the main checkout 1087ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1215ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 478ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 484ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 504ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 525ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 557ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 529ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 803ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 980ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1104ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 537ms
     ✓ leaves a clean worktree's history alone 1508ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2262ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2078ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1843ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1543ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1581ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1406ms
     ✓ does not mark a resumed worktree it did not create 737ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 323ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 542ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 779ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 988ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 610ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (250 tests) 138536ms
   ✓ bkit workflows start (19)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 319ms
   ✓ bkit workflows close (27)
     ✓ writes one completeness row per close 346ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 320ms
   ✓ bkit workflows handover (61)
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 334ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 628ms
     ✓ --flush with nothing to record commits and pushes nothing 366ms
     ✓ --flush carries the named worktree's logs into the dev commit 678ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1087ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1579ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1271ms
     ✓ closePr titles the PR by the record it carries 1446ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12449ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1757ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1868ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1105ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1342ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1173ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1092ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1036ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1682ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11978ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1257ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1162ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1500ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1529ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1124ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1238ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1225ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1213ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1076ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1194ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1455ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1903ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2175ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2230ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1208ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1287ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1885ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1078ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1038ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 10, the push refused → route stop with the not-pushed line 393ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 573ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 761ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 879ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 765ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1523ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 811ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 657ms
     ✓ --push on dev never carries a row whose references name another feature 749ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 722ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1227ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1131ms
     ✓ --push commits in the named worktree, not the checkout it runs from 380ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 908ms
     ✓ preserves unlanded file deletions and ledger additions on close 1669ms
     ✓ preserves dirty work and uncertain branch evidence during close 1824ms
     ✓ preserves a local feature ref changed after its cleanup proof 1809ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 904ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 668ms
     ✓ a close that landed releases the lock 859ms
     ✓ removes the worktree before it releases the lock 704ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2076ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12693ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2857ms
       ✓ closePr refuses when the PR base is unknown 1451ms
     ✓ leaves a worktree no workflow created, and its branch, in place 786ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 447ms
     ✓ record is present after workflows close and before the push 372ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 839ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 807ms
       ✓ a run closed by workflow-failed keeps no parked copy 780ms
       ✓ a run closed by workflow-done keeps no parked copy 815ms
       ✓ a FAILED run gets no row 769ms
       ✓ a DONE run gets no row 787ms
     ✓ failed handover from dev removes the record and keeps recorded paths 740ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (238 tests) 38331ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 985ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 427ms
     ✓ a failed commit leaves no row staged in the index 551ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 550ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 542ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 1222ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 412ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 766ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 348ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (46)
     ✓ uses a red the tests step recorded after a code step's change as the baseline 308ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 302ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 4310ms
     ✓ the gaps-remediate and holistic steps build the output too 556ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 393ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 391ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 381ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 444ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 391ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 567ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 460ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 370ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 376ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 522ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 869ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 395ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 28406ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 479ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 623ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 328ms
     ✓ debug in place on dev from a linked worktree records its own checkout 388ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 388ms
     ✓ a new run of the same FID rewrites startSha 733ms
     ✓ a resume of the same FID reuses the record 584ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 637ms
       ✓ drops a commit id that is not on the branch 577ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 667ms
       ✓ writes an empty commit list when the run has no run-commits row 752ms
       ✓ ignores a row from before the open run started 697ms
       ✓ restores the commits from the row on origin/dev when the handover landed 804ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 819ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 680ms
       ✓ ignores the row on origin/dev when the run there is closed 742ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 771ms
         ✓ wins over the row on origin/dev, which is then not needed 797ms
         ✓ wins over the row in the checkout's own log while the run is open 624ms
         ✓ still drops a commit id that is not on the branch 676ms
         ✓ is ignored and removed when the checkout's log shows the run closed 595ms
         ✓ is ignored when it was parked for another workflow 639ms
         ✓ is removed once the record is rebuilt 635ms
         ✓ is removed when the live record already stands for the open run 509ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 351ms
     ✓ a stale record without a lock is replaced 388ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ refuses inherited unpublished dev commits in every ship mode 1027ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only type during landed cleanup 301ms
       ✓ preserves staged-only deletion during landed cleanup 305ms
       ✓ removes landed staged content when both index and working contents are on dev 328ms
       ✓ deletes the proved local and remote branch at their landed tips 350ms
       ✓ retains the remote branch when origin refuses its conditional deletion 727ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 600ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 654ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 402ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 19019ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 490ms
     ✓ runs code.ts through its declared gate in the built checkout 523ms
     ✓ runs code.ts through its declared gate in the built checkout 508ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 495ms
     ✓ runs an audit template's project-section change through bkit:gate:min 595ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 433ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 470ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 519ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 321ms
     ✓ runs the full gate for replayed debug code 660ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 726ms
     ✓ installs local dependencies against the built target tree 579ms
     ✓ runs the configured frozen install even without root dependencies 513ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 544ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 587ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 572ms
     ✓ never pushes local dev commits missing from origin/dev 608ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1076ms
     ✓ dev moved before every push: exhausted, nothing landed 1558ms
     ✓ any other refusal is returned, not retried 698ms
     ✓ pushToDev replays a commit range onto origin/dev 633ms
     ✓ a replay retries on the new dev when dev moved 1009ms
     ✓ pushToDev log line names what it lands 554ms
     ✓ runs no git hooks in the throwaway checkout, and says so 548ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 566ms
     ✓ a push that fails without a server answer is returned once, never retried 513ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 895ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 783ms
     ✓ lands from a clone whose fetch refspec omits dev 642ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 15471ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 387ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 758ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 329ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 504ms
     ✓ is a no-op when the title already says so 319ms
     ✓ strips the marker, with or without its bkit prefix 388ms
[feat/test f984e08] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 13324ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1063ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 999ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 896ms
     ✓ does not fall back through a malformed later success receipt 501ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 303ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 364ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 411ms
     ✓ a pending attempt whose process is gone is not treated as running 817ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 844ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 589ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 569ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 625ms
     ✓ requires proof even when the pushed increment changes no files 319ms
     ✓ ignores malformed receipts 355ms
     ✓ records no proof for a failed gate or lighter gate 491ms
     ✓ requires integration proof when integration is declared 551ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 850ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 400ms
     ✓ invalidates proof when the gate definition changes 357ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (103 tests) 20647ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 518ms
     ✓ names each net-new and worsened finding in the log and the JSON 314ms
     ✓ fails on a net score rise with no net count change 334ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 321ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 509ms
   ✓ bkit ci slop — real slop-scan (4)
     ✓ a genuinely new finding fails the gate 423ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 401ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 404ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 401ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 966ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 442ms
   ✓ bkit ci min-push (44)
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 307ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 314ms
     ✓ --target=main refuses a change to an audit template's project section only 308ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 458ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 401ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (273 tests) 40903ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 937ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 653ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 363ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 349ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 495ms
     ✓ PASS is 0 failures with or without reports 313ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 497ms
     ✓ numbers runs within the workflow's active run and per step 514ms
     ✓ tests run --file records the tested snapshot on its test-run row 403ms
     ✓ a PASS test-run row records no failed tests 503ms
     ✓ preserves the formal result when local evidence capture is unavailable 580ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 443ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 303ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 598ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 532ms
     ✓ --since-pass-of skips failing runs and steps it does not name 675ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 517ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 452ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 404ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 357ms
     ✓ a failed importer search runs the whole check 441ms
     ✓ --changed-since=feature-base starts at the feature's start commit 432ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 348ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a failing required push gate leaves the failed marker 371ms
     ✓ uncommitted code blocks the receipt until it is committed 370ms
     ✓ only the required push gate records a receipt 620ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 330ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 302ms
     ✓ a planned test that passes is a vacuous gap, exit 1 557ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 389ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 748ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 503ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 415ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 459ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 317ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 307ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 493ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 307ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 367ms
       ✓ a resumed tests red skips a taken-over entry 313ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 365ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 531ms
     ✓ green: a passed-accepted test is already landed, not a gap 395ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 323ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 320ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 337ms
       ✓ green leaves a changed test the plan no longer names out of changed 353ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 362ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 353ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 358ms
     ✓ green: --group audits only that group's tasks 312ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 371ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 442ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 361ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 386ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 538ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 389ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 312ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 376ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 351ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 669ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 13688ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 1896ms
     ✓ a foreign commit made mid-run never reaches the remote 1586ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2100ms
     ✓ push from a level local dev is a plain push 855ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 1806ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1207ms
     ✓ two records on dev: each push selects its own FID's commits 1605ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 632ms
     ✓ close commit tree excludes foreign files 955ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1042ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 64858ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 822ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1512ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1153ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 1430ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2523ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1104ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 605ms
     ✓ uses tested on a local formal row with no source discriminator 1478ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2744ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2084ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2686ms
     ✓ diagnostic comparison runs each unchanged failed file once 911ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 845ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 564ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 646ms
     ✓ cannot verify a comparison when the runner edits the tracked source 690ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1267ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 701ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2585ms
     ✓ does not attribute a later report generation to the original suite 1146ms
     ✓ compares distinct classes in one file with one runner invocation 1141ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2469ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 764ms
     ✓ keeps gate generations separate across resume and reused log retries 1453ms
     ✓ recognizes passing reports and custom logs by captured provenance 917ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2689ms
     ✓ rejects source edits and unsafe generated output claims 4029ms
     ✓ invalidates passing observations when source or capture changes during comparison 2404ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 472ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 307ms
     ✓ copies the worktreeCopy entries into the base checkout 350ms
     ✓ a base file run that writes no report reads unknown 327ms
     ✓ a CI run that cannot settle the base falls back to the local run 2024ms
     ✓ a pull_request-event CI run at the base sha does not settle none 381ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 345ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 329ms
     ✓ the base test run does not inherit the hooks-off git config 325ms
     ✓ adopt follows the run's runtimeWorktrees 886ms
     ✓ preserves pinned plain base numbers and nested-report case order 1889ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1970ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4074ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2366ms
     ✓ refuses to overwrite a symlink target at --out 1538ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 898ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1690ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (38 tests) 10957ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 675ms
     ✓ counts files committed since --base 304ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 382ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 415ms
     ✓ runs the --fallback gate even when no file changed, as it did before 402ms
     ✓ exits 4 when the gate could not run 386ms
     ✓ changed-since exits 81 with the holder read from the status file 392ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 383ms
     ✓ exits 1 when the gate exits 75 and writes no status file 389ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 419ms
     ✓ lists the same file when it is left uncommitted 406ms
     ✓ leaves out a file only the previous step's own commit touched 496ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 721ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 648ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 427ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 554ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 661ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (148 tests) 12983ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 419ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ a recorded ledger commits only the rows the run appended 311ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 391ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 318ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (44 tests) 4787ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 732ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 754ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 661ms
     ✓ never touches the main checkout and never pushes its local dev commits 659ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 640ms
     ✓ a refused dev push is logged, never fails the close 756ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 5852ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section banner and drops every other context's 561ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (12 tests) 8891ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 4958ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2169ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1759ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 11599ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 598ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 325ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2133ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 3619ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 655ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 826ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 665ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (104 tests) 4268ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 393ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 3652ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 475ms
     ✓ workflow progress command wiring progress specialized completion producers 1682ms
     ✓ progress excludes noncompletions 764ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (145 tests) 5079ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 3127ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1305ms
     ✓ runGit names ENOBUFS when output passes the limit 390ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 494ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (44 tests) 2398ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 343ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 524ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (54 tests) 2703ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 308ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1680ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 1648ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (54 tests) 1933ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1214ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 451ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1066ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 844ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1057ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 550ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 352ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 563ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (356 tests) 319ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 58ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 49ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 144ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (15 tests) 385ms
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

 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 42ms
 ✓ .bkit/core/engine/commands/stats.test.ts (12 tests) 22ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 26ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 22ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 4ms

 Test Files  47 passed (47)
   Affected  47 of 249 test files (related to 9 files)
      Tests  3970 passed (3970)
   Start at  08:24:16
   Duration  207.38s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-4.log.reports/vitest-49008.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/test-file-script.integration.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1052-helper-timers-build

 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (15 tests) 311ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 196ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 57ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (273 tests) 35513ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 740ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 689ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 467ms
     ✓ numbers runs within the workflow's active run and per step 428ms
     ✓ a PASS test-run row records no failed tests 457ms
     ✓ preserves the formal result when local evidence capture is unavailable 599ms
   ✓ bkit tests run --changed-since (20)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 471ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 403ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 643ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 563ms
     ✓ --since-pass-of skips failing runs and steps it does not name 801ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 532ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 350ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 353ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 416ms
     ✓ a failed importer search runs the whole check 483ms
     ✓ --changed-since=feature-base starts at the feature's start commit 546ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 497ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 390ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 358ms
     ✓ a failing required push gate leaves the failed marker 338ms
     ✓ uncommitted code blocks the receipt until it is committed 412ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 302ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 320ms
   ✓ bkit tests red / green (49)
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 300ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 393ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 449ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 339ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 462ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 343ms
     ✓ takeover (8)
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 309ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 371ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 323ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 370ms
       ✓ a resumed tests red skips a taken-over entry 308ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 316ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 378ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 383ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 466ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (53 tests) 55767ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 762ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1409ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1032ms
   ✓ unchanged failed-file diagnosis (25)
     ✓ retains the formal count when one report disappears or another report takes its place 1429ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2300ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1076ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 526ms
     ✓ uses tested on a local formal row with no source discriminator 1475ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3622ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2292ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3448ms
     ✓ diagnostic comparison runs each unchanged failed file once 812ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 638ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 337ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 562ms
     ✓ cannot verify a comparison when the runner edits the tracked source 643ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1336ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 744ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2837ms
     ✓ does not attribute a later report generation to the original suite 1246ms
     ✓ compares distinct classes in one file with one runner invocation 1009ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2024ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 574ms
     ✓ keeps gate generations separate across resume and reused log retries 1245ms
     ✓ recognizes passing reports and custom logs by captured provenance 771ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2222ms
     ✓ rejects source edits and unsafe generated output claims 2762ms
     ✓ invalidates passing observations when source or capture changes during comparison 1758ms
   ✓ bkit tests base (19)
     ✓ a CI run that cannot settle the base falls back to the local run 1443ms
     ✓ a pull_request-event CI run at the base sha does not settle none 303ms
     ✓ adopt follows the run's runtimeWorktrees 550ms
     ✓ preserves pinned plain base numbers and nested-report case order 1224ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1256ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 2722ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1611ms
     ✓ refuses to overwrite a symlink target at --out 1152ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 655ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1206ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 58603ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 9631ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1439ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1122ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 859ms
     ✓ node — with no report path the test file is left as it was 9327ms
     ✓ bats — with no report path the test file is left as it was 1183ms
     ✓ node — with no report path the test file is left as it was 969ms
     ✓ vitest — with no report path the test file is left as it was 684ms
     ✓ a run naming files of two kinds is refused as a usage error 373ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 526ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 522ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 337ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 311ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 454ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 399ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30464ms

 Test Files  6 passed (6)
      Tests  423 passed | 3 skipped (426)
   Start at  08:27:44
   Duration  58.83s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1052-helper-timers-build/build-holistic-gate-4.log.reports/vitest-63764.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts
Found 0 warnings and 0 errors.
Finished in 347ms on 6 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/tests-base.integration.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/junit.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests.js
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
