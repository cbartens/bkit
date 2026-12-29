
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/shared/chats.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/shared/chats.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 69479ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1348ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1973ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1192ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1551ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 2662ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1300ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 682ms
     ✓ uses tested on a local formal row with no source discriminator 1783ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3238ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3351ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 3807ms
     ✓ diagnostic comparison runs each unchanged failed file once 875ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 689ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 380ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 603ms
     ✓ cannot verify a comparison when the runner edits the tracked source 865ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1931ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 973ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3211ms
     ✓ does not attribute a later report generation to the original suite 1141ms
     ✓ compares distinct classes in one file with one runner invocation 1143ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2392ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 605ms
     ✓ keeps gate generations separate across resume and reused log retries 1402ms
     ✓ recognizes passing reports and custom logs by captured provenance 902ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2137ms
     ✓ rejects source edits and unsafe generated output claims 3633ms
     ✓ invalidates passing observations when source or capture changes during comparison 2528ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1337ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 382ms
     ✓ a CI run that cannot settle the base falls back to the local run 1686ms
     ✓ a pull_request-event CI run at the base sha does not settle none 341ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 326ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 329ms
     ✓ the base test run does not inherit the hooks-off git config 363ms
     ✓ adopt follows the run's runtimeWorktrees 739ms
     ✓ preserves pinned plain base numbers and nested-report case order 1738ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1384ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 3714ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2098ms
     ✓ refuses to overwrite a symlink target at --out 1487ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1081ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2214ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 87915ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19276ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2183ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2433ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1309ms
     ✓ node — with no report path the test file is left as it was 19842ms
     ✓ bats — with no report path the test file is left as it was 2504ms
     ✓ node — with no report path the test file is left as it was 2808ms
     ✓ vitest — with no report path the test file is left as it was 1349ms
     ✓ a run naming files of two kinds is refused as a usage error 630ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 862ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1012ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 598ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 543ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 954ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 725ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30883ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 186330ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2057ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 32569ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 578ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 465ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 450ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 615ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 831ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1035ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 496ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 397ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 443ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 434ms
     ✓ design installs dependencies like build and debug 408ms
     ✓ plan installs dependencies like build and debug 407ms
     ✓ design stops on a failed install (5) 410ms
     ✓ plan stops on a failed install (5) 393ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 385ms
     ✓ tracks origin/feat/{fid} when only the remote has it 466ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 415ms
     ✓ reports a package manager that could not run (127) apart from a failed install 451ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 856ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1404ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1636ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1071ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1038ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1023ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1369ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1177ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 814ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 984ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 908ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 915ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1215ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1210ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1126ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1232ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1217ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1148ms
     ✓ build: a leftover in a path with a space is set aside 1207ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1266ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1375ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1703ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1669ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1635ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1857ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2056ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1435ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1682ms
     ✓ build: restoring a file over a fully saved directory succeeds 1406ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1391ms
     ✓ build: saves an ignored submodule commit alone 2437ms
     ✓ build: saves an ignored submodule commit beside a source edit 2348ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2972ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2360ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2640ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1449ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1431ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1756ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1584ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1837ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1894ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1800ms
     ✓ build: honors a stable excludes file with different case in the config 1725ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1203ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1822ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1781ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1875ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1835ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1805ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2672ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1783ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2070ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1625ms
     ✓ build: a submodule with a changed commit survives resume 2956ms
     ✓ build: a submodule with an inner edit survives resume 2546ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1975ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2161ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1936ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1911ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2047ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 399ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1479ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1506ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1482ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1817ms
     ✓ commits leftovers when a copy entry points outside the checkout 1520ms
     ✓ never commits the entries setup copies in from the main checkout 1741ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1686ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 810ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 916ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 950ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1094ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1071ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1043ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1222ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1476ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1751ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 621ms
     ✓ leaves a clean worktree's history alone 1488ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1644ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2032ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1833ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1824ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2159ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2254ms
     ✓ does not mark a resumed worktree it did not create 806ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 679ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 493ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 359ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 507ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1223ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1505ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 808ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 200367ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 427ms
     ✓ rejects missing explicit and ambiguous existing branch selections 343ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 657ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 582ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 307ms
     ✓ a refused --continue carries git's own reason 362ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 481ms
     ✓ produces byte-identical output to merge=union 447ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 379ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 306ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 514ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 419ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 408ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 402ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 409ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 308ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 385ms
     ✓ resolves a conflict in each of two replayed commits across rounds 320ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 312ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 438ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 359ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 431ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 318ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 310ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 304ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 377ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 442ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 533ms
   ✓ branches anchor-stamp (19)
     ✓ re-stamping with a different base replaces the block instead of adding a second 540ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) when the base is unreachable in this clone 354ms
       ✓ skips (12) when nothing landed since the base 318ms
       ✓ runs (0) with the landed path count once dev moved 430ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 304ms
         ✓ compares with origin/dev when local dev is behind it 454ms
         ✓ names the ref it skipped on when local dev and origin/dev match 311ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 585ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 472ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 518ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 733ms
     ✓ runs exactly one git push 481ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 441ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 714ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 806ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1082ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 402ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 581ms
     ✓ --mode=abort pushes when the branch has no open PR 536ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 313ms
     ✓ --mode=abort on dev pushes plainly without probing 325ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 987ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 564ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 667ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1306ms
     ✓ skip-ci HEAD on the replay is refused 307ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 839ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1068ms
     ✓ a level local dev is a plain push, recording nothing extra 343ms
     ✓ a record with no commits pushes nothing 303ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 497ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 414ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 377ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 332ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 336ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 443ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 482ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 419ms
   ✓ branches scan-diff (41)
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 309ms
     ✓ scan-diff reports a disabled test with its line 321ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 598ms
     ✓ a title that already carries the marker is left alone 317ms
     ✓ with no open PR: pushes the marker commit and edits no title 394ms
     ✓ a re-run is deduped: no second marker commit 490ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 519ms
     ✓ --title-set skips gh entirely 350ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 693ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1326ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 760ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1504ms
     ✓ continues only the explicitly recorded target through the public merge command 961ms
     ✓ fetches the unseen feature head before classifying the base 680ms
     ✓ fast forwards the feature before either base path is chosen 1463ms
     ✓ merges divergent feature tips without rebasing either side 893ms
     ✓ continues the feature merge before starting a dev merge 1356ms
     ✓ publishes local code with a CI running head before bookkeeping 1522ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2631ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2035ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1478ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1060ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1816ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1261ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1447ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2067ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1397ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1250ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 864ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 932ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 474ms
     ✓ Path B once dev moved; --head checks a given commit 751ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 724ms
     ✓ --merge-docs merges dev when docs/ is behind 838ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 834ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1123ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1098ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1013ms
     ✓ --merge-docs skips an empty bkit:generate script 991ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 829ms
     ✓ --merge-docs never merges on dev itself 739ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1133ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1154ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1133ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1060ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 607ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1427ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1254ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1779ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1077ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1303ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1850ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1310ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1420ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 943ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 470ms
     ✓ exits 10 when the fetch fails 468ms
     ✓ refuses --merge-docs with --head, and an unknown --head 496ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1134ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1057ms
     ✓ sync writes --sentinel under a linked folder inside the repository 993ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1105ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1212ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1262ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 626ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 556ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3216ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1016ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 977ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1284ms
     ✓ a failed install stops ship (16) 1029ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1026ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 905ms
     ✓ exits 10 when the fetch fails 709ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 467ms
     ✓ preserves unlanded file type changes in the shared landed comparison 511ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1073ms
     ✓ names only the file whose branch version never reached dev 1030ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1067ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1172ms
     ✓ a path under a directory named : that dev never touched is not reported landed 522ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 307ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 565ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2047ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1988ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1869ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1835ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3608ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4391ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 778ms
     ✓ local: names unpushed dev as the cause when the branch carries it 873ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 914ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2453ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2017ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1463ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6140ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1832ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1435ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1438ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 770ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2296ms
     ✓ land removes the worktree when only the copied .env is untracked 1838ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2022ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1937ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3259ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2260ms
     ✓ landPr refuses a main-based PR without retrying 676ms
     ✓ landPr refuses when the PR base is unknown 644ms
     ✓ PR not open (closed): stops (17) at once, no retry 920ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1067ms
     ✓ --attempt names the merge round in a fix commit 847ms
     ✓ commits a rewritten and a deleted tracked file 847ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 730ms
     ✓ reports undeclared and runs nothing with no scripts 485ms
     ✓ reports undeclared and runs nothing with an empty script 527ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 620ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1049ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 497ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 727ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 673ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 706ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 749ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1772ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 322ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 385ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 212206ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 998ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 314ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 465ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 436ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 353ms
       ✓ workflows start writes a session row with platform unknown when no host is found 346ms
       ✓ a run resumed in another host gets a second session row naming that host 569ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 630ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 309ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 527ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 495ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 432ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 857ms
       ✓ counts subagents of an earlier chat the run's session rows name 356ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 511ms
       ✓ records no context block, and still closes, outside a Claude Code session 368ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 349ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 374ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 377ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 412ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 675ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 530ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 506ms
     ✓ records ending held and publish false on the workflow-done row 383ms
     ✓ defaults the close row to ending done 371ms
     ✓ writes one completeness row per close 585ms
     ✓ leaves out the previous run's rows that share a second with this run's start 362ms
     ✓ still closes when the completeness check throws 387ms
     ✓ still closes when the completeness row write throws 407ms
     ✓ ship: run.pr, size of the squash commit, and coverage 478ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 727ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 472ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 361ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 416ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 398ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 425ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 415ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 484ms
     ✓ --record-step writes the close step's row before workflow-done 385ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 345ms
     ✓ --number without --outbox is a usage error 338ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 327ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 774ms
     ✓ --flush with nothing to record commits and pushes nothing 362ms
     ✓ --flush carries the named worktree's logs into the dev commit 633ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 953ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1212ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1004ms
     ✓ closePr titles the PR by the record it carries 999ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12054ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1593ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1852ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1166ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1180ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1118ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1107ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1077ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1666ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11861ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1857ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1812ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2595ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1838ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1850ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2094ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1930ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2104ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1969ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2324ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2200ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3305ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3304ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3498ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2262ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2086ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2949ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2266ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2469ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 716ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 491ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 593ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 618ms
       ✓ --ref, no push → route stop, no message 401ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 768ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1844ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2372ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1727ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1919ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1588ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1603ms
     ✓ --push on dev never carries a row whose references name another feature 1533ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1519ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2705ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1313ms
     ✓ --push commits in the named worktree, not the checkout it runs from 674ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1698ms
     ✓ preserves unlanded file deletions and ledger additions on close 3213ms
     ✓ preserves dirty work and uncertain branch evidence during close 3053ms
     ✓ preserves a local feature ref changed after its cleanup proof 3385ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1848ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1363ms
     ✓ a close that landed releases the lock 1867ms
     ✓ removes the worktree before it releases the lock 2067ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2548ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13496ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3942ms
       ✓ closePr refuses when the PR base is unknown 1962ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1944ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 643ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 314ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 676ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 326ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1164ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 399ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 382ms
     ✓ a second run's record does not let this FID's close commit 418ms
     ✓ record is present after workflows close and before the push 934ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1780ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2013ms
       ✓ a run closed by workflow-failed keeps no parked copy 1801ms
       ✓ a run closed by workflow-done keeps no parked copy 1792ms
       ✓ a FAILED run gets no row 2061ms
       ✓ a DONE run gets no row 1692ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1619ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 329ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 371ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 367ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 665ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 549ms
     ✓ puts each --line after the summary, in flag order 567ms
     ✓ --summary prints the file and keeps a copy in --outbox 541ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 816ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 408ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 302ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 68884ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 1143ms
     ✓ refuses design, plan and build in place in the main checkout on feat/{fid} under --worktrees 318ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1432ms
     ✓ says so when the adopted worktree has no hooks directory 624ms
     ✓ does not report a ~ hooks directory that exists 491ms
     ✓ names no package install for a missing hooks directory outside the checkout 489ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 482ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 628ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 707ms
     ✓ debug in place on dev from a linked worktree records its own checkout 736ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 604ms
     ✓ a new run of the same FID rewrites startSha 922ms
     ✓ a resume of the same FID reuses the record 1025ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 1078ms
       ✓ drops a commit id that is not on the branch 1083ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 1021ms
       ✓ writes an empty commit list when the run has no run-commits row 1111ms
       ✓ ignores a row from before the open run started 1026ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1682ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1646ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1392ms
       ✓ ignores the row on origin/dev when the run there is closed 1544ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1682ms
         ✓ wins over the row on origin/dev, which is then not needed 1790ms
         ✓ wins over the row in the checkout's own log while the run is open 1588ms
         ✓ still drops a commit id that is not on the branch 1766ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1458ms
         ✓ is ignored when it was parked for another workflow 1518ms
         ✓ is removed once the record is rebuilt 1757ms
         ✓ is removed when the live record already stands for the open run 1271ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 687ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 681ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 874ms
     ✓ a stale record without a lock is replaced 879ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 917ms
     ✓ refuses inherited unpublished dev commits in every ship mode 2326ms
     ✓ names inherited commits and ship recovery in the refusal 529ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 639ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 662ms
     ✓ adopts in place when the session is already on the ship branch, even with --worktrees 410ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ ship resumes without fetching or rebasing, and copies the configured list 312ms
     ✓ narrates a copy entry that points outside the main checkout and skips it 308ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 645ms
       ✓ preserves staged-only mode during landed cleanup 649ms
       ✓ preserves staged-only type during landed cleanup 908ms
       ✓ preserves staged-only deletion during landed cleanup 657ms
       ✓ removes landed staged content when both index and working contents are on dev 733ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 759ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1299ms
         ✓ still refuses appended friction rows as uncommitted 727ms
         ✓ still refuses friction rows alone as uncommitted 855ms
         ✓ still refuses another dirty path as uncommitted 776ms
         ✓ still refuses an edited committed row as uncommitted 751ms
         ✓ still refuses a removed committed row as uncommitted 779ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 708ms
       ✓ deletes the proved local and remote branch at their landed tips 844ms
       ✓ retains the remote branch when origin refuses its conditional deletion 1058ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1488ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1251ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 926ms
       ✓ still refuses as not-landed when a branch file differs from local dev 810ms
       ✓ an unmarked worktree holding the branch blocks BOTH deletes and is named 324ms
       ✓ an unmarked worktree elsewhere holding the branch blocks the deletes too 354ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 633ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (281 tests) 62907ms
   ✓ closed workflow runs do not supply a slop base to the full gate 845ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 590ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3201ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1163ms
   ✓ Darwin helper clock identity (5)
     ✓ expires conservatively for unreadable Darwin identity "" 579ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 923ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 336ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 551ms
   ✓ bkit tests run --artifact (5)
     ✓ a log under the outbox is named main-checkout relative in the record 308ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 752ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 304ms
     ✓ numbers runs within the workflow's active run and per step 795ms
     ✓ tests run --file records the tested snapshot on its test-run row 337ms
     ✓ a FAIL test-run row records each failing case as file and name 328ms
     ✓ a PASS test-run row records no failed tests 840ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 561ms
     ✓ preserves the formal result when local evidence capture is unavailable 1003ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 531ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1090ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 433ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 303ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1102ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 696ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1063ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 769ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 492ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 497ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 542ms
     ✓ a deleted file that no file mentions passes and the log says so 610ms
     ✓ a failed importer search runs the whole check 531ms
     ✓ --changed-since=feature-base starts at the feature's start commit 594ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 484ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 765ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 375ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 361ms
     ✓ a failing required push gate leaves the failed marker 331ms
     ✓ uncommitted code blocks the receipt until it is committed 572ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 352ms
     ✓ only the required push gate records a receipt 455ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 737ms
   ✓ bkit tests red / green (52)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 317ms
     ✓ a file that fails to load is a red of kind red-not-loaded 338ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 400ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 514ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 994ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 376ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 584ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 398ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 802ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 362ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 363ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 545ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 352ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 477ms
       ✓ a resumed tests red skips a taken-over entry 381ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 724ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 695ms
     ✓ green: a passed-accepted test is already landed, not a gap 314ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 306ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 332ms
     ✓ green: --group audits only that group's tasks 304ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 408ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 507ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 521ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 484ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 689ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 353ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 567ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 352ms
     ✓ green: lists each gap kind, with the runner output 380ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 758ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 322ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 393ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 375ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 348ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 513ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 311ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 404ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 903ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 335ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 38685ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2529ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2141ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1639ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1414ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1746ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1423ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1282ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 754ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 1196ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 863ms
     ✓ the code step's refusal identifies the recorded red to restore 876ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1691ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 4914ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 6468ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2884ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 6862ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 53304ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1125ms
   ✓ preserves the requested event for selected-workflow verification 505ms
   ✓ requires selected other-workflow success at the exact pushed head 1666ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1076ms
     ✓ a CI selection keeps the failed job names, capstone left out 419ms
     ✓ filters branch and PR discovery by configured workflow and exact head 484ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1108ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1082ms
     ✓ validates normalized fallback evidence against the requested identity 409ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1092ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 991ms
     ✓ checks the named repository base and fails closed on missing evidence 406ms
     ✓ rejects MCP capstone jobs belonging to another run 381ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 389ms
     ✓ --fetch refreshes origin/<branch> before gating 438ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 395ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 315ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1090ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 348ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 548ms
     ✓ a failed re-trigger push names the cause in the log 344ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 726ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1249ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 807ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 373ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 498ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 465ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 643ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 706ms
     ✓ the probe namespace follows bkit.testing.ciCapstone 354ms
     ✓ CLI: verdict JSON, body scan, exit codes 476ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 1231ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 702ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 706ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 702ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 485ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 537ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1238ms
   ✓ bkit runs revalidate (7)
     ✓ --repo scopes every gh call (3)
       ✓ pr view, run list and the dev-protection lookups name the foreign repo 323ms
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1382ms
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 377ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 401ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 523ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 365ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 572ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1735ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 447ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 369ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 360ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 472ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 440ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 718ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 462ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 419ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 42593ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 532ms
     ✓ names each net-new and worsened finding in the log and the JSON 340ms
     ✓ fails on a net score rise with no net count change 342ms
     ✓ treats a net score at or below 0.001 as float noise 342ms
     ✓ passes when the change only resolves findings 307ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 318ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 328ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 353ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 312ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 431ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 321ms
     ✓ exits 4 on a dropped net field instead of silently passing 350ms
     ✓ exits 4 on no summary instead of silently passing 304ms
     ✓ exits 4 on output that is not JSON instead of silently passing 307ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 549ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5333ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4163ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1030ms
     ✓ a genuinely new finding fails the gate 787ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 738ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 770ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 1002ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1282ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 445ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 468ms
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 310ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 520ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 422ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 383ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 516ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 390ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 521ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 349ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 311ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 353ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 346ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 370ms
     ✓ --target=main refuses a change to an audit template's project section only 450ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 444ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 384ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 489ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 307ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 315ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 410ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 393ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 322ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 332ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 369ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 359ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 320ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 427ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 314ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 344ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 828ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 621ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 27120ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3409ms
     ✓ a foreign commit made mid-run never reaches the remote 3365ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3516ms
     ✓ push from a level local dev is a plain push 1577ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 3484ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2212ms
     ✓ two records on dev: each push selects its own FID's commits 3504ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1362ms
     ✓ close commit tree excludes foreign files 2247ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2442ms
 ✓ .bkit/core/engine/commands/land.test.ts (45 tests) 35605ms
   ✓ pushToDev (31)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1430ms
     ✓ runs code.ts through its declared gate in the built checkout 1243ms
     ✓ runs code.ts through its declared gate in the built checkout 1221ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1168ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1345ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1237ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1053ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1042ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 596ms
     ✓ runs the full gate for replayed debug code 787ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1484ms
     ✓ installs local dependencies against the built target tree 1329ms
     ✓ runs the configured frozen install even without root dependencies 961ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 905ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 985ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 1264ms
     ✓ never pushes local dev commits missing from origin/dev 984ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1775ms
     ✓ dev moved before every push: exhausted, nothing landed 2870ms
     ✓ any other refusal is returned, not retried 938ms
     ✓ pushToDev replays a commit range onto origin/dev 1349ms
     ✓ a replay retries on the new dev when dev moved 1844ms
     ✓ pushToDev log line names what it lands 1168ms
     ✓ runs no git hooks in the throwaway checkout, and says so 953ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 982ms
     ✓ a push that fails without a server answer is returned once, never retried 854ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1287ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1003ms
     ✓ lands from a clone whose fetch refspec omits dev 954ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 32536ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 361ms
   ✓ bkit decisions apply --by=owner and pending (11)
     ✓ --defer letters the options in the deferral row 398ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun false when an item stands beside the loop question 359ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 469ms
     ✓ recommends Decide when the last round changed no source 435ms
     ✓ recommends Try again when the last round made progress 429ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 314ms
     ✓ Try again is offered for every base verdict 573ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 625ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 349ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3559ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1719ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2333ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1556ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1763ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1027ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2167ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 568ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 339ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 19508ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 536ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 590ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 368ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 533ms
     ✓ completes missing subagent attribution before a real append 313ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 388ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2331ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 394ms
     ✓ resolves a pending ledger intent after its invocation is stale 412ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 335ms
     ✓ prepares afresh when nothing landed and a foreign row followed 374ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7016ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1089ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1495ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 446ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1346ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 31831ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 434ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 605ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 350ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 307ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 354ms
     ✓ commits a deleted literal file and a filename beginning with two dots 456ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 556ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 413ms
     ✓ --path records its commit on the run's record, like every other commit mode 517ms
     ✓ a recorded ledger commits only the rows the run appended 500ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 668ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 532ms
     ✓ commitBookkeeping refuses when a recorded path changed 305ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 385ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 412ms
     ✓ under --mode=commit counts the squashed paths as something to commit 607ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 317ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 350ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3142ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 487ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 323ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 330ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 493ms
     ✓ real ledger append refuses supplied attribution without changing bytes 429ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 765ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 15456ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 377ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 317ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1218ms
     ✓ refuses merged entry when current feature evidence cannot be read 351ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 574ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 329ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 349ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (42 tests) 20327ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 338ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 309ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 379ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 663ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 300ms
   ✓ tests changed (14)
     ✓ runs bkit:gate:changed with the changed files as its arguments 830ms
     ✓ counts files committed since --base 462ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 606ms
     ✓ runs nothing and exits 0 when no file changed 401ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 370ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 888ms
     ✓ runs the --fallback gate even when no file changed, as it did before 604ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 379ms
     ✓ exits 4 when the gate could not run 617ms
     ✓ changed-since exits 81 with the holder read from the status file 649ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 599ms
     ✓ exits 1 when the gate exits 75 and writes no status file 555ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1493ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1740ms
     ✓ lists a file the subagent committed after the last step-done commit 575ms
     ✓ lists the same file when it is left uncommitted 460ms
     ✓ leaves out a file only the previous step's own commit touched 569ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 541ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 751ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 816ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 815ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 817ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 14107ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 6801ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3702ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2668ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 925ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 9413ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 518ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 469ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 309ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1324ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 350ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 11265ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 416ms
     ✓ keeps each context's own section banner and drops every other context's 1000ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 534ms
   ✓ bkit context diff (10)
     ✓ diff from a group start covers only the group's commits 355ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 390ms
     ✓ --reset-log empties the step's clamp log before the record lands 577ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 474ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 752ms
     ✓ context diff without --base leaves out an unpushed local dev commit 344ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 6748ms
   ✓ workflow progress command wiring (12)
     ✓ progress resumes from saved run 302ms
     ✓ progress loop attempts and grants 828ms
     ✓ workflow progress command wiring progress specialized completion producers 3256ms
     ✓ workflow progress command wiring progress gate only completions 412ms
     ✓ progress excludes noncompletions 909ms
 ✓ .bkit/core/engine/commands/lib.test.ts (81 tests) 5758ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1343ms
     ✓ runGit names ENOBUFS when output passes the limit 755ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1011ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1011ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 5151ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 429ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 750ms
     ✓ challenge gate without --base sizes only the branch's own lines 350ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 6509ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 343ms
   ✓ bkit tasks takeover (28)
     ✓ a conflicting takeover allocation preserves the plan and status 357ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 473ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 432ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2371ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 904ms
     ✓ validates adapted legacy and fallback context through the same receipt path 422ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (128 tests) 5569ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1035ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1110ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1629ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (303 tests) 96589ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 443ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2625ms
     ✓ requires nonempty unfenced reviewer sections 358ms
   ✓ test-round completion evidence (7)
     ✓ requires the recorded local test artifact when capture is derived 337ms
     ✓ requires local evidence for the Build producer named by its clamp log 840ms
     ✓ finishes validated CI evidence rounds without local clamp records 324ms
     ✓ finishes a CI round only with its own failed job count 717ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 308ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 331ms
     ✓ reports a failed commit with exit 8 without writing the row 451ms
     ✓ a failed commit leaves no row staged in the index 316ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 354ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 405ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 527ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 374ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 492ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 314ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 354ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 460ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 348ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 378ms
     ✓ --derived-artifact (13)
       ✓ keeps derived text out of comment bodies and commit descriptions 333ms
     ✓ a true | false header field is true when any agent sets it true 363ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 383ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 426ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 622ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 557ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 530ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 775ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 498ms
     ✓ --post needs --number; without --post there is no tracker key 325ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 387ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 320ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 561ms
     ✓ writeStepRow refuses when a recorded path changed 627ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 338ms
     ✓ writeStepRow appends its commit sha to the record 533ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 611ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 318ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 762ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 435ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 630ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 305ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 840ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 566ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 477ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 767ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 495ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 301ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 374ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 380ms
     ✓ the tests step's finish passes its own group's and taken-over tests 513ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 334ms
     ✓ refuses a later code step that changes a BLOCKED change again 341ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 366ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 841ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 350ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 338ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 346ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 360ms
     ✓ the same contradicted finish run again adds no second task or row 408ms
     ✓ exit 11 adds a takeover while the owning task is open 331ms
     ✓ a mixed refusal names both tests and words the problem for each kind 388ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 354ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 317ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 560ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 450ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 903ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 562ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 305ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 400ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 503ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 616ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 427ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 673ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 333ms
     ✓ does not count an artifact the run found committed when it started 405ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 674ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 694ms
   ✓ bkit steps finish (28)
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 414ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1049ms
     ✓ the gaps-remediate and holistic steps build the output too 1954ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 434ms
     ✓ an empty bkit:generate script counts as undeclared 434ms
     ✓ a step that is not a code step never runs bkit:generate 411ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 938ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 933ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 985ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1002ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 956ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1025ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 635ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1035ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 758ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1101ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1180ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1975ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 709ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 917ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 587ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 823ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 778ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 675ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 626ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 978ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 795ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1169ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 415ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 322ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 464ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 350ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1135ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 866ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1188ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 811ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 655ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 831ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 474ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (93 tests) 5878ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 426ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2609ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 676ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 349ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1588ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 1991ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 305ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (98 tests) 1260ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1869ms
   ✓ bkit status resume (46)
     ✓ design: a completed step resumes at the next one 303ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 673ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 612ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 880ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 379ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 611ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 418ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 517ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (390 tests) 960ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 476ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/shared/chats.test.ts (38 tests) 629ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 110ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 77ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 256ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 72ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 70ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (16 tests) 52ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 66ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 37ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 15ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 9ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 22ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 10ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 5ms

 Test Files  53 passed (53)
   Affected  53 of 270 test files (related to 12 files)
      Tests  4435 passed (4435)
   Start at  01:54:54
   Duration  352.73s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797350093477-75121-3af480213597-2KZ4RS/reports/vitest-75367.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/compaction-parity.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/shared/chats.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation

stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/shared/chats.test.ts (38 tests) 779ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 351ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 84ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 65ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (44 tests) 62ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (93 tests) 5552ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 452ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2285ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 745ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 409ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (303 tests) 77846ms
   ✓ reviewer repair paths (11)
     ✓ accepts section suffixes and ignores commented completion sections 313ms
   ✓ interrupted reviewer reports (7)
     ✓ re-asks for missing and empty reviewer reports without writing status 304ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 2385ms
     ✓ requires nonempty unfenced reviewer sections 386ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 725ms
     ✓ finishes a CI round only with its own failed job count 351ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 315ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 330ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 328ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 336ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 377ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 309ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 307ms
     ✓ --derived-artifact (13)
       ✓ rejects overlapping artifact roles after attempt expansion 344ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 403ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 499ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 350ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 417ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 862ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 387ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 315ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 453ms
     ✓ writeStepRow refuses when a recorded path changed 591ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 326ms
     ✓ writeStepRow appends its commit sha to the record 916ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 514ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 477ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 392ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 545ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 791ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 589ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 668ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 632ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 328ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 316ms
     ✓ the tests step's finish passes its own group's and taken-over tests 491ms
     ✓ refuses a later code step that changes a BLOCKED change again 387ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 403ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 586ms
     ✓ the same contradicted finish run again adds no second task or row 365ms
     ✓ exit 11 adds a takeover while the owning task is open 425ms
     ✓ a mixed refusal names both tests and words the problem for each kind 386ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 319ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 613ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 393ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 463ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 437ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 306ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 355ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 455ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 465ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 416ms
     ✓ does not count an artifact the run found committed when it started 342ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ commits a package.json change outside bkit.workflows 316ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 553ms
   ✓ bkit steps finish (28)
     ✓ never counts the gap-count line 2 gaps: 0 `Fixable: true`, 2 `Fixable: false`., however it ends 378ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 709ms
     ✓ the gaps-remediate and holistic steps build the output too 1502ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 370ms
     ✓ an empty bkit:generate script counts as undeclared 361ms
     ✓ a step that is not a code step never runs bkit:generate 386ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 856ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 811ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 782ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 445ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 960ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 661ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 484ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 755ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 556ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 743ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 875ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1221ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 500ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 464ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 630ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 625ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 472ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 474ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 432ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 617ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 379ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1033ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 378ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 362ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 773ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 633ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 873ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 588ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 425ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 569ms
     ✓ steps finish reads bkit.autoCompactWindow from repo root when invoked from a subdirectory 400ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 204329ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 337ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1159ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 478ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 483ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 458ms
       ✓ workflows start writes a session row with platform unknown when no host is found 549ms
       ✓ a run resumed in another host gets a second session row naming that host 692ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 363ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 429ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 501ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 996ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 339ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 301ms
     ✓ aborts a rebase only when one is in progress 408ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 323ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 371ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 404ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 880ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 941ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 758ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 340ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 319ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 308ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 375ms
     ✓ skips an error file in the log folder that is a directory 402ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 407ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 330ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 332ms
   ✓ bkit workflows close (33)
     ✓ context peaks (8)
       ✓ records each agent type's peak from the closing Claude Code session 457ms
       ✓ counts subagents of an earlier chat the run's session rows name 488ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 459ms
       ✓ records no context block, and still closes, outside a Claude Code session 457ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 557ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 894ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 508ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 452ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 661ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 442ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 470ms
     ✓ records ending held and publish false on the workflow-done row 469ms
     ✓ defaults the close row to ending done 514ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 570ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 660ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 449ms
     ✓ always writes the telemetry, whatever the runtime 423ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 344ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 416ms
     ✓ an unwritable stats path is logged and never fails the close 403ms
     ✓ appends the completeness row before the workflow-done row 441ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 403ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 403ms
     ✓ writes one completeness row per close 905ms
     ✓ leaves out the previous run's rows that share a second with this run's start 423ms
     ✓ still closes when the completeness check throws 469ms
     ✓ still closes when the completeness row write throws 414ms
     ✓ ship: run.pr, size of the squash commit, and coverage 488ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 965ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 487ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 413ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 637ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 562ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 514ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 506ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 483ms
     ✓ --record-step writes the close step's row before workflow-done 350ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 395ms
     ✓ --number without --outbox is a usage error 358ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 465ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 642ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 519ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 523ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 405ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1292ms
     ✓ --flush with nothing to record commits and pushes nothing 654ms
     ✓ --flush carries the named worktree's logs into the dev commit 1692ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1645ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1590ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1865ms
     ✓ closePr titles the PR by the record it carries 1725ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13346ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2495ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2748ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1555ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1492ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1364ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1371ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1307ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1962ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12146ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1227ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1312ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1865ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1338ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1320ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1419ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1323ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1378ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1290ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1658ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1438ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2349ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2808ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2310ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1522ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1492ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2247ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1456ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1432ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 412ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 301ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 445ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 422ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 401ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1312ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1509ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1236ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1518ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1170ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1190ms
     ✓ --push on dev never carries a row whose references name another feature 1185ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1108ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2077ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1097ms
     ✓ --push commits in the named worktree, not the checkout it runs from 534ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1481ms
     ✓ preserves unlanded file deletions and ledger additions on close 2902ms
     ✓ preserves dirty work and uncertain branch evidence during close 3018ms
     ✓ preserves a local feature ref changed after its cleanup proof 3148ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1660ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1276ms
     ✓ a close that landed releases the lock 1692ms
     ✓ removes the worktree before it releases the lock 1651ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2110ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13060ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3414ms
       ✓ closePr refuses when the PR base is unknown 1576ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1259ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 421ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 453ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 675ms
     ✓ a second run's record does not let this FID's close commit 326ms
     ✓ record is present after workflows close and before the push 684ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1300ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1317ms
       ✓ a run closed by workflow-failed keeps no parked copy 1315ms
       ✓ a run closed by workflow-done keeps no parked copy 1270ms
       ✓ a FAILED run gets no row 1307ms
       ✓ a DONE run gets no row 1225ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1207ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 500ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 410ms
     ✓ puts each --line after the summary, in flag order 457ms
     ✓ --summary prints the file and keeps a copy in --outbox 457ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 474ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 326ms

 Test Files  9 passed (9)
      Tests  814 passed (814)
   Start at  02:00:48
   Duration  205.10s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797350093477-75121-3af480213597-2KZ4RS/reports/vitest-8443.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/compaction-advice.test.ts .bkit/core/engine/commands/workflow/compaction-advice.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/compaction-advice.js dist/commands/workflow/run-facts.js dist/commands/workflow/steps.js dist/shared/chats.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1240-chat-compaction-recommendation
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
