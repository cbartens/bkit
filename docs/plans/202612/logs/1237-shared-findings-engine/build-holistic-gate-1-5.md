
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts DETAILS.md dist/commands/workflow/review.js dist/commands/workflow/run-facts.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts DETAILS.md dist/commands/workflow/review.js dist/commands/workflow/run-facts.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 63741ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 578ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1059ms
     ✓ keeps a queue-only contender from changing another gate's evidence 960ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1306ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2342ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1159ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 588ms
     ✓ uses tested on a local formal row with no source discriminator 1524ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2877ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2148ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2942ms
     ✓ diagnostic comparison runs each unchanged failed file once 1048ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 877ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 414ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 736ms
     ✓ cannot verify a comparison when the runner edits the tracked source 835ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1696ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1141ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3620ms
     ✓ does not attribute a later report generation to the original suite 1265ms
     ✓ compares distinct classes in one file with one runner invocation 1144ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2434ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 677ms
     ✓ keeps gate generations separate across resume and reused log retries 1536ms
     ✓ recognizes passing reports and custom logs by captured provenance 931ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2028ms
     ✓ rejects source edits and unsafe generated output claims 3647ms
     ✓ invalidates passing observations when source or capture changes during comparison 2254ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1233ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 357ms
     ✓ a CI run that cannot settle the base falls back to the local run 1789ms
     ✓ a pull_request-event CI run at the base sha does not settle none 372ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 345ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 315ms
     ✓ the base test run does not inherit the hooks-off git config 325ms
     ✓ adopt follows the run's runtimeWorktrees 656ms
     ✓ preserves pinned plain base numbers and nested-report case order 1509ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1311ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3838ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2115ms
     ✓ refuses to overwrite a symlink target at --out 1326ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1016ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1532ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 82154ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 18492ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1663ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2021ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 935ms
     ✓ node — with no report path the test file is left as it was 18972ms
     ✓ bats — with no report path the test file is left as it was 2055ms
     ✓ node — with no report path the test file is left as it was 1984ms
     ✓ vitest — with no report path the test file is left as it was 992ms
     ✓ a run naming files of two kinds is refused as a usage error 502ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 929ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 750ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 430ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 401ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 605ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 538ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30880ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 154281ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 806ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 29784ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 612ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 481ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 475ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 560ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 822ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1089ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 509ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 420ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 401ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 418ms
     ✓ design installs dependencies like build and debug 412ms
     ✓ plan installs dependencies like build and debug 402ms
     ✓ design stops on a failed install (5) 397ms
     ✓ plan stops on a failed install (5) 409ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 408ms
     ✓ tracks origin/feat/{fid} when only the remote has it 466ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 382ms
     ✓ reports a package manager that could not run (127) apart from a failed install 455ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 845ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1405ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1428ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 990ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1027ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 988ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1448ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1281ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 814ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 860ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 817ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 778ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1135ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1240ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1157ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1259ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1299ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1126ms
     ✓ build: a leftover in a path with a space is set aside 1102ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1209ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1010ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1272ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1371ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1143ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1479ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1361ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1008ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1158ms
     ✓ build: restoring a file over a fully saved directory succeeds 1048ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 905ms
     ✓ build: saves an ignored submodule commit alone 1879ms
     ✓ build: saves an ignored submodule commit beside a source edit 1650ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2292ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1490ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1747ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1018ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1041ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1446ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1110ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1711ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1279ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1385ms
     ✓ build: honors a stable excludes file with different case in the config 1691ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 925ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1232ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1502ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1278ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1441ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1294ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2121ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1454ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1458ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1281ms
     ✓ build: a submodule with a changed commit survives resume 2636ms
     ✓ build: a submodule with an inner edit survives resume 2327ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1705ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2035ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1415ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1610ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1726ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1228ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1449ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1208ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1749ms
     ✓ commits leftovers when a copy entry points outside the checkout 1239ms
     ✓ never commits the entries setup copies in from the main checkout 1170ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1418ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 655ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 609ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 646ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 771ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 871ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 757ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 847ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1139ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1220ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 467ms
     ✓ leaves a clean worktree's history alone 935ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1250ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1380ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1366ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1410ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1761ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1532ms
     ✓ does not mark a resumed worktree it did not create 656ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 518ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 416ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 516ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 445ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 739ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1085ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 768ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 158247ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 403ms
     ✓ produces byte-identical output to merge=union 382ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 341ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 462ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 370ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 383ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 355ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 338ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 301ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 317ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 373ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 320ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 342ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 304ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 301ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 301ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 375ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 339ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 387ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 364ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 596ms
     ✓ runs exactly one git push 528ms
     ✓ --set-upstream records the upstream 323ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 632ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 834ms
     ✓ --require-ci pushes as-is when dev has not moved 352ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 634ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1032ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 360ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 545ms
     ✓ --mode=abort pushes when the branch has no open PR 402ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 357ms
     ✓ --open-pr carries the MCP answer and skips gh 466ms
     ✓ --mode=abort on dev pushes plainly without probing 387ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1440ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 472ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 669ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1410ms
     ✓ skip-ci HEAD on the replay is refused 357ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 768ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1140ms
     ✓ a level local dev is a plain push, recording nothing extra 377ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 525ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 446ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 370ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 389ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 372ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 451ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 440ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 441ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 578ms
     ✓ a title that already carries the marker is left alone 327ms
     ✓ with no open PR: pushes the marker commit and edits no title 342ms
     ✓ a re-run is deduped: no second marker commit 490ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 580ms
     ✓ --title-set skips gh entirely 360ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 695ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1177ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 649ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1382ms
     ✓ continues only the explicitly recorded target through the public merge command 927ms
     ✓ fetches the unseen feature head before classifying the base 707ms
     ✓ fast forwards the feature before either base path is chosen 1464ms
     ✓ merges divergent feature tips without rebasing either side 913ms
     ✓ continues the feature merge before starting a dev merge 1435ms
     ✓ publishes local code with a CI running head before bookkeeping 1555ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2086ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1408ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 956ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 921ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1336ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 660ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1054ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1407ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 796ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 952ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 575ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 561ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 319ms
     ✓ Path B once dev moved; --head checks a given commit 467ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 431ms
     ✓ --merge-docs merges dev when docs/ is behind 564ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 708ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 890ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 773ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 635ms
     ✓ --merge-docs skips an empty bkit:generate script 557ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 660ms
     ✓ --merge-docs never merges on dev itself 540ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 648ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 639ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 602ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 768ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 377ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 955ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 796ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1317ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 988ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 980ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1271ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1154ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1005ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 683ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 366ms
     ✓ exits 10 when the fetch fails 411ms
     ✓ refuses --merge-docs with --head, and an unknown --head 381ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1124ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 769ms
     ✓ sync writes --sentinel under a linked folder inside the repository 641ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 610ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 904ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 816ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 408ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 324ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2236ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 677ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 809ms
     ✓ a failed install stops ship (16) 740ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 771ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 878ms
     ✓ exits 10 when the fetch fails 546ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 400ms
     ✓ preserves unlanded file type changes in the shared landed comparison 384ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 928ms
     ✓ names only the file whose branch version never reached dev 902ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1025ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1024ms
     ✓ a path under a directory named : that dev never touched is not reported landed 416ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 494ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1953ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1696ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1942ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1440ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3077ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3700ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 527ms
     ✓ local: names unpushed dev as the cause when the branch carries it 615ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 628ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1505ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1274ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1103ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4785ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1263ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1274ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1026ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 580ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1668ms
     ✓ land removes the worktree when only the copied .env is untracked 1280ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 985ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1318ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1844ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1492ms
     ✓ landPr refuses a main-based PR without retrying 475ms
     ✓ landPr refuses when the PR base is unknown 455ms
     ✓ PR not open (closed): stops (17) at once, no retry 611ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 620ms
     ✓ --attempt names the merge round in a fix commit 802ms
     ✓ commits a rewritten and a deleted tracked file 683ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 517ms
     ✓ reports undeclared and runs nothing with no scripts 307ms
     ✓ reports undeclared and runs nothing with an empty script 324ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 445ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 530ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 358ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 698ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 579ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 645ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 636ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1131ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 476ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 176834ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 434ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 353ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 331ms
       ✓ workflows start writes a session row with platform unknown when no host is found 326ms
       ✓ a run resumed in another host gets a second session row naming that host 559ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 527ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 435ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 405ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 405ms
   ✓ bkit workflows close (31)
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 461ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 310ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 342ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 338ms
     ✓ appends the completeness row before the workflow-done row 383ms
     ✓ writes one completeness row per close 518ms
     ✓ still closes when the completeness check throws 313ms
     ✓ still closes when the completeness row write throws 303ms
     ✓ ship: run.pr, size of the squash commit, and coverage 346ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 728ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 359ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 369ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 475ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 490ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 532ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 465ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 489ms
     ✓ --record-step writes the close step's row before workflow-done 433ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 552ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 440ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 322ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 370ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 350ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 788ms
     ✓ --flush with nothing to record commits and pushes nothing 352ms
     ✓ --flush carries the named worktree's logs into the dev commit 697ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1010ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1295ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1074ms
     ✓ closePr titles the PR by the record it carries 1062ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12010ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1609ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1821ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 996ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1091ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1076ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1135ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1068ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1718ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11891ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1166ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1315ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1690ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1351ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1341ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1338ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1627ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1377ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1315ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1546ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1501ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2550ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2669ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2760ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1678ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1316ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2500ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1691ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1641ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 493ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 410ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 500ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 505ms
       ✓ --ref, no push → route stop, no message 453ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 618ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1358ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1686ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1506ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1560ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1510ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1307ms
     ✓ --push on dev never carries a row whose references name another feature 1303ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1445ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1885ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 977ms
     ✓ --push commits in the named worktree, not the checkout it runs from 629ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1378ms
     ✓ preserves unlanded file deletions and ledger additions on close 2742ms
     ✓ preserves dirty work and uncertain branch evidence during close 2656ms
     ✓ preserves a local feature ref changed after its cleanup proof 2550ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1551ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1030ms
     ✓ a close that landed releases the lock 1236ms
     ✓ removes the worktree before it releases the lock 1700ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1580ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1566ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 429ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 350ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 516ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 666ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1652ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1295ms
       ✓ a run closed by workflow-failed keeps no parked copy 1414ms
       ✓ a run closed by workflow-done keeps no parked copy 1450ms
       ✓ a FAILED run gets no row 1321ms
       ✓ a DONE run gets no row 1506ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1241ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 656ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 32640ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 462ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 398ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 465ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3260ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 744ms
     ✓ a genuinely new finding fails the gate 571ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 782ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 606ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 347ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 482ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 385ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 375ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 426ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1809ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 855ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 698ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 317ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 317ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 602ms
     ✓ numbers runs within the workflow's active run and per step 805ms
     ✓ a PASS test-run row records no failed tests 618ms
     ✓ preserves the formal result when local evidence capture is unavailable 739ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 643ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 552ms
     ✓ --since-pass-of skips failing runs and steps it does not name 990ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 604ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 390ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 396ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 418ms
     ✓ a failed importer search runs the whole check 392ms
     ✓ --changed-since=feature-base starts at the feature's start commit 446ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 523ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 392ms
   ✓ bkit tests red / green (52)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 416ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 718ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 415ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 419ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 526ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 419ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 552ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 385ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 340ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 317ms
> [bkit] TRUNCATED HERE — 80 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 809ms
     ✓ a CI selection keeps the failed job names, capstone left out 347ms
     ✓ filters branch and PR discovery by configured workflow and exact head 371ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 888ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 617ms
     ✓ a failed re-trigger push names the cause in the log 306ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 567ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 913ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 389ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 360ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 517ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 559ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 589ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 586ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 514ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 348ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 306ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 312ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 487ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 400ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 379ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1164ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1155ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 748ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 838ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 968ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 482ms
     ✓ runs the full gate for replayed debug code 588ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 941ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 809ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 845ms
     ✓ a push that fails without a server answer is returned once, never retried 695ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1256ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 809ms
     ✓ lands from a clone whose fetch refspec omits dev 778ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 26505ms
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 734ms
     ✓ counts files committed since --base 376ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 496ms
     ✓ runs nothing and exits 0 when no file changed 325ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 315ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 454ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 396ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 350ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 476ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 430ms
   ✓ bkit steps finish (33)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 323ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 580ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 363ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 330ms
     ✓ a step that is not a code step never runs bkit:generate 359ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 754ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1018ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 733ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 630ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 738ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 843ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 548ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 605ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 498ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 616ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 538ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 502ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 568ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 751ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 453ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 748ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 309ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 302ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 15743ms
   ✓ the dispatch seam on a real worktree (7)
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 11110ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2856ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1979ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 715ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 455ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 874ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 325ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 8531ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4780ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1323ms
     ✓ runGit names ENOBUFS when output passes the limit 596ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 588ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 988ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 4955ms
   ✓ bkit tasks takeover (28)
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 427ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 494ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 439ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 320ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 298ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 461ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 657ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 321ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
> [bkit] TRUNCATED HERE — 984 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 119 lines omitted. Dropped content was NOT read.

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
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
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
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1154ms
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > migrates an old-only map preserving authored text and meaningful anchors
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > leaves a docs/components.md that is not a responsibility map in place
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row and the file when docs/areas.md does not exist
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > an indexed docs/components.md that is not a legacy map > keeps its index row untouched when docs/areas.md is already indexed
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > migrates a bkit map whose purpose line the project rewrote when docs/areas.md is absent
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a UI catalogue titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > leaves a doc with only some of bkit's headings titled # Components alone
[bkit-install] docs/components.md: left alone — it is not a bkit responsibility map, so it was not moved to docs/areas.md.
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stderr | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > treats an edited docs/areas.md beside the legacy map as before
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Repository purpose" (#repository-purpose). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Constraints" (#constraints). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Primary workflows" (#primary-workflows). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Delivery and ownership" (#delivery-and-ownership). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Main journeys" (#main-journeys). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Shared foundations" (#shared-foundations). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Scope" (#scope). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Related views" (#related-views). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 961ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 827ms
(node:23834) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 393ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 262ms
(node:26109) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:26109) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 84ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 95ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms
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

 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 121652ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 304ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 332ms
     ✓ .husky/pre-push: empty stdin → gates still run 324ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 324ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 550ms
     ✓ tag pushed with a branch → gates run 653ms
     ✓ branch with files no origin dev / main tip has → gates run 524ms
     ✓ dev push with the files origin/dev already has → gates run 515ms
     ✓ main push with the files origin/main already has → gates run 508ms
     ✓ no origin dev / main ref fetched → a branch push gates 517ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 453ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 464ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 789ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 573ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 768ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 622ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 984ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 917ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 619ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 570ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 589ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 609ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 608ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 646ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 976ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 898ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 644ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 652ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 362ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 301ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 337ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 386ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 326ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 367ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 334ms
     ✓ .husky/pre-push: a gate fails → no disk prune 331ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 340ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 301ms
     ✓ bkit check fails → the push stops before any gate runs 302ms
     ✓ the dependency audit runs before any gate, when its script is present 335ms
     ✓ no dependency-audit script → skipped, the gates still run 307ms
     ✓ no register script → skipped, the gates still run 301ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 418ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 369ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 447ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 387ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 451ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 429ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 469ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 418ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 302ms
     ✓ branch with no open PR → no check, push goes on 374ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 373ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 441ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 483ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 329ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 585ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 1906ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 1987ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1161ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2120ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1080ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1159ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1212ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1222ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1525ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1462ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1584ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1244ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1379ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1501ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1314ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1263ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1305ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1217ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1294ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2071ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2073ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1344ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2622ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1261ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1400ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1353ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1285ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1420ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1492ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1633ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1275ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1396ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1613ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1653ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1257ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1253ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1223ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1329ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1110ms
     ✓ .husky/pre-push: a code push still runs them 1175ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1399ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1265ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 667ms
     ✓ no .envrc → no direnv call 403ms
     ✓ direnv not on PATH → gates run, no warning 904ms
     ✓ CI set → no direnv call 416ms
     ✓ delete-only push through direnv exec → exit 0, no gate 348ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 661ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 675ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 940ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1230ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1402ms
     ✓ open PR that merges cleanly → gates run, no message 1512ms
     ✓ no open PR → no fetch, gates run 1308ms
     ✓ gh not on PATH → warns, gates run 1032ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1062ms
     ✓ base fetch fails → warns, gates run 1360ms
     ✓ dev push → no PR lookup 1090ms
     ✓ min push of a conflicting PR → blocked 1372ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1245ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 1752ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1456ms
     ✓ fork PR with the same head branch name → ignored, gates run 1280ms
     ✓ shallow clone → no base fetch, warns, gates run 1429ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1229ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1233ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1382ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 142043ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 522ms
     ✓ install --claude does not write Serena or graphify examples 821ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 570ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 560ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 586ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 665ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1876ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1698ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1769ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3338ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2997ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2973ms
     ✓ malformed .mcp.json fails install instead of being overwritten 582ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2203ms
     ✓ an adopted copy of every template survives upgrade and check 2368ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 2215ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2418ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 884ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3275ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2035ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1438ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1976ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2977ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1947ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1946ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 3372ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3154ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2210ms
     ✓ a dry-run hook and CI token migration writes nothing 1160ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2797ms
     ✓ a second check-name migration writes nothing 2707ms
     ✓ a dry-run check-name migration writes and moves nothing 1210ms
     ✓ a second Vale migration and a dry run write nothing 2800ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2404ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2289ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2433ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1569ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1365ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1422ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1440ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1400ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1405ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1390ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2291ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1940ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1964ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1149ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 304ms
     ✓ starts the package runner for the install and the re-exec 566ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2040ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2397ms
     ✓ migrates legacy ownership without changing project text or core ownership 2807ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2130ms
     ✓ previews project document migration without mutating the checkout 1308ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2069ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1425ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1391ms
     ✓ install names the missing root lint-staged config under its own log prefix 1317ms
     ✓ check names the missing root lint-staged config under its own log prefix 1276ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1131ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1349ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1364ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1361ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1287ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2574ms
     ✓ upgrade names each retired entry it removed 1315ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1201ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2345ms
     ✓ upgrade over a contained settings file changes only the retired line 1218ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 996ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1393ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 2579ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1104ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1078ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1092ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1098ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 3762ms
     ✓ area migration runs with no tracker and with adoption declined 2259ms
     ✓ customised local guides forms and project rules survive upgrade 1592ms
     ✓ resolved migration repeats with identical repository bytes 1493ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 158796ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 429ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 472ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 324ms
     ✓ a refused --continue carries git's own reason 390ms
     ✓ --file records nothing for a refused rebase 304ms
     ✓ refuses a code conflict and aborts the rebase on the spot 323ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 373ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 383ms
     ✓ produces byte-identical output to merge=union 771ms
     ✓ restores a trailing newline so the next append starts on its own line 449ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 391ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 548ms
     ✓ refuses a union that leaves a line which is not JSON 322ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 425ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 422ms
     ✓ refuses a lockfile whose regenerate command fails 344ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 572ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 550ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 577ms
     ✓ refuses and aborts when both sides changed the hand-written region 364ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 410ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 536ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 693ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 374ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 473ms
     ✓ refuses and aborts when a side deleted the install record 391ms
     ✓ refuses a conflicted doc the repo's script does not list 373ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 317ms
     ✓ removes a stale sentinel when the rebase succeeds 366ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 545ms
     ✓ resolves a conflict in each of two replayed commits across rounds 494ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 439ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 612ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 494ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 504ms
     ✓ refuses another feature's plan log and names the rule in the reason 326ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 337ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 453ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 462ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 307ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 472ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 350ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 394ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 356ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 342ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 406ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 480ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 428ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 387ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 444ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 367ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 475ms
     ✓ runs exactly one git push 591ms
     ✓ --set-upstream records the upstream 326ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 618ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1010ms
     ✓ --require-ci pushes as-is when dev has not moved 402ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 725ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1069ms
     ✓ --mode=abort pushes when the branch has no open PR 385ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 301ms
     ✓ --open-pr carries the MCP answer and skips gh 318ms
     ✓ --mode=abort on dev pushes plainly without probing 353ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1082ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 569ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 707ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1448ms
     ✓ skip-ci HEAD on the replay is refused 450ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1129ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1537ms
     ✓ a level local dev is a plain push, recording nothing extra 557ms
     ✓ a record with no commits pushes nothing 397ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 610ms
     ✓ a rewritten branch is refused, never forced 407ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 629ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 550ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 508ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 598ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 690ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 640ms
     ✓ an up-to-date branch is a no-op 383ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 634ms
     ✓ a fetch that fails exits 10 300ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 368ms
     ✓ scan-diff still reports a new skip when its test … 348ms
     ✓ scan-diff reports a skip moved onto a different t… 325ms
     ✓ scan-diff does not cancel a skip moved between am… 348ms
     ✓ scan-diff does not spend an unchanged duplicate t… 388ms
     ✓ scan-diff recognizes a renamed test file 332ms
     ✓ scan-diff recognizes a suite moved into a differe… 353ms
     ✓ scan-diff does not let unrelated additions hide a… 352ms
     ✓ scan-diff attributes deletion to its old test ins… 364ms
     ✓ scan-diff consumes each moved assertion once and … 330ms
     ✓ scan-diff does not match identical assertions fro… 361ms
     ✓ scan-diff does not match the same leaf test name … 362ms
     ✓ scan-diff does not match a same-named test with d… 361ms
     ✓ scan-diff does not match a same-named test with c… 347ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 402ms
     ✓ --paths with no match exits 1 326ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 475ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 486ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 354ms
     ✓ --marker reads a diff over 1 MiB 359ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 447ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 415ms
     ✓ scan-diff finds an added skip 387ms
     ✓ scan-diff ignores a skip predating the base 379ms
     ✓ scan-diff reports a disabled test with its line 418ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 358ms
     ✓ scan-diff ignores a removed comment in a test file 367ms
     ✓ scan-diff ignores an assertion moved within the file 375ms
     ✓ scan-diff still reports a removed assertion 376ms
     ✓ scan-diff reports an assertion re-added only outside the test file 354ms
     ✓ scan-diff finds an added pytest mark skip 426ms
     ✓ scan-diff finds an added unittest skip 372ms
     ✓ scan-diff finds an added bare skip call 365ms
     ✓ scan-diff ignores a quoted skip in a documentation file 380ms
     ✓ scan-diff ignores a marker literal in a non-test source file 347ms
     ✓ scan-diff ignores an assertion whose expectation changed 357ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 365ms
     ✓ scan-diff reports a deleted test file 381ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 869ms
     ✓ a title that already carries the marker is left alone 577ms
     ✓ with no open PR: pushes the marker commit and edits no title 598ms
     ✓ a re-run is deduped: no second marker commit 750ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 885ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 368ms
     ✓ --title-set skips gh entirely 541ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1046ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1791ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 890ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1857ms
     ✓ continues only the explicitly recorded target through the public merge command 1270ms
     ✓ fetches the unseen feature head before classifying the base 925ms
     ✓ fast forwards the feature before either base path is chosen 1927ms
     ✓ merges divergent feature tips without rebasing either side 1136ms
     ✓ continues the feature merge before starting a dev merge 1729ms
     ✓ publishes local code with a CI running head before bookkeeping 2583ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2668ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1720ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1231ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 992ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1587ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 867ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1179ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1434ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 877ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 907ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 568ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 626ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 336ms
     ✓ Path B once dev moved; --head checks a given commit 510ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 556ms
     ✓ --merge-docs merges dev when docs/ is behind 676ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 633ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 856ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 902ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 729ms
     ✓ --merge-docs skips an empty bkit:generate script 643ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 516ms
     ✓ --merge-docs never merges on dev itself 501ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 666ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 716ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 613ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 678ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 344ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 947ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 956ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 978ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 695ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 839ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1060ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 782ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 870ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 651ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 750ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 662ms
     ✓ sync writes --sentinel under a linked folder inside the repository 639ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 598ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 654ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 638ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 322ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1721ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 504ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 611ms
     ✓ a failed install stops ship (16) 571ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 492ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 423ms
     ✓ exits 10 when the fetch fails 315ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 494ms
     ✓ names only the file whose branch version never reached dev 510ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 497ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 584ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1022ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1035ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 973ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 985ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2008ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2413ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 355ms
     ✓ local: names unpushed dev as the cause when the branch carries it 439ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 449ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1781ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 976ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 738ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3087ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 736ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 850ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 732ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 522ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1085ms
     ✓ land removes the worktree when only the copied .env is untracked 859ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 728ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 800ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1326ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 819ms
     ✓ landPr refuses a main-based PR without retrying 381ms
     ✓ landPr refuses when the PR base is unknown 397ms
     ✓ PR not open (closed): stops (17) at once, no retry 495ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 342ms
     ✓ commits a rewritten and a deleted tracked file 308ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 535ms

 Test Files  14 passed (14)
      Tests  1518 passed (1518)
   Start at  01:39:58
   Duration  159.13s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797348912366-19914-fb2c6fa04f4f-ZvMmsN/reports/vitest-75166.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797348912366-19914-fb2c6fa04f4f-ZvMmsN/reports/bats-s1pNrm tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 472 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 239 ms
ok 3 refresh drops a file deleted in the index from the build # in 199 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 256 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 100 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 68 ms
ok 7 an absent doc is built from the starter # in 51 ms
ok 8 a doc with one marker stops the run and is not written # in 54 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 51 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 49 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 56 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/review.test.ts .bkit/core/engine/commands/workflow/review.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts DETAILS.md dist/commands/workflow/review.js dist/commands/workflow/run-facts.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1725 of 3374 lines (145 KB of 277 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
