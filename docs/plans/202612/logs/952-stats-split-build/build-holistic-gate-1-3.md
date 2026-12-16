
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/branches.js dist/commands/workflow/junit.js dist/commands/workflow/run-facts.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests-changed.js dist/commands/workflow/tests.js dist/commands/workflow/time-split.js dist/commands/workflow/workflows.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/branches.js dist/commands/workflow/junit.js dist/commands/workflow/run-facts.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests-changed.js dist/commands/workflow/tests.js dist/commands/workflow/time-split.js dist/commands/workflow/workflows.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 93370ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 21131ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3146ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 3271ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1174ms
     ✓ node — with no report path the test file is left as it was 20254ms
     ✓ bats — with no report path the test file is left as it was 3203ms
     ✓ node — with no report path the test file is left as it was 3218ms
     ✓ vitest — with no report path the test file is left as it was 1456ms
     ✓ a run naming files of two kinds is refused as a usage error 717ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 949ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1129ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 671ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 530ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 873ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 745ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30894ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 111202ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1052ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1874ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1540ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2329ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4243ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2022ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 937ms
     ✓ uses tested on a local formal row with no source discriminator 2323ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 4296ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3082ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4420ms
     ✓ diagnostic comparison runs each unchanged failed file once 1578ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 980ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 872ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1335ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1305ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2389ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1303ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4335ms
     ✓ does not attribute a later report generation to the original suite 2023ms
     ✓ compares distinct classes in one file with one runner invocation 2106ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4697ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1311ms
     ✓ keeps gate generations separate across resume and reused log retries 3332ms
     ✓ recognizes passing reports and custom logs by captured provenance 1991ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4741ms
     ✓ rejects source edits and unsafe generated output claims 7992ms
     ✓ invalidates passing observations when source or capture changes during comparison 4610ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 2847ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 840ms
     ✓ a failing file absent at the base commit is the branch's 416ms
     ✓ an undeclared bkit:test:file reads unknown 374ms
     ✓ a failed base install reads unknown and removes the worktree 444ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 607ms
     ✓ copies the worktreeCopy entries into the base checkout 635ms
     ✓ a base file run that writes no report reads unknown 671ms
     ✓ a passing CI run at the exact base sha settles none without a local run 367ms
     ✓ a CI run that cannot settle the base falls back to the local run 3345ms
     ✓ a pull_request-event CI run at the base sha does not settle none 607ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 594ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 538ms
     ✓ the base test run does not inherit the hooks-off git config 551ms
     ✓ adopt follows the run's runtimeWorktrees 1079ms
     ✓ preserves pinned plain base numbers and nested-report case order 2829ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2691ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 6374ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3696ms
     ✓ refuses to overwrite a symlink target at --out 2308ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1266ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2198ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 233269ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2126ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 77311ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 745ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 569ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 589ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 710ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 962ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1383ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 723ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 533ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 302ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 504ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 509ms
     ✓ design installs dependencies like build and debug 538ms
     ✓ plan installs dependencies like build and debug 523ms
     ✓ design stops on a failed install (5) 524ms
     ✓ plan stops on a failed install (5) 501ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 426ms
     ✓ tracks origin/feat/{fid} when only the remote has it 535ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 430ms
     ✓ reports a package manager that could not run (127) apart from a failed install 535ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1023ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2112ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1957ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1403ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1536ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1708ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2312ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1837ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1124ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1137ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1068ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1018ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1589ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1566ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1528ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1587ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1458ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1499ms
     ✓ build: a leftover in a path with a space is set aside 1655ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1470ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1437ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1879ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2106ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1675ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2038ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1690ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1296ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1491ms
     ✓ build: restoring a file over a fully saved directory succeeds 1491ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1242ms
     ✓ build: saves an ignored submodule commit alone 2288ms
     ✓ build: saves an ignored submodule commit beside a source edit 2211ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3174ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2302ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2709ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1268ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1582ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1686ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1410ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1878ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1712ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1647ms
     ✓ build: honors a stable excludes file with different case in the config 1786ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1153ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1723ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1727ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1791ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1602ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1569ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2569ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1651ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1638ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1352ms
     ✓ build: a submodule with a changed commit survives resume 2576ms
     ✓ build: a submodule with an inner edit survives resume 2444ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2022ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2216ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1818ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1854ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2090ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 397ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1619ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1778ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1365ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1706ms
     ✓ commits leftovers when a copy entry points outside the checkout 1387ms
     ✓ never commits the entries setup copies in from the main checkout 1454ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1486ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 758ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 776ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 919ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 838ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 771ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 722ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 936ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1207ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1450ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 497ms
     ✓ leaves a clean worktree's history alone 1063ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1551ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1961ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1601ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1671ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1931ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1653ms
     ✓ does not mark a resumed worktree it did not create 785ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 584ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 454ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 345ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 454ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 916ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1264ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 654ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 240592ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 433ms
     ✓ rejects missing explicit and ambiguous existing branch selections 320ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 609ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 620ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 484ms
     ✓ a refused --continue carries git's own reason 741ms
     ✓ --file records nothing for a refused rebase 607ms
     ✓ refuses a code conflict and aborts the rebase on the spot 603ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 753ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 557ms
     ✓ produces byte-identical output to merge=union 1391ms
     ✓ restores a trailing newline so the next append starts on its own line 704ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 748ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1042ms
     ✓ refuses a union that leaves a line which is not JSON 782ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 971ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1000ms
     ✓ refuses a lockfile whose regenerate command fails 666ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1251ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 936ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1069ms
     ✓ refuses and aborts when both sides changed the hand-written region 711ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 832ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 788ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1067ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 620ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 790ms
     ✓ refuses and aborts when a side deleted the install record 625ms
     ✓ refuses a conflicted doc the repo's script does not list 596ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 561ms
     ✓ removes a stale sentinel when the rebase succeeds 750ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1273ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1013ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 812ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 902ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 600ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 732ms
     ✓ refuses another feature's plan log and names the rule in the reason 373ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 501ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 723ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 621ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 465ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 748ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 573ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 793ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 572ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 770ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 688ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 849ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 885ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 388ms
       ✓ skips (12) with no anchor 438ms
       ✓ skips (12) when the base is unreachable in this clone 574ms
       ✓ skips (12) when nothing landed since the base 574ms
       ✓ runs (0) with the landed path count once dev moved 1189ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 540ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 608ms
         ✓ compares with origin/dev when local dev is behind it 995ms
         ✓ names the ref it skipped on when local dev and origin/dev match 444ms
         ✓ errors (2) when --against is given as well 425ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 995ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 561ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 757ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1074ms
     ✓ runs exactly one git push 860ms
     ✓ --set-upstream records the upstream 767ms
     ✓ refuses with no branch checked out 546ms
     ✓ --mode=dev refuses a feature checkout 707ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1449ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 2289ms
     ✓ --require-ci pushes as-is when dev has not moved 872ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1402ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2317ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 603ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 751ms
     ✓ --mode=abort pushes when the branch has no open PR 651ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 560ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 486ms
     ✓ --open-pr carries the MCP answer and skips gh 647ms
     ✓ --mode=abort on dev pushes plainly without probing 660ms
     ✓ rejects an unknown mode 428ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1998ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1014ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 936ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1940ms
     ✓ skip-ci HEAD on the replay is refused 722ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1783ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2281ms
     ✓ a level local dev is a plain push, recording nothing extra 805ms
     ✓ a record with no commits pushes nothing 588ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 372ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 780ms
     ✓ a rewritten branch is refused, never forced 696ms
     ✓ refuses dev and main with exit 21 and pushes nothing 439ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 786ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 590ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 482ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 481ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 690ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 579ms
     ✓ an up-to-date branch is a no-op 380ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 592ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 339ms
     ✓ scan-diff still reports a new skip when its test … 432ms
     ✓ scan-diff reports a skip moved onto a different t… 367ms
     ✓ scan-diff does not cancel a skip moved between am… 404ms
     ✓ scan-diff does not spend an unchanged duplicate t… 412ms
     ✓ scan-diff recognizes a renamed test file 429ms
     ✓ scan-diff recognizes a suite moved into a differe… 412ms
     ✓ scan-diff does not let unrelated additions hide a… 322ms
     ✓ scan-diff attributes deletion to its old test ins… 315ms
     ✓ scan-diff consumes each moved assertion once and … 338ms
     ✓ scan-diff does not match identical assertions fro… 394ms
     ✓ scan-diff does not match the same leaf test name … 354ms
     ✓ scan-diff does not match a same-named test with d… 365ms
     ✓ scan-diff does not match a same-named test with c… 342ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 325ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 341ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 336ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 345ms
     ✓ scan-diff ignores a removed comment in a test file 320ms
     ✓ scan-diff ignores an assertion moved within the file 307ms
     ✓ scan-diff still reports a removed assertion 389ms
     ✓ scan-diff reports an assertion re-added only outside the test file 423ms
     ✓ scan-diff finds an added pytest mark skip 443ms
     ✓ scan-diff finds an added unittest skip 359ms
     ✓ scan-diff finds an added bare skip call 333ms
     ✓ scan-diff ignores a quoted skip in a documentation file 322ms
     ✓ scan-diff ignores a marker literal in a non-test source file 368ms
     ✓ scan-diff ignores an assertion whose expectation changed 359ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 335ms
     ✓ scan-diff reports a deleted test file 375ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 820ms
     ✓ a title that already carries the marker is left alone 551ms
     ✓ with no open PR: pushes the marker commit and edits no title 553ms
     ✓ a re-run is deduped: no second marker commit 747ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 846ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 351ms
     ✓ --title-set skips gh entirely 579ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1076ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1955ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1069ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2107ms
     ✓ continues only the explicitly recorded target through the public merge command 1321ms
     ✓ fetches the unseen feature head before classifying the base 934ms
     ✓ fast forwards the feature before either base path is chosen 2035ms
     ✓ merges divergent feature tips without rebasing either side 1151ms
     ✓ continues the feature merge before starting a dev merge 1977ms
     ✓ publishes local code with a CI running head before bookkeeping 2010ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2909ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2132ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1381ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1205ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2428ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1030ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1405ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2055ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1123ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1036ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 681ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1029ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 464ms
     ✓ Path B once dev moved; --head checks a given commit 689ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 651ms
     ✓ --merge-docs merges dev when docs/ is behind 867ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 792ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1076ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 986ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 887ms
     ✓ --merge-docs skips an empty bkit:generate script 977ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 960ms
     ✓ --merge-docs never merges on dev itself 728ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 943ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1006ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 983ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1309ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 666ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1318ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1089ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1920ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1197ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1316ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1670ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1220ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1381ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 938ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 460ms
     ✓ exits 10 when the fetch fails 540ms
     ✓ refuses --merge-docs with --head, and an unknown --head 508ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1183ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 977ms
     ✓ sync writes --sentinel under a linked folder inside the repository 974ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 886ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1005ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1005ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 566ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 495ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2907ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 867ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 904ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1104ms
     ✓ a failed install stops ship (16) 931ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 991ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 823ms
     ✓ exits 10 when the fetch fails 649ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 443ms
     ✓ preserves unlanded file type changes in the shared landed comparison 422ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 942ms
     ✓ names only the file whose branch version never reached dev 945ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 924ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1123ms
     ✓ a path under a directory named : that dev never touched is not reported landed 509ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 352ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 467ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2116ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2161ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1930ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1869ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3894ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4310ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 621ms
     ✓ local: names unpushed dev as the cause when the branch carries it 665ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 776ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1500ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1579ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1155ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5042ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1601ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1183ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1037ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 755ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2486ms
     ✓ land removes the worktree when only the copied .env is untracked 1530ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1360ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1586ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2376ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1786ms
     ✓ landPr refuses a main-based PR without retrying 547ms
     ✓ landPr refuses when the PR base is unknown 533ms
     ✓ PR not open (closed): stops (17) at once, no retry 847ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 759ms
     ✓ --attempt names the merge round in a fix commit 644ms
     ✓ commits a rewritten and a deleted tracked file 663ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 544ms
     ✓ reports undeclared and runs nothing with no scripts 386ms
     ✓ reports undeclared and runs nothing with an empty script 436ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 524ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 659ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 446ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 586ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 543ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 645ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 679ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1290ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 333ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (271 tests) 251414ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 346ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1109ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 518ms
     ✓ writes no limits for a workflow with no ask point 329ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ openDecision gate ignores a Gate line below the header 302ms
     ✓ reads Test attempt from a tests pause 381ms
   ✓ bkit workflows fail (55)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1736ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 691ms
     ✓ writes no row when status.jsonl does not exist 420ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 377ms
     ✓ aborts a rebase only when one is in progress 694ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 589ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 688ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 391ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1337ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 430ms
     ✓ --max-exceeded says a handover is due without any sentinel 377ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 358ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 412ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 416ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 412ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 403ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 343ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 308ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 320ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 347ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 997ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1086ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 690ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 555ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 550ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 619ms
     ✓ skips an error file in the log folder that is a directory 579ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 654ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 624ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 757ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 319ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 549ms
     ✓ a debug run in SOAK mode always needs a handover 339ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 771ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5610ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 771ms
       ✓ counts subagents of an earlier chat the run's session rows name 660ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1304ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 673ms
       ✓ records no context block, and still closes, outside a Claude Code session 612ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1391ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 872ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 940ms
     ✓ records ending held and publish false on the workflow-done row 745ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 509ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 658ms
     ✓ an unwritable stats path is logged and never fails the close 640ms
     ✓ appends the completeness row before the workflow-done row 652ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 618ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 750ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 986ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 491ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 464ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 518ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 517ms
     ✓ --number without --outbox is a usage error 512ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 695ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 599ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 496ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1407ms
     ✓ --flush with nothing to record commits and pushes nothing 864ms
     ✓ --flush carries the named worktree's logs into the dev commit 1116ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1087ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1581ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1357ms
     ✓ closePr titles the PR by the record it carries 1438ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12909ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2208ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2699ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1662ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1597ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1516ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1482ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1439ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2161ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12390ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2104ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1665ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1454ms
     ✓ --push commits in the named worktree, not the checkout it runs from 772ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3518ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1707ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2867ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1560ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1228ms
     ✓ a close that landed releases the lock 1529ms
     ✓ removes the worktree before it releases the lock 1687ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1742ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1453ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 485ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 673ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 747ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1606ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1572ms
       ✓ a run closed by workflow-failed keeps no parked copy 1510ms
       ✓ a run closed by workflow-done keeps no parked copy 1442ms
       ✓ a FAILED run gets no row 1168ms
       ✓ a DONE run gets no row 1227ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1296ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 436ms
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 31013ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 414ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 313ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3200ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 695ms
     ✓ a genuinely new finding fails the gate 550ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 580ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 629ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 344ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 343ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 345ms
     ✓ --target=main refuses a change to an audit template's project section only 312ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 511ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2111ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 774ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 707ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 552ms
     ✓ numbers runs within the workflow's active run and per step 513ms
     ✓ a PASS test-run row records no failed tests 617ms
     ✓ preserves the formal result when local evidence capture is unavailable 847ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 704ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 562ms
     ✓ --since-pass-of skips failing runs and steps it does not name 875ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 614ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 409ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 406ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 427ms
     ✓ a failed importer search runs the whole check 420ms
     ✓ --changed-since=feature-base starts at the feature's start commit 479ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 363ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 439ms
   ✓ bkit tests red / green (53)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 391ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 517ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 435ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 395ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 531ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 439ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 558ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 337ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 897ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires the recorded local test artifact when capture is derived 323ms
     ✓ requires local evidence for the Build producer named by its clamp log 496ms
     ✓ finishes a CI round only with its own failed job count 344ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 328ms
     ✓ reports a failed commit with exit 8 without writing the row 393ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 328ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 444ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 437ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 412ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 758ms
     ✓ the gaps-remediate and holistic steps build the output too 949ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 614ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 637ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 638ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 398ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 673ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 831ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 503ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 561ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 483ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 668ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 678ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 701ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 577ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 712ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 369ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 742ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 317ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 320ms
 ✓ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (28 tests) 52719ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 701ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 832ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 851ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 1014ms
   ✓ bkit tests helper progress (2)
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 976ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1293ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1067ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 947ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 905ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 538ms
     ✓ runs the full gate for replayed debug code 772ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1181ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 814ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 852ms
     ✓ a push that fails without a server answer is returned once, never retried 692ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1110ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 765ms
     ✓ lands from a clone whose fetch refspec omits dev 977ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 31987ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 628ms
     ✓ a CI selection keeps the failed job names, capstone left out 338ms
     ✓ filters branch and PR discovery by configured workflow and exact head 385ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1097ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 827ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 862ms
     ✓ checks the named repository base and fails closed on missing evidence 353ms
     ✓ rejects MCP capstone jobs belonging to another run 361ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 416ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 305ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 466ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 695ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1152ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 483ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 321ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 471ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 491ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 579ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 574ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 678ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 595ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 404ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1231ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 363ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 407ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 328ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 365ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 354ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 355ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 342ms
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 19953ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 1481ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1490ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1533ms
     ✓ does not fall back through a malformed later success receipt 766ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 471ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 578ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 582ms
     ✓ a gate that has not finished leaves no failed receipt 412ms
     ✓ the restore step leaves another worktree's .failed file alone 375ms
     ✓ a pending attempt whose process is gone is not treated as running 1502ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1350ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 322ms
     ✓ does not record a committed tree 368ms
     ✓ records no proof for a failed gate or lighter gate 584ms
     ✓ requires integration proof when integration is declared 704ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1162ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 689ms
     ✓ counts files committed since --base 355ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 485ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 488ms
     ✓ runs the --fallback gate even when no file changed, as it did before 471ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 11600ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2676ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2042ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 706ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 463ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 846ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 337ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (127 tests) 3724ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 4698ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1322ms
     ✓ runGit names ENOBUFS when output passes the limit 619ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 562ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 978ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1253ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1561ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ never touches the main checkout and never pushes its local dev commits 813ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1022ms
     ✓ a refused dev push is logged, never fails the close 1198ms
     ✓ an unreachable remote is logged, never fails the close 360ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1361ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 815ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 715ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 662ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (19 tests) 567ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 717ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 342ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 318ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 335ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 374ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 320ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 366ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 428ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 391ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 415ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 330ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 313ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 310ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 360ms
     ✓ .husky/pre-push: a gate fails → no disk prune 362ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 358ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 726ms
     ✓ a stale register stops the push before any gate runs 353ms
     ✓ bkit check fails → the push stops before any gate runs 304ms
     ✓ the dependency audit runs before any gate, when its script is present 368ms
     ✓ no dependency-audit script → skipped, the gates still run 341ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 486ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 418ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 496ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 416ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 530ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 458ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 509ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 442ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 401ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 366ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 459ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 476ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1132ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1157ms
     ✓ base fetch fails → warns, gates run 1534ms
     ✓ dev push → no PR lookup 1182ms
     ✓ min push of a conflicting PR → blocked 1565ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3240ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3151ms
     ✓ malformed .mcp.json fails install instead of being overwritten 567ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2814ms
> [bkit] TRUNCATED HERE — 98 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 363ms
     ✓ refuses a code conflict and aborts the rebase on the spot 363ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 555ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 302ms
     ✓ produces byte-identical output to merge=union 682ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 455ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 694ms
     ✓ refuses a lockfile whose regenerate command fails 466ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 741ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 629ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 399ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 445ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 533ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 716ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 435ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 791ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1340ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 341ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 543ms
     ✓ --mode=abort pushes when the branch has no open PR 394ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 319ms
     ✓ --open-pr carries the MCP answer and skips gh 375ms
     ✓ --mode=abort on dev pushes plainly without probing 388ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 594ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 666ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1567ms
     ✓ skip-ci HEAD on the replay is refused 451ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1151ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 446ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 663ms
     ✓ a fetch that fails exits 10 303ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 358ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 409ms
     ✓ scan-diff attributes deletion to its old test ins… 345ms
     ✓ scan-diff consumes each moved assertion once and … 381ms
     ✓ scan-diff does not match identical assertions fro… 384ms
     ✓ scan-diff does not match the same leaf test name … 325ms
     ✓ scan-diff does not match a same-named test with d… 325ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 404ms
     ✓ scan-diff ignores a removed comment in a test file 335ms
     ✓ scan-diff ignores an assertion moved within the file 324ms
     ✓ scan-diff still reports a removed assertion 312ms
     ✓ scan-diff reports an assertion re-added only outside the test file 325ms
     ✓ scan-diff finds an added pytest mark skip 346ms
     ✓ scan-diff finds an added unittest skip 305ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 1616ms
     ✓ publishes local code with a CI running head before bookkeeping 1904ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3446ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2328ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1322ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1699ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1001ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1263ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1862ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1134ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1020ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 618ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 602ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 318ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1020ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1015ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 860ms
     ✓ --merge-docs skips an empty bkit:generate script 784ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 689ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 862ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1249ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 893ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1045ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1262ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 774ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 371ms
     ✓ exits 10 when the fetch fails 351ms
     ✓ refuses --merge-docs with --head, and an unknown --head 359ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 864ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 859ms
     ✓ sync writes --sentinel under a linked folder inside the repository 861ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 790ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 819ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 781ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 538ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 658ms
     ✓ a failed install stops ship (16) 578ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 605ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 631ms
     ✓ exits 10 when the fetch fails 634ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 403ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 3213ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2446ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1967ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 844ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3452ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 520ms
     ✓ reports undeclared and runs nothing with an empty script 480ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 661ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 753ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 490ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 3769ms
     ✓ vitest — with no report path the test file is left as it was 1525ms
     ✓ a run naming files of two kinds is refused as a usage error 645ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 738ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1053ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 527ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 730ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30901ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 421ms
   ✓ bkit workflows fail (55)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1096ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 412ms
     ✓ aborts a rebase only when one is in progress 477ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 379ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 440ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 792ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 874ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 849ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 388ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 360ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 361ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 405ms
     ✓ skips an error file in the log folder that is a directory 372ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 447ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 441ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 410ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 367ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 586ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3121ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 416ms
       ✓ counts subagents of an earlier chat the run's session rows name 408ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 775ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 404ms
       ✓ records no context block, and still closes, outside a Claude Code session 446ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 542ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 385ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 366ms
     ✓ records ending held and publish false on the workflow-done row 350ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 321ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 378ms
     ✓ an unwritable stats path is logged and never fails the close 331ms
     ✓ appends the completeness row before the workflow-done row 377ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 376ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 419ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 590ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 368ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 350ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 315ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 349ms
     ✓ --number without --outbox is a usage error 340ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 385ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 409ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 333ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1104ms
     ✓ --flush with nothing to record commits and pushes nothing 571ms
     ✓ --flush carries the named worktree's logs into the dev commit 1083ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1221ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2041ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1468ms
     ✓ closePr titles the PR by the record it carries 1354ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12922ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2242ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2303ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1415ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1365ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1581ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1547ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1398ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2012ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12211ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1478ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1464ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1052ms
     ✓ --push commits in the named worktree, not the checkout it runs from 554ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2760ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1454ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3267ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1811ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1320ms
     ✓ a close that landed releases the lock 2077ms
     ✓ removes the worktree before it releases the lock 1991ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 2202ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1809ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 658ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 311ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 915ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 313ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1918ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1752ms
       ✓ a run closed by workflow-failed keeps no parked copy 1791ms
       ✓ a run closed by workflow-done keeps no parked copy 2001ms
       ✓ a FAILED run gets no row 1595ms
       ✓ a DONE run gets no row 1228ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1005ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 463ms
> [bkit] TRUNCATED HERE — 842 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1443ms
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

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (92 tests) 4635ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 359ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2437ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 403ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1451ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (322 tests) 567ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1084ms
(node:21862) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (19 tests) 591ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 447ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 115ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 78ms
(node:23295) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:23295) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 108ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 402ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 333ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (52 tests | 3 skipped) 87ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 22ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 22ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 16ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts (28 tests) 63799ms
   ✓ tests lock through a consumer's wrapped gate (15)
     ✓ a wrapped gate that runs another wrapped gate runs the inner one unlocked, never waiting on itself 2376ms
     ✓ tests run --file appends no test-run row when it exits 81 on a held tests lock 1491ms
     ✓ tests changed exits 81 naming the holder when its wrapped gate gives up on the tests lock 1898ms
     ✓ tests changed with an unwritable lock dir exits 4 naming the path 1956ms
     ✓ tests run waits for a held tests lock and runs the gate once the holder finishes 2056ms
     ✓ a real lock wait through bkit tests run exits 81 and names the holder 2203ms
     ✓ tests run holds the tests lock for the whole gate, so a second tests run waits 2674ms
     ✓ tests red runs its test file without waiting for a held tests lock 2088ms
     ✓ tests run under CI=true never waits on a held tests lock 2076ms
     ✓ tests run under CI=1 never waits on a held tests lock 1113ms
     ✓ tests run with an unwritable lock dir exits 4 naming the path 934ms
     ✓ tests run exits 4 naming the queue folder when a regular file blocks it 1009ms
     ✓ tests run with --lock-wait-s=0 exits 81 at once against a held lock 1189ms
     ✓ a gate that itself exits 75 is a FAIL verdict, not a lock wait 1175ms
     ✓ the gate runs with BKIT_TEST_WORKERS and LOCAL_STACK_LOCK_OWNER_tests set, and a nested run --lock tests inside it does not wait 1573ms
   ✓ bkit tests helper progress (2)
     ✓ helper progress observes its exact live waiter and then running work 4445ms
     ✓ helper progress preserves duplicate-name uncertainty and unrelated lock owners 3963ms
   ✓ helper progress state protection (3)
     ✓ preserves unrelated files and expires damaged owned snapshots 1736ms
     ✓ observes a unique helper identity through the real changed-files gate 3635ms
     ✓ charges an unavailable queue observation before a later verified wait 2822ms
   ✓ bkit tests jump (3)
     ✓ tests jump moves a waiting run to the front of the tests line 3540ms
     ✓ tests jump refuses a run name no waiting run carries 2049ms
     ✓ tests jump refuses a run name two waiting runs share 639ms
   ✓ bkit tests helper progress through a symlinked checkout (1)
     ✓ helper progress credits a verified lock wait when checkout is passed through a symlink 5068ms
   ✓ test-span and test-run timing rows across workflow commands (4)
     ✓ records test-span lockWaitMs on an exit-75 give-up and testMs plus lockWaitMs on the retry 2200ms
     ✓ records test-span rows across tests changed, tests red, tests green, tests base and branches push while preserving push receipts 4762ms
     ✓ branches push records a test-span row when another IN_PROGRESS status log exists in the repo 1642ms
     ✓ tests base records a test-span row when another IN_PROGRESS status log exists in the repo 1488ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (282 tests) 49357ms
   ✓ closed workflow runs do not supply a slop base to the full gate 593ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 389ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2016ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1247ms
   ✓ Darwin helper clock identity (5)
     ✓ expires a persisted helper when the Darwin boot session changes 301ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 784ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 382ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 412ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 322ms
     ✓ a log under the outbox is named main-checkout relative in the record 315ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 777ms
     ✓ numbers runs within the workflow's active run and per step 689ms
     ✓ a PASS test-run row records no failed tests 713ms
     ✓ preserves the formal result when local evidence capture is unavailable 831ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 465ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 878ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 340ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 688ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 521ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1074ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 770ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 449ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 551ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 438ms
     ✓ a failed importer search runs the whole check 349ms
     ✓ --changed-since=feature-base starts at the feature's start commit 329ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 439ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 422ms
     ✓ only the required push gate records a receipt 347ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 412ms
   ✓ bkit tests red / green (53)
     ✓ a file that fails to load is a red of kind red-not-loaded 332ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 314ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 462ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 636ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 327ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 530ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 369ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 655ms
     ✓ takeover (8)
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 311ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 332ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 319ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 318ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 441ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 313ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 327ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 340ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 471ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 363ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 505ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 318ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 961ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 343ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 663ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 303ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 312ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 805ms

 Test Files  26 passed (26)
      Tests  2583 passed | 3 skipped (2586)
   Start at  08:19:56
   Duration  259.45s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797372819717-37724-8687bed3db51-P0HD7z/reports/vitest-67574.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797372819717-37724-8687bed3db51-P0HD7z/reports/node-39245.xml scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs
✔ format skips a changed symlink instead of failing on it (978.620334ms)
✔ format still fails a changed regular file prettier would rewrite (928.548042ms)
✔ passes the limit args to the node --test stage (948.200875ms)
✔ a changed workflow or prompt file runs the text ceiling test (153508.330041ms)
✔ a deleted tracked prompt file runs the text ceiling test (63.765792ms)
✔ a missing ceiling test file fails the named stage when a text path changed (51.153208ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (57.59625ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (54.819667ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (19.224875ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1286.798834ms)
✔ prose stage passes on a clean changed covered .md file (926.408166ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (632.108875ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (754.81175ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3196.840125ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1810.38425ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1714.343542ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.817541ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.698834ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.190083ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.622042ms)
  ✔ modelFamily gives one name per model across hosts (0.275833ms)
  ✔ versionAt is null before the first recorded version (0.12975ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (14.890917ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (58.356791ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.788875ms)
  ✔ a stored chat row without the split across runs is read again (2.495042ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (1.982083ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (3.086666ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (4.605875ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (3.731333ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (4.242958ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (3.046916ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.290375ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (14.546542ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (15.780875ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (12.814208ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (5.643209ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.179583ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.296458ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.564666ms)
  ✔ splitRuns keeps a close step written after the end row in its run (4.02825ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.384167ms)
  ✔ derives held from a workflow-done row ending held (0.088417ms)
  ✔ keeps a normal done run as done (0.087167ms)
  ✔ counts held runs in the workflow report (2.817334ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (18.835875ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (56.536542ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (2.968375ms)
  ✔ the plan shape report reads a group plan (2.695541ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.455125ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (52.706208ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.847292ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (443.896125ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.150209ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.690542ms)
  ✔ plan marker and fence regexes are the TS parser's (0.352166ms)
  ✔ buildFacts keys verify rounds by group (0.513291ms)
  ✔ buildFacts still reads an old subPlan run (0.393208ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (4.977875ms)
  ✔ planShape reads groups (1.219ms)
  ✔ planShape still reads an old sub-plan run (0.953667ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.242541ms)
  ✔ validateTotals accepts every row the scans wrote (0.680875ms)
  ✔ validateTotals refuses each kind of mismatched total (8.135291ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.803459ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.570125ms)
  ✔ a schema-2 chat row reads with context names (0.144584ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.641625ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.12875ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.120875ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.105625ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.282542ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.962375ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.601625ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.689208ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.331875ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.417333ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.142542ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.145667ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.50925ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.060291ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.223417ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.266167ms)
  ✔ run usage splits one chat by turn time (0.733333ms)
  ✔ agent instance records context at turn 10 (0.177917ms)
  ✔ plan reads count full and partial (0.574291ms)
  ✔ run row records owner waits and stops (2.029834ms)
  ✔ MARK_ROWS is the engine's (0.378708ms)
  ✔ report shows per-run tokens and owner waits (1.273667ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (12.600417ms)
  ✔ writableRows skips a chat or run row missing a summary (1.18175ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.004417ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.569333ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (24.060458ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (34.92175ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (87.171458ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (103.191417ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (18.062958ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.316916ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.408958ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.437917ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (0.886917ms)
✔ bkit-harvest (1177.490834ms)
ℹ tests 103
ℹ suites 0
ℹ pass 103
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 167139.95225

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797372819717-37724-8687bed3db51-P0HD7z/reports/bats-ZE1RVj tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 524 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 283 ms
ok 3 refresh drops a file deleted in the index from the build # in 247 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 353 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 155 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 115 ms
ok 7 an absent doc is built from the starter # in 83 ms
ok 8 a doc with one marker stops the run and is not written # in 79 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 89 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 84 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 86 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/branches.ts .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/commands/workflow/tests-changed.ts .bkit/core/engine/commands/workflow/tests-lock.integration.test.ts .bkit/core/engine/commands/workflow/tests.test.ts .bkit/core/engine/commands/workflow/tests.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/branches.js dist/commands/workflow/junit.js dist/commands/workflow/run-facts.js dist/commands/workflow/tests-base.js dist/commands/workflow/tests-changed.js dist/commands/workflow/tests.js dist/commands/workflow/time-split.js dist/commands/workflow/workflows.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2094 of 4058 lines (178 KB of 338 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
