
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts DETAILS.md dist/commands/workflow/steps.js dist/commands/workflow/tasks.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts DETAILS.md dist/commands/workflow/steps.js dist/commands/workflow/tasks.js docs/capabilities.md

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 61673ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 620ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1277ms
     ✓ keeps a queue-only contender from changing another gate's evidence 991ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1492ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2514ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1282ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 647ms
     ✓ uses tested on a local formal row with no source discriminator 1633ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 2884ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2144ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 2792ms
     ✓ diagnostic comparison runs each unchanged failed file once 847ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 673ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 383ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 613ms
     ✓ cannot verify a comparison when the runner edits the tracked source 702ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1190ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 667ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 2375ms
     ✓ does not attribute a later report generation to the original suite 1111ms
     ✓ compares distinct classes in one file with one runner invocation 1115ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2480ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 714ms
     ✓ keeps gate generations separate across resume and reused log retries 1527ms
     ✓ recognizes passing reports and custom logs by captured provenance 971ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2125ms
     ✓ rejects source edits and unsafe generated output claims 3807ms
     ✓ invalidates passing observations when source or capture changes during comparison 2342ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1311ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 428ms
     ✓ a base file run that writes no report reads unknown 366ms
     ✓ a CI run that cannot settle the base falls back to the local run 1849ms
     ✓ a pull_request-event CI run at the base sha does not settle none 403ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 350ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 332ms
     ✓ the base test run does not inherit the hooks-off git config 306ms
     ✓ adopt follows the run's runtimeWorktrees 655ms
     ✓ preserves pinned plain base numbers and nested-report case order 1513ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1393ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3651ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 1896ms
     ✓ refuses to overwrite a symlink target at --out 1290ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 804ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1365ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 135450ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1009ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 21557ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 593ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 476ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 453ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 568ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 817ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1077ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 548ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 414ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 422ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 423ms
     ✓ design installs dependencies like build and debug 410ms
     ✓ plan installs dependencies like build and debug 438ms
     ✓ design stops on a failed install (5) 429ms
     ✓ plan stops on a failed install (5) 425ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 429ms
     ✓ tracks origin/feat/{fid} when only the remote has it 528ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 414ms
     ✓ reports a package manager that could not run (127) apart from a failed install 513ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 959ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1501ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1475ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1038ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1069ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1058ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1348ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1212ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 771ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 854ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 780ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 838ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1286ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1270ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1141ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1181ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1182ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1116ms
     ✓ build: a leftover in a path with a space is set aside 1322ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1039ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 928ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1109ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1096ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1045ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1185ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1109ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 895ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 875ms
     ✓ build: restoring a file over a fully saved directory succeeds 844ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 752ms
     ✓ build: saves an ignored submodule commit alone 1373ms
     ✓ build: saves an ignored submodule commit beside a source edit 1447ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1617ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1126ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1174ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 776ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 691ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 885ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 729ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 910ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 860ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 940ms
     ✓ build: honors a stable excludes file with different case in the config 850ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 624ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 864ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1029ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1048ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1038ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1016ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1450ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 932ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1057ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1015ms
     ✓ build: a submodule with a changed commit survives resume 1804ms
     ✓ build: a submodule with an inner edit survives resume 1553ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1368ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1306ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1248ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1295ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1468ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 921ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 875ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 945ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1290ms
     ✓ commits leftovers when a copy entry points outside the checkout 1117ms
     ✓ never commits the entries setup copies in from the main checkout 1144ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1266ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 668ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 721ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 810ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 714ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 628ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 575ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 748ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1079ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1091ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 488ms
     ✓ leaves a clean worktree's history alone 948ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1185ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1504ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1450ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2169ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2781ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2501ms
     ✓ does not mark a resumed worktree it did not create 1217ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1082ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 874ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 512ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 385ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 373ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 646ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1267ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2034ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1093ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 76456ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 17885ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1187ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1311ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 726ms
     ✓ node — with no report path the test file is left as it was 18207ms
     ✓ bats — with no report path the test file is left as it was 1221ms
     ✓ node — with no report path the test file is left as it was 1320ms
     ✓ vitest — with no report path the test file is left as it was 677ms
     ✓ a run naming files of two kinds is refused as a usage error 378ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 530ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 613ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 353ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 335ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 563ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 499ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30650ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 142298ms
   ✓ branches rebase: behaviour (32)
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 416ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 412ms
     ✓ produces byte-identical output to merge=union 397ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 368ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 309ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 517ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 397ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 385ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 348ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 301ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 375ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 327ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 359ms
     ✓ resolves a conflict in each of two replayed commits across rounds 307ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 393ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 328ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 305ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 336ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 404ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 315ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 355ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 364ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 308ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 569ms
     ✓ runs exactly one git push 460ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 442ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 701ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 538ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 766ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 423ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 689ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 372ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 443ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1297ms
     ✓ skip-ci HEAD on the replay is refused 304ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 787ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1115ms
     ✓ a level local dev is a plain push, recording nothing extra 375ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 513ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 478ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 397ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 363ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 378ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 456ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 470ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 437ms
   ✓ branches scan-diff (41)
     ✓ --marker finds an added line carrying the marker outside docs/plans 312ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 651ms
     ✓ a title that already carries the marker is left alone 353ms
     ✓ with no open PR: pushes the marker commit and edits no title 461ms
     ✓ a re-run is deduped: no second marker commit 537ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 557ms
     ✓ --title-set skips gh entirely 346ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 745ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1194ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 659ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1428ms
     ✓ continues only the explicitly recorded target through the public merge command 968ms
     ✓ fetches the unseen feature head before classifying the base 697ms
     ✓ fast forwards the feature before either base path is chosen 1574ms
     ✓ merges divergent feature tips without rebasing either side 815ms
     ✓ continues the feature merge before starting a dev merge 1211ms
     ✓ publishes local code with a CI running head before bookkeeping 1416ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1871ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1252ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 841ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 694ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1063ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 574ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 695ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1135ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 711ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 681ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 396ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 457ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 371ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 358ms
     ✓ --merge-docs merges dev when docs/ is behind 385ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 392ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 577ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 578ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 513ms
     ✓ --merge-docs skips an empty bkit:generate script 472ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 343ms
     ✓ --merge-docs never merges on dev itself 312ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 472ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 491ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 415ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 441ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 556ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 482ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 733ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 476ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 552ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 694ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 507ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 595ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 463ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 610ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 594ms
     ✓ sync writes --sentinel under a linked folder inside the repository 611ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 546ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 607ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 548ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1496ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 453ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 609ms
     ✓ a failed install stops ship (16) 557ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 519ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 453ms
     ✓ exits 10 when the fetch fails 338ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 538ms
     ✓ names only the file whose branch version never reached dev 529ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 511ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 652ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 303ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1130ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1198ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1118ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1095ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2254ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2507ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 474ms
     ✓ local: names unpushed dev as the cause when the branch carries it 519ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 570ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1070ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1315ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1065ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4379ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1053ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 997ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 972ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 565ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1683ms
     ✓ land removes the worktree when only the copied .env is untracked 1375ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1249ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2571ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3414ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3030ms
     ✓ landPr refuses a main-based PR without retrying 831ms
     ✓ landPr refuses when the PR base is unknown 703ms
     ✓ PR not open (closed): stops (17) at once, no retry 1061ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1059ms
     ✓ --attempt names the merge round in a fix commit 1131ms
     ✓ commits a rewritten and a deleted tracked file 1082ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 1042ms
     ✓ reports undeclared and runs nothing with no scripts 573ms
     ✓ reports undeclared and runs nothing with an empty script 510ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 602ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 715ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 521ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 582ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 555ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 594ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 600ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1232ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 356ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 161008ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 469ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 349ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 353ms
       ✓ workflows start writes a session row with platform unknown when no host is found 340ms
       ✓ a run resumed in another host gets a second session row naming that host 581ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 559ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 448ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 367ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 406ms
   ✓ bkit workflows close (31)
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 410ms
     ✓ writes one completeness row per close 395ms
     ✓ ship: run.pr, size of the squash commit, and coverage 300ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 419ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 307ms
   ✓ bkit workflows handover (61)
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 311ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 696ms
     ✓ --flush with nothing to record commits and pushes nothing 360ms
     ✓ --flush carries the named worktree's logs into the dev commit 700ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 779ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1056ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1087ms
     ✓ closePr titles the PR by the record it carries 1067ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12113ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1538ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1857ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1120ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1145ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1110ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1105ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1057ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1716ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11692ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1051ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 970ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1298ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 891ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 893ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1026ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1040ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1020ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 858ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 940ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 965ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1496ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1479ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1779ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1289ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1178ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1752ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1091ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1249ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 366ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 328ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 828ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 974ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 850ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 943ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 860ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 904ms
     ✓ --push on dev never carries a row whose references name another feature 857ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 788ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1504ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 699ms
     ✓ --push commits in the named worktree, not the checkout it runs from 352ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 871ms
     ✓ preserves unlanded file deletions and ledger additions on close 1822ms
     ✓ preserves dirty work and uncertain branch evidence during close 2104ms
     ✓ preserves a local feature ref changed after its cleanup proof 2429ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1504ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1113ms
     ✓ a close that landed releases the lock 1157ms
     ✓ removes the worktree before it releases the lock 1067ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1504ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12661ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5522ms
       ✓ closePr refuses when the PR base is unknown 2766ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2372ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 574ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 550ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 763ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 330ms
     ✓ a second run's record does not let this FID's close commit 370ms
     ✓ record is present after workflows close and before the push 746ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1561ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1270ms
       ✓ a run closed by workflow-failed keeps no parked copy 1438ms
       ✓ a run closed by workflow-done keeps no parked copy 2108ms
       ✓ a FAILED run gets no row 1827ms
       ✓ a DONE run gets no row 1938ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1548ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 360ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 362ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 684ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 602ms
     ✓ puts each --line after the summary, in flag order 614ms
     ✓ --summary prints the file and keeps a copy in --outbox 539ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 40545ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 491ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 on a dropped net field instead of silently passing 440ms
     ✓ exits 4 on no summary instead of silently passing 410ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3869ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 974ms
     ✓ a genuinely new finding fails the gate 729ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 848ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 721ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 541ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 559ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 392ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 350ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 525ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2517ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 973ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 755ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 423ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 331ms
   ✓ bkit tests run --artifact (5)
     ✓ a log under the outbox is named main-checkout relative in the record 323ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 857ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 319ms
     ✓ numbers runs within the workflow's active run and per step 837ms
     ✓ a FAIL test-run row records each failing case as file and name 301ms
     ✓ a PASS test-run row records no failed tests 859ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 317ms
     ✓ preserves the formal result when local evidence capture is unavailable 1036ms
   ✓ bkit tests run --changed-since (20)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 876ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 791ms
     ✓ --since-pass-of skips failing runs and steps it does not name 990ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 776ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 491ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 495ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 514ms
     ✓ a deleted file that no file mentions passes and the log says so 374ms
     ✓ a failed importer search runs the whole check 526ms
     ✓ --changed-since=feature-base starts at the feature's start commit 581ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 451ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 401ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 386ms
     ✓ a failing required push gate leaves the failed marker 327ms
     ✓ uncommitted code blocks the receipt until it is committed 581ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 471ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (49)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 320ms
     ✓ a file that fails to load is a red of kind red-not-loaded 311ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 304ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 438ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 643ms
     ✓ per-test proof (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 414ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 371ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 346ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 506ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ green with no gaps prints verdict PASS and an empty gaps 416ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 646ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 461ms
     ✓ green: lists each gap kind, with the runner output 513ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1019ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 440ms
       ✓ green clears an exception-only task from a human commit 349ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 530ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 486ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 363ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 353ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 461ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 345ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 381ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 425ms
> [bkit] TRUNCATED HERE — 80 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 817ms
     ✓ a CI selection keeps the failed job names, capstone left out 456ms
     ✓ filters branch and PR discovery by configured workflow and exact head 528ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1231ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1185ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1124ms
     ✓ checks the named repository base and fails closed on missing evidence 396ms
     ✓ rejects MCP capstone jobs belonging to another run 386ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 424ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 376ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 544ms
     ✓ a failed re-trigger push names the cause in the log 322ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 695ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1437ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 578ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 414ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 622ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 676ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 838ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 921ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 954ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 861ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 417ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1468ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 382ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 313ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 491ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 348ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 353ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1984ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 494ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 495ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 438ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 559ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 501ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 443ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 466ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1478ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1694ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1418ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1519ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1441ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 785ms
     ✓ runs the full gate for replayed debug code 991ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1181ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1022ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1095ms
     ✓ a push that fails without a server answer is returned once, never retried 989ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1383ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 934ms
     ✓ lands from a clone whose fetch refspec omits dev 1289ms
     ✓ build throwing stops the landing and removes the throwaway checkout 325ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 399ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 312ms
       ✓ real appended decision revisions reach only their run summary after resume 1011ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 39454ms
> [bkit] TRUNCATED HERE — 81 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 686ms
     ✓ counts files committed since --base 359ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 456ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 328ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 522ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 13758ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2616ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2336ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 748ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 459ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 779ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 745ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 4399ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 4540ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1322ms
     ✓ runGit names ENOBUFS when output passes the limit 540ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 499ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1003ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (377 tests) 654ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 460ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 430ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 440ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 312ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 830ms
     ✓ finishes validated CI evidence rounds without local clamp records 354ms
     ✓ finishes a CI round only with its own failed job count 489ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 374ms
     ✓ done --group writes group on the row 309ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 444ms
     ✓ carries extra fields, parsed as JSON when they are JSON 311ms
     ✓ reports a failed commit with exit 8 without writing the row 535ms
     ✓ a failed commit leaves no row staged in the index 316ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 472ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 394ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 564ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 562ms
   ✓ bkit steps gate (8)
     ✓ --ref exits 3 when the ref does not carry the status file 309ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 311ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 439ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 307ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ the gaps-remediate and holistic steps build the output too 1187ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 319ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 706ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 615ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 609ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 570ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 634ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 796ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 492ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 619ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 488ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 685ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 643ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 610ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 537ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 719ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 434ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 742ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 363ms
     ✓ requires local evidence for the Build producer named by its clamp log 629ms
     ✓ finishes a CI round only with its own failed job count 398ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 319ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 410ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 361ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 325ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 420ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 323ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 351ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 462ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 691ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 420ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 389ms
     ✓ a step that is not a code step never runs bkit:generate 368ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 694ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 683ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 675ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 371ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 715ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 576ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 527ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 514ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 397ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 577ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 498ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 560ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 533ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 651ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 368ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 686ms
> [bkit] TRUNCATED HERE — 974 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1110ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1007ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 900ms
(node:55718) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 414ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 102ms
(node:57369) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:57369) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (84 tests) 88ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 61ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 16ms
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

 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 139584ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 306ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 360ms
     ✓ .husky/pre-push: empty stdin → gates still run 358ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 328ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 335ms
     ✓ tag delete alongside that tag → still skipped 354ms
     ✓ tag on a commit no origin branch holds → gates run 621ms
     ✓ tag pushed with a branch → gates run 669ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 367ms
     ✓ release branch and a tag, both already tested → still skipped 416ms
     ✓ branch with files no origin dev / main tip has → gates run 651ms
     ✓ dev push with the files origin/dev already has → gates run 648ms
     ✓ main push with the files origin/main already has → gates run 647ms
     ✓ no origin dev / main ref fetched → a branch push gates 693ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 590ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 584ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 909ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 721ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 921ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 728ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1164ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1128ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 726ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 681ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 739ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 735ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 718ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 786ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1409ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1017ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 670ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 816ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 433ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 395ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 480ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 517ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 461ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 453ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 386ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 335ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 404ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 452ms
     ✓ .husky/pre-push: a gate fails → no disk prune 393ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 404ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 365ms
     ✓ a stale register stops the push before any gate runs 347ms
     ✓ bkit check fails → the push stops before any gate runs 321ms
     ✓ the dependency audit runs before any gate, when its script is present 421ms
     ✓ no dependency-audit script → skipped, the gates still run 430ms
     ✓ no register script → skipped, the gates still run 383ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 600ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 587ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 659ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 570ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 693ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 580ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 712ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 606ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 393ms
     ✓ branch with no open PR → no check, push goes on 411ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 402ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 551ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 569ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 473ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 779ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 3463ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 3271ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1989ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 3561ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1654ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1599ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1655ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1786ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 2013ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1913ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1756ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1419ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1561ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1783ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1567ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1293ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1285ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1325ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1354ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2252ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2253ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1284ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2413ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1356ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1424ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1414ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1225ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1334ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1238ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1426ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1126ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1206ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1355ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1255ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1162ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1181ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1145ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1353ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1141ms
     ✓ .husky/pre-push: a code push still runs them 1178ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1634ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1552ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 771ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 303ms
     ✓ no .envrc → no direnv call 438ms
     ✓ direnv not on PATH → gates run, no warning 951ms
     ✓ CI set → no direnv call 445ms
     ✓ delete-only push through direnv exec → exit 0, no gate 355ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 706ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 744ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1024ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1190ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1508ms
     ✓ open PR that merges cleanly → gates run, no message 1544ms
     ✓ no open PR → no fetch, gates run 1342ms
     ✓ gh not on PATH → warns, gates run 1066ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1029ms
     ✓ base fetch fails → warns, gates run 1470ms
     ✓ dev push → no PR lookup 1111ms
     ✓ min push of a conflicting PR → blocked 1548ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1534ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2051ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1692ms
     ✓ fork PR with the same head branch name → ignored, gates run 1292ms
     ✓ shallow clone → no base fetch, warns, gates run 1337ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1220ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1183ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1363ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (96 tests) 166604ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 515ms
     ✓ install --claude does not write Serena or graphify examples 995ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 703ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 659ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 707ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 709ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2503ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2414ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2409ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4128ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4253ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3704ms
     ✓ malformed .mcp.json fails install instead of being overwritten 680ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3453ms
     ✓ an adopted copy of every template survives upgrade and check 4202ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4554ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4647ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1715ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6115ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3653ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2351ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2895ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 4294ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2564ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2300ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4107ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3390ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2468ms
     ✓ a dry-run hook and CI token migration writes nothing 1331ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3087ms
     ✓ a second check-name migration writes nothing 2745ms
     ✓ a dry-run check-name migration writes and moves nothing 1327ms
     ✓ a second Vale migration and a dry run write nothing 3389ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1969ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1566ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1860ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1341ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1169ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1199ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1320ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1275ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1251ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1366ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1811ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2140ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2676ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1255ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 309ms
     ✓ passes -w when the consumer is a pnpm workspace root 303ms
     ✓ starts the package runner for the install and the re-exec 556ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 301ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2227ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2596ms
     ✓ migrates legacy ownership without changing project text or core ownership 3159ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2092ms
     ✓ previews project document migration without mutating the checkout 1236ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2213ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1759ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1673ms
     ✓ install names the missing root lint-staged config under its own log prefix 1710ms
     ✓ check names the missing root lint-staged config under its own log prefix 1565ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1066ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1163ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1145ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1249ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1156ms
   ✓ #985 — upgrade takes back a retired settings grant (6)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2149ms
     ✓ upgrade names each retired entry it removed 1061ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 982ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2397ms
     ✓ upgrade over a contained settings file changes only the retired line 1356ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 989ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 1660ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 3246ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1111ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1159ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1138ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1088ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 4432ms
     ✓ area migration runs with no tracker and with adoption declined 2177ms
     ✓ customised local guides forms and project rules survive upgrade 1149ms
     ✓ resolved migration repeats with identical repository bytes 1548ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 185519ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 548ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 559ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 426ms
     ✓ a refused --continue carries git's own reason 511ms
     ✓ --file records nothing for a refused rebase 373ms
     ✓ refuses a code conflict and aborts the rebase on the spot 427ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 458ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 428ms
     ✓ produces byte-identical output to merge=union 1027ms
     ✓ restores a trailing newline so the next append starts on its own line 575ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 603ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 835ms
     ✓ refuses a union that leaves a line which is not JSON 487ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 643ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 629ms
     ✓ refuses a lockfile whose regenerate command fails 481ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 812ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 902ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 800ms
     ✓ refuses and aborts when both sides changed the hand-written region 513ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 598ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 683ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 948ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 488ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 614ms
     ✓ refuses and aborts when a side deleted the install record 488ms
     ✓ refuses a conflicted doc the repo's script does not list 480ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 448ms
     ✓ removes a stale sentinel when the rebase succeeds 564ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 744ms
     ✓ resolves a conflict in each of two replayed commits across rounds 951ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 608ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 686ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 639ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 606ms
     ✓ refuses another feature's plan log and names the rule in the reason 463ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 438ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 667ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 571ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 384ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 598ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 481ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 631ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 406ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 565ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 507ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 631ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 774ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 415ms
       ✓ skips (12) with no anchor 414ms
       ✓ skips (12) when the base is unreachable in this clone 512ms
       ✓ skips (12) when nothing landed since the base 485ms
       ✓ runs (0) with the landed path count once dev moved 920ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 460ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 626ms
         ✓ compares with origin/dev when local dev is behind it 980ms
         ✓ names the ref it skipped on when local dev and origin/dev match 509ms
         ✓ errors (2) when --against is given as well 439ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 965ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 594ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 766ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1149ms
     ✓ runs exactly one git push 926ms
     ✓ --set-upstream records the upstream 692ms
     ✓ refuses with no branch checked out 556ms
     ✓ --mode=dev refuses a feature checkout 564ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1353ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2020ms
     ✓ --require-ci pushes as-is when dev has not moved 813ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1488ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2001ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 511ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 746ms
     ✓ --mode=abort pushes when the branch has no open PR 669ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 577ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 510ms
     ✓ --open-pr carries the MCP answer and skips gh 654ms
     ✓ --mode=abort on dev pushes plainly without probing 625ms
     ✓ rejects an unknown mode 422ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1646ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 773ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1034ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2462ms
     ✓ skip-ci HEAD on the replay is refused 716ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1449ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1953ms
     ✓ a level local dev is a plain push, recording nothing extra 627ms
     ✓ a record with no commits pushes nothing 464ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 305ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 700ms
     ✓ a rewritten branch is refused, never forced 489ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 777ms
     ✓ refuses a detached HEAD (exit 5) 326ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 654ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 669ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 682ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 859ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 355ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 691ms
     ✓ an up-to-date branch is a no-op 466ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 656ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 377ms
     ✓ scan-diff still reports a new skip when its test … 400ms
     ✓ scan-diff reports a skip moved onto a different t… 389ms
     ✓ scan-diff does not cancel a skip moved between am… 408ms
     ✓ scan-diff does not spend an unchanged duplicate t… 409ms
     ✓ scan-diff recognizes a renamed test file 411ms
     ✓ scan-diff recognizes a suite moved into a differe… 389ms
     ✓ scan-diff does not let unrelated additions hide a… 379ms
     ✓ scan-diff attributes deletion to its old test ins… 358ms
     ✓ scan-diff consumes each moved assertion once and … 417ms
     ✓ scan-diff does not match identical assertions fro… 454ms
     ✓ scan-diff does not match the same leaf test name … 412ms
     ✓ scan-diff does not match a same-named test with d… 389ms
     ✓ scan-diff does not match a same-named test with c… 408ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 390ms
     ✓ --paths with no match exits 1 355ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 557ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 518ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 347ms
     ✓ --marker reads a diff over 1 MiB 400ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 440ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 405ms
     ✓ scan-diff finds an added skip 397ms
     ✓ scan-diff ignores a skip predating the base 367ms
     ✓ scan-diff reports a disabled test with its line 409ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 444ms
     ✓ scan-diff ignores a removed comment in a test file 423ms
     ✓ scan-diff ignores an assertion moved within the file 412ms
     ✓ scan-diff still reports a removed assertion 392ms
     ✓ scan-diff reports an assertion re-added only outside the test file 492ms
     ✓ scan-diff finds an added pytest mark skip 475ms
     ✓ scan-diff finds an added unittest skip 451ms
     ✓ scan-diff finds an added bare skip call 437ms
     ✓ scan-diff ignores a quoted skip in a documentation file 431ms
     ✓ scan-diff ignores a marker literal in a non-test source file 414ms
     ✓ scan-diff ignores an assertion whose expectation changed 422ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 384ms
     ✓ scan-diff reports a deleted test file 367ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 803ms
     ✓ a title that already carries the marker is left alone 452ms
     ✓ with no open PR: pushes the marker commit and edits no title 470ms
     ✓ a re-run is deduped: no second marker commit 533ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 596ms
     ✓ --title-set skips gh entirely 373ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 793ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1403ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 721ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1664ms
     ✓ continues only the explicitly recorded target through the public merge command 1225ms
     ✓ fetches the unseen feature head before classifying the base 847ms
     ✓ fast forwards the feature before either base path is chosen 1740ms
     ✓ merges divergent feature tips without rebasing either side 1108ms
     ✓ continues the feature merge before starting a dev merge 1842ms
     ✓ publishes local code with a CI running head before bookkeeping 2221ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3593ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1919ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1311ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1038ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1858ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 984ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1222ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1618ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 928ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 965ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 584ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 663ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 382ms
     ✓ Path B once dev moved; --head checks a given commit 559ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 619ms
     ✓ --merge-docs merges dev when docs/ is behind 642ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 627ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 891ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1247ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 821ms
     ✓ --merge-docs skips an empty bkit:generate script 656ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 606ms
     ✓ --merge-docs never merges on dev itself 797ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 956ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 762ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 643ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 612ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 311ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 671ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 845ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 930ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 640ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 769ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1023ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 632ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 704ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 480ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 614ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 579ms
     ✓ sync writes --sentinel under a linked folder inside the repository 590ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 679ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 664ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 690ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 355ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 301ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1742ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 484ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 573ms
     ✓ a failed install stops ship (16) 549ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 554ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 520ms
     ✓ exits 10 when the fetch fails 408ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 302ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 551ms
     ✓ names only the file whose branch version never reached dev 518ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 499ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 609ms
   ✓ branches land (28)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1036ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 971ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1022ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1171ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2424ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2429ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 379ms
     ✓ local: names unpushed dev as the cause when the branch carries it 435ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 488ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1111ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 870ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 701ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3169ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 734ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 822ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 839ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 570ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1109ms
     ✓ land removes the worktree when only the copied .env is untracked 869ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 765ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 826ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1337ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 881ms
     ✓ landPr refuses a main-based PR without retrying 405ms
     ✓ landPr refuses when the PR base is unknown 418ms
     ✓ PR not open (closed): stops (17) at once, no retry 498ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 330ms
     ✓ --attempt names the merge round in a fix commit 305ms
     ✓ commits a rewritten and a deleted tracked file 315ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 560ms

 Test Files  13 passed (13)
      Tests  1696 passed (1696)
   Start at  23:59:40
   Duration  185.87s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797256485348-72466-5254a35ed07a-q6h9Y1/reports/vitest-4841.xml

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797256485348-72466-5254a35ed07a-q6h9Y1/reports/bats-EBoU9A tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 447 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 321 ms
ok 3 refresh drops a file deleted in the index from the build # in 257 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 321 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 148 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 97 ms
ok 7 an absent doc is built from the starter # in 79 ms
ok 8 a doc with one marker stops the run and is not written # in 83 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 84 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 81 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 88 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts
Found 0 warnings and 0 errors.
Finished in 304ms on 3 files with 5 rules using 10 threads.

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/commands/workflow/tasks.ts DETAILS.md dist/commands/workflow/steps.js dist/commands/workflow/tasks.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1216-holistic-fix-edits
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 1790 of 3581 lines (151 KB of 295 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
