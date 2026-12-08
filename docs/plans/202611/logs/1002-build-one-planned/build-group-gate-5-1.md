
> @cbartens/bkit@6.2.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/tasks.js dist/commands/workflow/tests.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/tasks.js dist/commands/workflow/tests.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 54716ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 9508ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 964ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 789ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 542ms
     ✓ node — with no report path the test file is left as it was 8258ms
     ✓ bats — with no report path the test file is left as it was 953ms
     ✓ node — with no report path the test file is left as it was 766ms
     ✓ vitest — with no report path the test file is left as it was 525ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 333ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 377ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 349ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30351ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (232 tests) 70457ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1164ms
   ✓ preserves the requested event for selected-workflow verification 859ms
   ✓ requires selected other-workflow success at the exact pushed head 1573ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1599ms
     ✓ saves the failed job count without the capstone job 443ms
     ✓ a CI selection keeps the failed job names, capstone left out 1018ms
     ✓ counts the capstone job when it is the only failed job 554ms
     ✓ saves no failed job count when no job failed 433ms
     ✓ filters branch and PR discovery by configured workflow and exact head 876ms
     ✓ freezes explicit workflow run attempt and all failed job pages 449ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1246ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1892ms
     ✓ rejects malformed empty workflow result count -1 without selecting local 604ms
     ✓ rejects malformed empty workflow result count 0.5 without selecting local 563ms
     ✓ rejects malformed empty workflow result count 1 without selecting local 775ms
     ✓ rejects a workflow result count smaller than its returned records 523ms
     ✓ validates normalized fallback evidence against the requested identity 425ms
   ✓ bkit runs gate (74)
     ✓ refuses green CI when dev advanced beyond the validated code head 1469ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1002ms
     ✓ checks the named repository base and fails closed on missing evidence 506ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 399ms
     ✓ rejects MCP green runs from another repository or workflow at the same head 435ms
     ✓ rejects MCP capstone jobs belonging to another run 630ms
     ✓ --fetch refreshes origin/<branch> before gating 323ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 381ms
       ✓ a source change past the validated head refuses (17) and names the path 309ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 371ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 446ms
     ✓ asks the gate for the push run on dev at the PR head, in the named repo 847ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1070ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 525ms
     ✓ a failed re-trigger push names the cause in the log 783ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 873ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1070ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 581ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 547ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 532ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 332ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 643ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 682ms
     ✓ CLI: verdict JSON, body scan, exit codes 591ms
     ✓ CLI: unresolved exits 1 with the verdict still on stdout; gh absent exits 80 348ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 713ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 906ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 974ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 948ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 591ms
     ✓ re-trigger on dev only uses the record of its own FID 522ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 488ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 557ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1180ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ without --repo no call gains a --repo flag 304ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1289ms
   ✓ bkit runs context (21)
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 670ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 818ms
     ✓ debug: a failure test run is a failed run 833ms
     ✓ debug: a timed_out test run is a failed run 969ms
     ✓ debug: a startup_failure test run is a failed run 821ms
     ✓ debug: a test run still in progress or cancelled is not returned 762ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 850ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 743ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 1463ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 323ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 415ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 493ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 469ms
     ✓ --file and --step go together 354ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2080ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 619ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 555ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 846ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1002ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 556ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 820ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 574ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 494ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 484ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (308 tests) 150800ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 493ms
     ✓ produces byte-identical output to merge=union 335ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 532ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 312ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 336ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 357ms
   ✓ branches anchor-read (15)
     ✓ --against (build's Plan Current trigger) (6)
       ✓ runs (0) with the landed path count once dev moved 328ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 330ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 679ms
     ✓ runs exactly one git push 603ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 367ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 605ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 422ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 605ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 602ms
     ✓ --mode=abort pushes when the branch has no open PR 443ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 398ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 653ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 338ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 399ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1398ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 714ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1010ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 826ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 331ms
   ✓ branches push --commit (5)
     ✓ a re-run after the commit landed pushes again without a second marker commit 326ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 325ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 320ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 671ms
     ✓ a title that already carries the marker is left alone 513ms
     ✓ with no open PR: pushes the marker commit and edits no title 396ms
     ✓ a re-run is deduped: no second marker commit 765ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 678ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 496ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 867ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 498ms
   ✓ branches sync feature reconciliation (10)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1088ms
     ✓ continues only the explicitly recorded target through the public merge command 723ms
     ✓ fetches the unseen feature head before classifying the base 484ms
     ✓ fast forwards the feature before either base path is chosen 1055ms
     ✓ merges divergent feature tips without rebasing either side 564ms
     ✓ continues the feature merge before starting a dev merge 910ms
     ✓ publishes local code with a CI running head before bookkeeping 1069ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1420ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 933ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 641ms
   ✓ branches sync (28)
     ✓ --merge-docs merges dev when docs/ is behind 318ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 309ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 468ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 514ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 835ms
     ✓ --merge-docs skips an empty bkit:generate script 796ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 488ms
     ✓ --merge-docs never merges on dev itself 386ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 607ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 949ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1097ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 980ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 571ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1232ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1339ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1621ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1456ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2073ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2420ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1546ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1061ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 667ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 459ms
     ✓ exits 10 when the fetch fails 350ms
     ✓ refuses --merge-docs with --head, and an unknown --head 338ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 687ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1025ms
     ✓ a failed install stops ship (16) 1221ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1016ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 838ms
     ✓ exits 10 when the fetch fails 640ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 504ms
     ✓ preserves unlanded file type changes in the shared landed comparison 426ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 691ms
     ✓ names only the file whose branch version never reached dev 677ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 717ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 872ms
     ✓ a path under a directory named : that dev never touched is not reported landed 368ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 376ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1634ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1683ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1643ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1722ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3565ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5017ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 650ms
     ✓ local: names unpushed dev as the cause when the branch carries it 692ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 755ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2169ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2594ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1618ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7022ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1897ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2124ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2395ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1125ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3028ms
     ✓ land removes the worktree when only the copied .env is untracked 2334ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1625ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1831ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3095ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1731ms
     ✓ landPr refuses a main-based PR without retrying 693ms
     ✓ landPr refuses when the PR base is unknown 772ms
     ✓ PR not open (closed): stops (17) at once, no retry 1474ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 909ms
     ✓ --attempt names the merge round in a fix commit 959ms
     ✓ commits a rewritten and a deleted tracked file 746ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 795ms
     ✓ reports undeclared and runs nothing with no scripts 683ms
     ✓ reports undeclared and runs nothing with an empty script 617ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 758ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 674ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 456ms
   ✓ branches scan-diff --since-step (4)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 651ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 556ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 625ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 910ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 310ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 333ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 151901ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 803ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 5039ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 699ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 533ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 505ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 609ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 905ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1171ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 595ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 494ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 499ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 513ms
     ✓ design installs dependencies like build and debug 524ms
     ✓ plan installs dependencies like build and debug 522ms
     ✓ design stops on a failed install (5) 508ms
     ✓ plan stops on a failed install (5) 647ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 652ms
     ✓ tracks origin/feat/{fid} when only the remote has it 559ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 477ms
     ✓ reports a package manager that could not run (127) apart from a failed install 527ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 859ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1232ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1606ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1108ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1246ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1159ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1363ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1022ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 700ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 766ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 717ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 721ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 976ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1092ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1042ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 995ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1042ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1003ms
     ✓ build: a leftover in a path with a space is set aside 1162ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 954ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1060ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1396ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1099ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 977ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1058ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1050ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1038ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 846ms
     ✓ build: restoring a file over a fully saved directory succeeds 807ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 730ms
     ✓ build: saves an ignored submodule commit alone 1163ms
     ✓ build: saves an ignored submodule commit beside a source edit 1172ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1347ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1061ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1100ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 965ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1296ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1108ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1998ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2127ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2052ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2049ms
     ✓ build: honors a stable excludes file with different case in the config 2444ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2707ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2386ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1468ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1477ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1584ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2120ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2531ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1252ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1369ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1290ms
     ✓ build: a submodule with a changed commit survives resume 2603ms
     ✓ build: a submodule with an inner edit survives resume 2435ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2097ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1834ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2002ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2500ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2341ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 339ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1586ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1749ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1725ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2207ms
     ✓ commits leftovers when a copy entry points outside the checkout 1659ms
     ✓ never commits the entries setup copies in from the main checkout 1567ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1658ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 830ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 881ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 939ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 891ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 941ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 989ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 2343ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2120ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2031ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 970ms
     ✓ leaves a clean worktree's history alone 1890ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1897ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2430ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2276ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2236ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2427ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 3089ms
     ✓ does not mark a resumed worktree it did not create 1282ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 955ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 610ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 361ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 661ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1093ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1868ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 979ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (103 tests) 51440ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1107ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1214ms
     ✓ says so when the adopted worktree has no hooks directory 526ms
     ✓ does not report a ~ hooks directory that exists 458ms
     ✓ names no package install for a missing hooks directory outside the checkout 433ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 502ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 683ms
     ✓ may debug in place on dev 310ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 679ms
     ✓ debug in place on dev from a linked worktree records its own checkout 669ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 576ms
     ✓ a new run of the same FID rewrites startSha 906ms
     ✓ a resume of the same FID reuses the record 784ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 898ms
       ✓ drops a commit id that is not on the branch 1040ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1113ms
       ✓ writes an empty commit list when the run has no run-commits row 1528ms
       ✓ ignores a row from before the open run started 1336ms
       ✓ restores the commits from the row on origin/dev when the handover landed 2066ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1471ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1319ms
       ✓ ignores the row on origin/dev when the run there is closed 1755ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1289ms
         ✓ wins over the row on origin/dev, which is then not needed 1088ms
         ✓ wins over the row in the checkout's own log while the run is open 846ms
         ✓ still drops a commit id that is not on the branch 947ms
         ✓ is ignored and removed when the checkout's log shows the run closed 952ms
         ✓ is ignored when it was parked for another workflow 1029ms
         ✓ is removed once the record is rebuilt 926ms
         ✓ is removed when the live record already stands for the open run 633ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 337ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 346ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 430ms
     ✓ a stale record without a lock is replaced 470ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 443ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1929ms
     ✓ names inherited commits and ship recovery in the refusal 385ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 450ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 550ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 333ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 331ms
     ✓ ship resumes without fetching or rebasing, and copies the configured list 369ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 342ms
   ✓ bkit worktrees remove (20)
     ✓ --branch (14)
       ✓ preserves staged-only content during landed cleanup 638ms
       ✓ preserves staged-only mode during landed cleanup 609ms
       ✓ preserves staged-only type during landed cleanup 711ms
       ✓ preserves staged-only deletion during landed cleanup 1088ms
       ✓ removes landed staged content when both index and working contents are on dev 681ms
       ✓ deletes the proved local and remote branch at their landed tips 669ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1080ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1010ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1303ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 307ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 532ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (248 tests) 192570ms
   ✓ bkit workflows start (18)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 313ms
   ✓ bkit workflows close (26)
     ✓ writes one completeness row per close 315ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 324ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 303ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 598ms
     ✓ --flush with nothing to record commits and pushes nothing 301ms
     ✓ --flush carries the named worktree's logs into the dev commit 566ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 943ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1525ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1099ms
     ✓ closePr titles the PR by the record it carries 1223ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12498ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1706ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1733ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 949ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1335ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1365ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1076ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 907ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1484ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11601ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2014ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2190ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3056ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2299ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3196ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3453ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1770ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1800ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2036ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2522ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2225ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2806ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2844ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3495ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1991ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1935ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3455ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2267ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1753ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 508ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 394ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 735ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 544ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 643ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1526ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1657ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1282ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1462ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1282ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1396ms
     ✓ --push on dev never carries a row whose references name another feature 1480ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1418ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3442ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2600ms
     ✓ --push commits in the named worktree, not the checkout it runs from 770ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2006ms
     ✓ preserves unlanded file deletions and ledger additions on close 3416ms
     ✓ preserves dirty work and uncertain branch evidence during close 3186ms
     ✓ preserves a local feature ref changed after its cleanup proof 3308ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1522ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1153ms
     ✓ a close that landed releases the lock 1639ms
     ✓ removes the worktree before it releases the lock 2135ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3206ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13488ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3764ms
       ✓ closePr refuses when the PR base is unknown 2673ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1469ms
   ✓ --post on fail / links (4)
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 509ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 783ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 332ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 705ms
     ✓ a second run's record does not let this FID's close commit 327ms
     ✓ record is present after workflows close and before the push 582ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1489ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1737ms
       ✓ a run closed by workflow-failed keeps no parked copy 1525ms
       ✓ a run closed by workflow-done keeps no parked copy 2099ms
       ✓ a FAILED run gets no row 2242ms
       ✓ a DONE run gets no row 1665ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1620ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 355ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 347ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 633ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 508ms
     ✓ puts each --line after the summary, in flag order 533ms
     ✓ --summary prints the file and keeps a copy in --outbox 520ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 488ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (115 tests) 30530ms
   ✓ bkit prs open (36)
     ✓ creates the PR with the github marker first and the plan in the bkit block 526ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 540ms
     ✓ always writes the marker, even with no plan 437ms
     ✓ writes the linear marker shape, taking the tracker from package.json 371ms
     ✓ writes the jira marker shape, taking the tracker from package.json 380ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 485ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 369ms
     ✓ retries a failed create once, and exits 5 when it fails twice 394ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 354ms
     ✓ prs open still opens against any other base 358ms
     ✓ exits 6 when the created PR's base is not --base 360ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1536ms
     ✓ refuses merged entry when current feature evidence cannot be read 700ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 480ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 346ms
     ✓ exits 1 with found=false when there is none 566ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 411ms
     ✓ --number reads one PR, mergeable included 441ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 420ms
     ✓ exits 4 when gh errors and 80 when it needs auth 428ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 431ms
     ✓ classifies a refused merge with a new dev conflict as integration 315ms
     ✓ returns an explicit terminal reason for other merge refusals 583ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 442ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 434ms
     ✓ drops the force-build marker from the title subject 335ms
     ✓ takes an explicit --subject 682ms
     ✓ runs no merge when the PR is already MERGED 502ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 433ms
     ✓ prs merge refuses a PR whose base is main 321ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 317ms
     ✓ prs merge refuses when the PR base is unknown 401ms
     ✓ prs merge reads the base from the one pr view it already makes 591ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 366ms
   ✓ bkit prs update-branch (5)
     ✓ asks gh to refresh the PR head server-side 442ms
     ✓ exits 80 when gh needs auth, and logs the MCP tool for the fallback 463ms
     ✓ exits 5 when gh fails, naming the 403 scope hint 528ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ skips the update when dev requires no status checks 442ms
     ✓ updates when a dev ruleset requires status checks 323ms
     ✓ updates when dev's branch protection requires status checks 823ms
     ✓ ignores dev rulesets that require no checks 548ms
     ✓ updates when the repo cannot be resolved 483ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 1299ms
   ✓ bkit prs checks (7)
     ✓ is green when every check finished successfully 699ms
     ✓ counts a cancelled, action-required or stale check apart from failed, and not green 373ms
     ✓ is not green when a check failed, naming it (exit 1) 369ms
     ✓ counts an unfinished check run and a PENDING commit status as pending 355ms
     ✓ is not green on an empty rollup (total 0) 349ms
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 445ms
   ✓ bkit prs verbose-ci (4)
     ✓ adds the marker to the title 477ms
     ✓ is a no-op when the title already says so 318ms
     ✓ strips the marker, with or without its bkit prefix 388ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 383ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (248 tests) 61315ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 701ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 457ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 315ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 428ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 301ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 309ms
     ✓ PASS is 0 failures with or without reports 365ms
     ✓ clears a previous attempt's reports before the gate runs 412ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 364ms
     ✓ a log under the outbox is named main-checkout relative in the record 319ms
     ✓ a log small enough is copied whole: not clamped, raw null 475ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 833ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 415ms
     ✓ numbers runs within the workflow's active run and per step 749ms
     ✓ tests run --file records the tested snapshot on its test-run row 435ms
     ✓ a FAIL test-run row records each failing case as file and name 374ms
     ✓ a PASS test-run row records no failed tests 833ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 364ms
     ✓ without --file no row is written and the output carries row null 356ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 685ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 694ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 396ms
     ✓ the nothing-to-run row records the tested snapshot 323ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 885ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1059ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 859ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1028ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 681ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 551ms
     ✓ a failed importer search runs the whole check 525ms
     ✓ --changed-since=feature-base starts at the feature's start commit 570ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 616ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 645ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 635ms
     ✓ a failing required push gate leaves the failed marker 466ms
     ✓ uncommitted code blocks the receipt until it is committed 663ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 511ms
     ✓ only the required push gate records a receipt 540ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 890ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 554ms
     ✓ a planned test that passes is a vacuous gap, exit 1 394ms
     ✓ a planned test absent from a loaded report is a missing gap 425ms
     ✓ a file that fails to load is a red of kind red-not-loaded 540ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 567ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 795ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 516ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 475ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 897ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 550ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 741ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 663ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 642ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 612ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 634ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 801ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 643ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 670ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 622ms
       ✓ a resumed tests red skips a taken-over entry 558ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 627ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 990ms
     ✓ green: a passed-accepted test is already landed, not a gap 550ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 793ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 687ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 1697ms
       ✓ green leaves a changed test the plan no longer names out of changed 714ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 765ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 808ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 556ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 539ms
     ✓ green: --group audits only that group's tasks 501ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 518ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 552ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 462ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 632ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 621ms
     ✓ green: lists each gap kind, with the runner output 444ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 716ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 795ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (243 tests) 67735ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1181ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 341ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 588ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 333ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 301ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 508ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 504ms
   ✓ bkit steps finish (30)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 383ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 332ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 376ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 544ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 342ms
   ✓ bkit steps stub (4)
     ✓ exits 4 when the prior version is missing or empty 337ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 419ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 427ms
     ✓ writeStepRow refuses when a recorded path changed 481ms
     ✓ writeStepRow appends its commit sha to the record 402ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 609ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (51)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 412ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 541ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 572ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 628ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 487ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 391ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 610ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 390ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 420ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 410ms
     ✓ the tests step's finish passes its own group's and taken-over tests 826ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 509ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 473ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 357ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 308ms
     ✓ passes a later code step that leaves a BLOCKED change as it is 531ms
     ✓ refuses a later code step that changes a BLOCKED change again 455ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 555ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 806ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 318ms
     ✓ the refusal of a restored BLOCKED change names the recorded change as the lines to put back 477ms
     ✓ a repeated BLOCKED reason cannot permit an edit to a legacy recorded change 603ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 330ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 316ms
     ✓ the same contradicted finish run again adds no second task or row 442ms
     ✓ exit 11 adds a takeover while the owning task is open 319ms
     ✓ a mixed refusal names both tests and words the problem for each kind 430ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 409ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 324ms
     ✓ preserves the baseline blob in a legacy additive change record 366ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 571ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 459ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 536ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 466ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 392ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 412ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 578ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 442ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 719ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 316ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 511ms
   ✓ bkit steps finish — a build code step makes the generated output current first (26)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 6062ms
     ✓ the gaps-remediate and holistic steps build the output too 997ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 402ms
     ✓ an empty bkit:generate script counts as undeclared 592ms
     ✓ a step that is not a code step never runs bkit:generate 601ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 654ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 690ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 615ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 869ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 630ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 786ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 317ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 876ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 652ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 616ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 914ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1290ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 406ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 385ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 463ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 329ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 358ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 426ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 737ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 32732ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1014ms
     ✓ runs code.ts through its declared gate in the built checkout 1291ms
     ✓ runs code.ts through its declared gate in the built checkout 1126ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1105ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1219ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 841ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 855ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1029ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 568ms
     ✓ runs the full gate for replayed debug code 945ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1064ms
     ✓ installs local dependencies against the built target tree 963ms
     ✓ runs the configured frozen install even without root dependencies 808ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 779ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 750ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 859ms
     ✓ never pushes local dev commits missing from origin/dev 943ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1665ms
     ✓ dev moved before every push: exhausted, nothing landed 2566ms
     ✓ any other refusal is returned, not retried 1289ms
     ✓ pushToDev replays a commit range onto origin/dev 996ms
     ✓ a replay retries on the new dev when dev moved 1784ms
     ✓ pushToDev log line names what it lands 1013ms
     ✓ runs no git hooks in the throwaway checkout, and says so 1068ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1126ms
     ✓ a push that fails without a server answer is returned once, never retried 887ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1294ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1096ms
     ✓ lands from a clone whose fetch refspec omits dev 1109ms
     ✓ build throwing stops the landing and removes the throwaway checkout 372ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 18682ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2274ms
     ✓ a foreign commit made mid-run never reaches the remote 2239ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2274ms
     ✓ push from a level local dev is a plain push 1133ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2747ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1658ms
     ✓ two records on dev: each push selects its own FID's commits 2365ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 885ms
     ✓ close commit tree excludes foreign files 1441ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1664ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (143 tests) 18949ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 496ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 312ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 332ms
     ✓ --path records its commit on the run's record, like every other commit mode 325ms
     ✓ a recorded ledger commits only the rows the run appended 609ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 535ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 526ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 318ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 345ms
     ✓ under --mode=commit counts the squashed paths as something to commit 346ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 341ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 349ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (33 tests) 15161ms
   ✓ tests changed (13)
     ✓ runs bkit:gate:changed with the changed files as its arguments 716ms
     ✓ counts files committed since --base 372ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 490ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 550ms
     ✓ runs the --fallback gate even when no file changed, as it did before 556ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 306ms
     ✓ exits 4 when the gate could not run 632ms
     ✓ changed-since exits 81 with the holder read from the status file 608ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 596ms
     ✓ exits 1 when the gate exits 75 and writes no status file 583ms
   ✓ tests changed default base (8)
     ✓ lists a file the subagent committed after the last step-done commit 700ms
     ✓ lists the same file when it is left uncommitted 691ms
     ✓ leaves out a file only the previous step's own commit touched 766ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 754ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1184ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 999ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 915ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1127ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 18571ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 776ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 572ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 304ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 309ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2200ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 327ms
     ✓ resolves a pending ledger intent after its invocation is stale 351ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6856ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1255ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1632ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 428ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1242ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (18 tests) 13886ms
   ✓ bkit tests base (18)
     ✓ reports all from a local run at the merge-base 1065ms
     ✓ a failing file absent at the base commit is the branch's 567ms
     ✓ an undeclared bkit:test:file reads unknown 379ms
     ✓ a failed base install reads unknown and removes the worktree 430ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 696ms
     ✓ copies the worktreeCopy entries into the base checkout 779ms
     ✓ a base file run that writes no report reads unknown 706ms
     ✓ a passing CI run at the exact base sha settles none without a local run 312ms
     ✓ a CI run that cannot settle the base falls back to the local run 3312ms
     ✓ a pull_request-event CI run at the base sha does not settle none 635ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 567ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 495ms
     ✓ the base test run does not inherit the hooks-off git config 597ms
     ✓ adopt follows the run's runtimeWorktrees 1923ms
     ✓ worktreeInstall off reads unknown 790ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (146 tests) 11189ms
   ✓ bkit decisions counts (38)
     ✓ Try again is offered for every base verdict 569ms
   ✓ bkit decisions apply --by=owner and pending (9)
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 317ms
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 493ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (119 tests) 13709ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 436ms
     ✓ keeps each context's own section banner and drops every other context's 963ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 358ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 305ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 317ms
     ✓ --reset-log empties the step's clamp log before the record lands 498ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 315ms
     ✓ whole: nothing omitted and no copy kept 324ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 313ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 447ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 490ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 606ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 1224ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 922ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 307ms
     ✓ context diff without --base leaves out an unpushed local dev commit 510ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (17 tests) 45054ms
   ✓ the planned-test lock across groups (1)
     ✓ a persisted cross-group code change remains readable by later steps and green 2420ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1335ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1460ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1397ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1251ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1051ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 646ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 643ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 703ms
     ✓ the code step's refusal identifies the recorded red to restore 701ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 1413ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3559ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 4950ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 7639ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 5773ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 1633ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 8476ms
 ✓ .bkit/core/engine/commands/lib.test.ts (80 tests) 5058ms
   ✓ repo facts on a real repository (5)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 332ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 399ms
     ✓ a host-made linked worktree holds the run 641ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1344ms
     ✓ runGit names ENOBUFS when output passes the limit 732ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 692ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (103 tests) 8991ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 699ms
   ✓ bkit issues labels --write (5)
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 500ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 6819ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1607ms
     ✓ workflow progress command wiring progress specialized completion producers 2699ms
     ✓ workflow progress command wiring progress gate only completions 347ms
     ✓ progress excludes noncompletions 938ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (68 tests) 5542ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 337ms
   ✓ bkit tasks takeover (26)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 493ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 398ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 333ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (111 tests) 2273ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (90 tests) 1841ms
   ✓ bkit counters route --point (9)
     ✓ takes each point's default limit and asks when nothing is set 308ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (43 tests) 3209ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 404ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 806ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 309ms
     ✓ challenge gate without --base sizes only the branch's own lines 380ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (48 tests) 1537ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 448ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (53 tests) 1419ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (79 tests) 1682ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (82 tests) 746ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1913ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 780ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 622ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (352 tests) 599ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (95 tests) 89ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 507ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 224ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (1 test) 32ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 59ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 67ms
 ✓ .bkit/core/engine/cli.test.ts (151 tests) 36ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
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
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (9 tests) 6ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 22ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (4 tests) 4ms

 Test Files  44 passed (44)
   Affected  44 of 249 test files (related to 7 files)
      Tests  3713 passed (3713)
   Start at  19:25:53
   Duration  270.20s (tests 99%, import 1%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1002-build-one-planned/build-group-gate-5-1.log.reports/vitest-53964.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/test-file-script.integration.test.ts .bkit/core/engine/audits/workflows/local-gate-audit.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tests.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned

 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (68 tests) 4834ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 341ms
   ✓ bkit tasks takeover (26)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 377ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 316ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 264ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (49 tests | 3 skipped) 71ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (17 tests) 42503ms
   ✓ the planned-test lock across groups (1)
     ✓ a persisted cross-group code change remains readable by later steps and green 2462ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1226ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1159ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1164ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 911ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1214ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 582ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 847ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 853ms
     ✓ the code step's refusal identifies the recorded red to restore 684ms
   ✓ a takeover of an earlier task's planned test (7)
     ✓ a takeover across groups lets the next code step finish 987ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3210ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 3985ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 4522ms
     ✓ a ship-rejected headless CHANGED_TESTS acceptance cannot approve a legacy changedTests baseline 9702ms
     ✓ an uncommitted forged old-layout CHANGED_TESTS decision file cannot bypass exit 11 or green 2984ms
     ✓ rewriting a settled VERIFY_GAPS decision file to CHANGED_TESTS in the working tree cannot bypass exit 11 6007ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (248 tests) 61836ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 780ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 362ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 352ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 343ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 319ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 306ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 305ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 405ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 331ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 313ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 322ms
     ✓ PASS is 0 failures with or without reports 407ms
     ✓ clears a previous attempt's reports before the gate runs 304ms
   ✓ bkit tests run --artifact (5)
     ✓ a log small enough is copied whole: not clamped, raw null 356ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 364ms
   ✓ bkit tests run --file (9)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 697ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 370ms
     ✓ numbers runs within the workflow's active run and per step 846ms
     ✓ tests run --file records the tested snapshot on its test-run row 577ms
     ✓ a FAIL test-run row records each failing case as file and name 436ms
     ✓ a PASS test-run row records no failed tests 639ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 302ms
   ✓ bkit tests run --changed-since (19)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 425ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 395ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 756ms
     ✓ --since-pass-of skips failing runs and steps it does not name 820ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 632ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 455ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 484ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 442ms
     ✓ a failed importer search runs the whole check 438ms
     ✓ --changed-since=feature-base starts at the feature's start commit 472ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 411ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 356ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 373ms
     ✓ a failing required push gate leaves the failed marker 342ms
     ✓ uncommitted code blocks the receipt until it is committed 522ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 342ms
     ✓ only the required push gate records a receipt 375ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 507ms
   ✓ testBlock — a planned test's own lines, by name and indentation (44)
     ✓ a test titled by an it.each template, named by the title the runner reports (32)
       ✓ touchedTests locks the each-test's own lines, not its whole file, after a red recorded no block 336ms
       ✓ only a curried each-title whose table opens in the block and holds each hole's text (17)
         ✓ starts a table closed by `])("title"` at the line that opens the table, and locks its rows 323ms
         ✓ derives a change record's missing block from its after blob: no edit since it is no touch 487ms
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 761ms
     ✓ a planned test that passes is a vacuous gap, exit 1 602ms
     ✓ a planned test absent from a loaded report is a missing gap 580ms
     ✓ a file that fails to load is a red of kind red-not-loaded 727ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 805ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 589ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 950ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 818ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 742ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1315ms
     ✓ red keeps a test standing whose lines match a code step's recorded change 971ms
     ✓ per-test proof (4)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 731ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 1071ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 678ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 637ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 809ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 790ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 581ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 680ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 432ms
       ✓ a resumed tests red skips a taken-over entry 569ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 642ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 881ms
     ✓ green: a passed-accepted test is already landed, not a gap 550ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 619ms
     ✓ tests a code step changed (7)
       ✓ green lists a planned test a code step changed under a BLOCKED line as changed, with its reason, never a gap 825ms
       ✓ green gives each changed test the line diff of its own lines since its baseline and whether it is additive 652ms
       ✓ green leaves a changed test the plan no longer names out of changed 910ms
       ✓ green leaves a test out of changed when a later red replaced the code step's change 926ms
       ✓ green gives a changed test whose red recorded its file missing every line of the test as added 570ms
       ✓ green prints an empty changed list and no Changed by a code step section when no code step changed a test 483ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 846ms
     ✓ green: --group audits only that group's tasks 446ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 747ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 844ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 867ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1168ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 568ms
     ✓ green: lists each gap kind, with the runner output 609ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1083ms
   ✓ lockBaselines across build restarts (1)
     ✓ lockBaselines retains a prior run's approved CHANGED_TESTS decision after a new build run starts 962ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 73750ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 12027ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1613ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1364ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 892ms
     ✓ node — with no report path the test file is left as it was 10722ms
     ✓ bats — with no report path the test file is left as it was 4139ms
     ✓ node — with no report path the test file is left as it was 3172ms
     ✓ vitest — with no report path the test file is left as it was 2290ms
     ✓ a run naming files of two kinds is refused as a usage error 894ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1145ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1380ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 792ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 612ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1010ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 817ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30876ms

 Test Files  6 passed (6)
      Tests  412 passed | 3 skipped (415)
   Start at  19:30:24
   Duration  74.06s (tests 99%)

JUNIT report written to /Users/christian/Documents/GitHub/bkit/.git/bkit-outbox/1002-build-one-planned/build-group-gate-5-1.log.reports/vitest-43611.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts
Found 0 warnings and 0 errors.
Finished in 448ms on 5 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts .bkit/core/engine/commands/workflow/tasks.test.ts .bkit/core/engine/commands/workflow/tasks.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts dist/commands/workflow/tasks.js dist/commands/workflow/tests.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.2.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.2.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1002-build-one-planned
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
