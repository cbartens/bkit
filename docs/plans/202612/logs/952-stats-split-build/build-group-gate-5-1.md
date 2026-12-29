
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/junit.js dist/commands/workflow/run-facts.js dist/commands/workflow/time-split.js dist/commands/workflow/workflows.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs

[machine-lock] ⏳ bkit tests run bkit:gate:changed 952-stats-split-build build-group-gate-5 is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed 909-build-ignores-plan build-group-gate-1 — /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan (pid 83870, since 06:23:18), last run took 0m1s; bkit tests run bkit:gate:changed 907-fix-loops-drop build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/907-fix-loops-drop (pid 1887, since 06:13:14), last run took 0m1s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/junit.js dist/commands/workflow/run-facts.js dist/commands/workflow/time-split.js dist/commands/workflow/workflows.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 128352ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1468ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2720ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2317ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3066ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5400ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2463ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1352ms
     ✓ uses tested on a local formal row with no source discriminator 3308ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 5945ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4601ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5968ms
     ✓ diagnostic comparison runs each unchanged failed file once 1834ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1532ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 866ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1441ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1441ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2804ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1482ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5276ms
     ✓ does not attribute a later report generation to the original suite 2284ms
     ✓ compares distinct classes in one file with one runner invocation 2177ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4960ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1500ms
     ✓ keeps gate generations separate across resume and reused log retries 3349ms
     ✓ recognizes passing reports and custom logs by captured provenance 2054ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4352ms
     ✓ rejects source edits and unsafe generated output claims 7827ms
     ✓ invalidates passing observations when source or capture changes during comparison 5200ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 3279ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 791ms
     ✓ a failing file absent at the base commit is the branch's 417ms
     ✓ an undeclared bkit:test:file reads unknown 383ms
     ✓ a failed base install reads unknown and removes the worktree 418ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 585ms
     ✓ copies the worktreeCopy entries into the base checkout 609ms
     ✓ a base file run that writes no report reads unknown 615ms
     ✓ a passing CI run at the exact base sha settles none without a local run 373ms
     ✓ a CI run that cannot settle the base falls back to the local run 3387ms
     ✓ a pull_request-event CI run at the base sha does not settle none 642ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 618ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 641ms
     ✓ the base test run does not inherit the hooks-off git config 621ms
     ✓ adopt follows the run's runtimeWorktrees 1353ms
     ✓ worktreeInstall off reads unknown 324ms
     ✓ preserves pinned plain base numbers and nested-report case order 3125ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2683ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 6577ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3823ms
     ✓ refuses to overwrite a symlink target at --out 2776ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1717ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2980ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 82798ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19688ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2011ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2029ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1047ms
     ✓ node — with no report path the test file is left as it was 19084ms
     ✓ bats — with no report path the test file is left as it was 1671ms
     ✓ node — with no report path the test file is left as it was 1768ms
     ✓ vitest — with no report path the test file is left as it was 949ms
     ✓ a run naming files of two kinds is refused as a usage error 492ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 611ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 805ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 441ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 435ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 602ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 528ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30628ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 225530ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2039ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 70395ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 947ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 810ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 725ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1033ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1142ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1773ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 820ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 601ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 357ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 613ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 592ms
     ✓ design installs dependencies like build and debug 624ms
     ✓ plan installs dependencies like build and debug 615ms
     ✓ design stops on a failed install (5) 601ms
     ✓ plan stops on a failed install (5) 648ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 617ms
     ✓ tracks origin/feat/{fid} when only the remote has it 852ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 743ms
     ✓ reports a package manager that could not run (127) apart from a failed install 876ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2119ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2938ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2816ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2159ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2107ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2133ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2956ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2353ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1369ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1524ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1444ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1382ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1969ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2020ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1873ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2063ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2187ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2165ms
     ✓ build: a leftover in a path with a space is set aside 2224ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2042ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1916ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2549ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2436ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2184ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2001ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2142ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1273ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1508ms
     ✓ build: restoring a file over a fully saved directory succeeds 1303ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1128ms
     ✓ build: saves an ignored submodule commit alone 2307ms
     ✓ build: saves an ignored submodule commit beside a source edit 2269ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2747ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1945ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2131ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1123ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1092ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1271ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1194ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1543ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1410ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1314ms
     ✓ build: honors a stable excludes file with different case in the config 1286ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 879ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1300ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1374ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1359ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1245ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1297ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2071ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1342ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1299ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1038ms
     ✓ build: a submodule with a changed commit survives resume 2043ms
     ✓ build: a submodule with an inner edit survives resume 1823ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1575ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1685ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1397ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1473ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1673ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1235ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1211ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1100ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1399ms
     ✓ commits leftovers when a copy entry points outside the checkout 1065ms
     ✓ never commits the entries setup copies in from the main checkout 1006ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1026ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 516ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 501ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 546ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 575ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 595ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 591ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 734ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 860ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 977ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 447ms
     ✓ leaves a clean worktree's history alone 949ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1232ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1706ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1605ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1716ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2042ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1491ms
     ✓ does not mark a resumed worktree it did not create 714ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 527ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 400ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 304ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 428ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 793ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1095ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 622ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 228200ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 404ms
     ✓ rejects missing explicit and ambiguous existing branch selections 306ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 518ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 566ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 412ms
     ✓ a refused --continue carries git's own reason 509ms
     ✓ --file records nothing for a refused rebase 387ms
     ✓ refuses a code conflict and aborts the rebase on the spot 364ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 628ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 390ms
     ✓ produces byte-identical output to merge=union 853ms
     ✓ restores a trailing newline so the next append starts on its own line 531ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 548ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 756ms
     ✓ refuses a union that leaves a line which is not JSON 482ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 642ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 799ms
     ✓ refuses a lockfile whose regenerate command fails 508ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1006ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 906ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 853ms
     ✓ refuses and aborts when both sides changed the hand-written region 554ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 541ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 642ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 799ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 475ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 568ms
     ✓ refuses and aborts when a side deleted the install record 493ms
     ✓ refuses a conflicted doc the repo's script does not list 427ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 420ms
     ✓ removes a stale sentinel when the rebase succeeds 567ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 915ms
     ✓ resolves a conflict in each of two replayed commits across rounds 675ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 622ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 851ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 635ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 687ms
     ✓ refuses another feature's plan log and names the rule in the reason 428ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 414ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 651ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 570ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 418ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 653ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 474ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 632ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 424ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 569ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 579ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 724ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 871ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 367ms
       ✓ skips (12) with no anchor 353ms
       ✓ skips (12) when the base is unreachable in this clone 398ms
       ✓ skips (12) when nothing landed since the base 383ms
       ✓ runs (0) with the landed path count once dev moved 740ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 375ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 504ms
         ✓ compares with origin/dev when local dev is behind it 783ms
         ✓ names the ref it skipped on when local dev and origin/dev match 405ms
         ✓ errors (2) when --against is given as well 372ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 788ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 490ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 616ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1003ms
     ✓ runs exactly one git push 786ms
     ✓ --set-upstream records the upstream 605ms
     ✓ refuses with no branch checked out 418ms
     ✓ --mode=dev refuses a feature checkout 420ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 1058ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1679ms
     ✓ --require-ci pushes as-is when dev has not moved 800ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1158ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1596ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 447ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 668ms
     ✓ --mode=abort pushes when the branch has no open PR 643ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 486ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 389ms
     ✓ --open-pr carries the MCP answer and skips gh 553ms
     ✓ --mode=abort on dev pushes plainly without probing 534ms
     ✓ rejects an unknown mode 403ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1627ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 937ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1005ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2125ms
     ✓ skip-ci HEAD on the replay is refused 636ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1561ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2060ms
     ✓ a level local dev is a plain push, recording nothing extra 794ms
     ✓ a record with no commits pushes nothing 573ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 424ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 816ms
     ✓ a rewritten branch is refused, never forced 607ms
     ✓ refuses dev and main with exit 21 and pushes nothing 387ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 989ms
     ✓ refuses a detached HEAD (exit 5) 435ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 916ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 816ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 861ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1139ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 469ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1060ms
     ✓ an up-to-date branch is a no-op 635ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 941ms
     ✓ a fetch that fails exits 10 420ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 484ms
     ✓ scan-diff still reports a new skip when its test … 556ms
     ✓ scan-diff reports a skip moved onto a different t… 528ms
     ✓ scan-diff does not cancel a skip moved between am… 528ms
     ✓ scan-diff does not spend an unchanged duplicate t… 578ms
     ✓ scan-diff recognizes a renamed test file 535ms
     ✓ scan-diff recognizes a suite moved into a differe… 558ms
     ✓ scan-diff does not let unrelated additions hide a… 492ms
     ✓ scan-diff attributes deletion to its old test ins… 482ms
     ✓ scan-diff consumes each moved assertion once and … 478ms
     ✓ scan-diff does not match identical assertions fro… 561ms
     ✓ scan-diff does not match the same leaf test name … 521ms
     ✓ scan-diff does not match a same-named test with d… 505ms
     ✓ scan-diff does not match a same-named test with c… 503ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 496ms
     ✓ --paths with no match exits 1 447ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 359ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 654ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 638ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 436ms
     ✓ --marker reads a diff over 1 MiB 529ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 627ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 611ms
     ✓ scan-diff finds an added skip 550ms
     ✓ scan-diff ignores a skip predating the base 576ms
     ✓ scan-diff reports a disabled test with its line 666ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 650ms
     ✓ scan-diff ignores a removed comment in a test file 589ms
     ✓ scan-diff ignores an assertion moved within the file 495ms
     ✓ scan-diff still reports a removed assertion 588ms
     ✓ scan-diff reports an assertion re-added only outside the test file 712ms
     ✓ scan-diff finds an added pytest mark skip 659ms
     ✓ scan-diff finds an added unittest skip 536ms
     ✓ scan-diff finds an added bare skip call 537ms
     ✓ scan-diff ignores a quoted skip in a documentation file 552ms
     ✓ scan-diff ignores a marker literal in a non-test source file 532ms
     ✓ scan-diff ignores an assertion whose expectation changed 507ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 491ms
     ✓ scan-diff reports a deleted test file 533ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 393ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1042ms
     ✓ a title that already carries the marker is left alone 775ms
     ✓ with no open PR: pushes the marker commit and edits no title 809ms
     ✓ a re-run is deduped: no second marker commit 968ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1030ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 405ms
     ✓ --title-set skips gh entirely 704ms
     ✓ refuses dev and main (exit 21) 329ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1330ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2555ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1473ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2970ms
     ✓ continues only the explicitly recorded target through the public merge command 1962ms
     ✓ fetches the unseen feature head before classifying the base 1341ms
     ✓ fast forwards the feature before either base path is chosen 2650ms
     ✓ merges divergent feature tips without rebasing either side 1435ms
     ✓ continues the feature merge before starting a dev merge 2571ms
     ✓ publishes local code with a CI running head before bookkeeping 2948ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4259ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2753ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2035ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1511ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2959ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1463ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1775ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2046ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1457ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1278ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 672ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 698ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 512ms
     ✓ Path B once dev moved; --head checks a given commit 662ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 627ms
     ✓ --merge-docs merges dev when docs/ is behind 725ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 670ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1023ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1114ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 991ms
     ✓ --merge-docs skips an empty bkit:generate script 800ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 728ms
     ✓ --merge-docs never merges on dev itself 618ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 875ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 965ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 869ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 834ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 458ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1095ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1018ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1318ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 869ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1016ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1369ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1033ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1142ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 787ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 340ms
     ✓ exits 10 when the fetch fails 331ms
     ✓ refuses --merge-docs with --head, and an unknown --head 353ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 831ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 748ms
     ✓ sync writes --sentinel under a linked folder inside the repository 670ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 648ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 670ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 700ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 357ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 335ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2154ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 622ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 659ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 803ms
     ✓ a failed install stops ship (16) 676ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 712ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 766ms
     ✓ exits 10 when the fetch fails 579ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 391ms
     ✓ preserves unlanded file type changes in the shared landed comparison 410ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 798ms
     ✓ names only the file whose branch version never reached dev 751ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 665ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 794ms
     ✓ a path under a directory named : that dev never touched is not reported landed 337ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 326ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1397ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1356ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1444ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1612ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2797ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3316ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 509ms
     ✓ local: names unpushed dev as the cause when the branch carries it 608ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 583ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1161ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1190ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 850ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3697ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1141ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1018ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 875ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 538ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1517ms
     ✓ land removes the worktree when only the copied .env is untracked 1398ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1389ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1499ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2384ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1664ms
     ✓ landPr refuses a main-based PR without retrying 516ms
     ✓ landPr refuses when the PR base is unknown 479ms
     ✓ PR not open (closed): stops (17) at once, no retry 620ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 577ms
     ✓ --attempt names the merge round in a fix commit 570ms
     ✓ commits a rewritten and a deleted tracked file 616ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 538ms
     ✓ reports undeclared and runs nothing with no scripts 383ms
     ✓ reports undeclared and runs nothing with an empty script 361ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 473ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 534ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 355ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ an OPEN decision of an earlier run never resurfaces 323ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 520ms
   ✓ bkit workflows fail (55)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1533ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 431ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 516ms
     ✓ aborts a rebase only when one is in progress 524ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 435ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 564ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 330ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1021ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 304ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 334ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 402ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1090ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1123ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 521ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 510ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 500ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 555ms
     ✓ skips an error file in the log folder that is a directory 536ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 550ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 536ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 541ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 522ms
     ✓ a debug run in SOAK mode always needs a handover 364ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 764ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4372ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 566ms
       ✓ counts subagents of an earlier chat the run's session rows name 626ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1074ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 553ms
       ✓ records no context block, and still closes, outside a Claude Code session 578ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 870ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 593ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 642ms
     ✓ records ending held and publish false on the workflow-done row 655ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 429ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 555ms
     ✓ an unwritable stats path is logged and never fails the close 567ms
     ✓ appends the completeness row before the workflow-done row 596ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 562ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 649ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 916ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 555ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 517ms
   ✓ bkit workflows close — commit, outbox, comment (9)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 462ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 449ms
     ✓ --number without --outbox is a usage error 467ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 580ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 660ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 468ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1500ms
     ✓ --flush with nothing to record commits and pushes nothing 861ms
     ✓ --flush carries the named worktree's logs into the dev commit 1547ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2054ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2116ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1863ms
     ✓ closePr titles the PR by the record it carries 1947ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14036ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3180ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3133ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2052ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1892ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1991ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2036ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2316ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3023ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13140ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2099ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2113ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1269ms
     ✓ --push commits in the named worktree, not the checkout it runs from 632ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2783ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1300ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 2679ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1262ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 909ms
     ✓ a close that landed releases the lock 1220ms
     ✓ removes the worktree before it releases the lock 1293ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ closePr refuses when the PR base is unknown 1547ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1232ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 465ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 592ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 550ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1347ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1273ms
       ✓ a run closed by workflow-failed keeps no parked copy 1235ms
       ✓ a run closed by workflow-done keeps no parked copy 1302ms
       ✓ a FAILED run gets no row 1305ms
       ✓ a DONE run gets no row 1297ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1236ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 482ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 348ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 397ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 399ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 394ms
   ✓ bkit steps finish (33)
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 337ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 783ms
     ✓ the gaps-remediate and holistic steps build the output too 1072ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 769ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 916ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 749ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 626ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 712ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 844ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 549ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 546ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 456ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 664ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 557ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 569ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 558ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 751ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 430ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 802ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 316ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 303ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 41247ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 853ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 627ms
     ✓ a CI selection keeps the failed job names, capstone left out 316ms
     ✓ filters branch and PR discovery by configured workflow and exact head 359ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 847ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 394ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 494ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1032ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 527ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 325ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 420ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 406ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 528ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 531ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 598ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 593ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 375ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1140ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 337ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 413ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 340ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 343ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 362ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 375ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 357ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 460ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2174ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 874ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 717ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 577ms
     ✓ numbers runs within the workflow's active run and per step 578ms
     ✓ a PASS test-run row records no failed tests 605ms
     ✓ preserves the formal result when local evidence capture is unavailable 839ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 685ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 573ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1059ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 662ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 412ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 416ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 417ms
     ✓ a failed importer search runs the whole check 421ms
     ✓ --changed-since=feature-base starts at the feature's start commit 500ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 387ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 377ms
   ✓ bkit tests red / green (52)
     ✓ a file that fails to load is a red of kind red-not-loaded 326ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 302ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 434ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 595ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 682ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 352ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 397ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 376ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 440ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 437ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 547ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 301ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 467ms
     ✓ green: lists each gap kind, with the runner output 316ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 598ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 321ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 308ms
> [bkit] TRUNCATED HERE — 72 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 34338ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 465ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 482ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3311ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 884ms
     ✓ a genuinely new finding fails the gate 625ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 621ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 759ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 366ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 316ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 308ms
     ✓ --target=main refuses a change to an audit template's project section only 423ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1016ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1169ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 864ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 947ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 922ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 498ms
     ✓ runs the full gate for replayed debug code 734ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1193ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 737ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 785ms
     ✓ a push that fails without a server answer is returned once, never retried 734ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1181ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 808ms
     ✓ lands from a clone whose fetch refspec omits dev 739ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 30191ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 909ms
     ✓ counts files committed since --base 601ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 748ms
     ✓ runs nothing and exits 0 when no file changed 374ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 314ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 23341ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 2173ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2320ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 312ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 314ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 313ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2467ms
     ✓ does not fall back through a malformed later success receipt 1305ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 566ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 603ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 687ms
     ✓ a gate that has not finished leaves no failed receipt 454ms
     ✓ the restore step leaves another worktree's .failed file alone 392ms
     ✓ a pending attempt whose process is gone is not treated as running 1303ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1221ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 330ms
     ✓ does not record a committed tree 317ms
     ✓ records no proof for a failed gate or lighter gate 569ms
     ✓ requires integration proof when integration is declared 674ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1236ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (13 tests) 8672ms
   ✓ diagnostic case matching (1)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2128ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1506ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 569ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 479ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 634ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 313ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 5787ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 322ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 836ms
     ✓ a refused dev push is logged, never fails the close 801ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 1173ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 3113ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 3863ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1313ms
     ✓ runGit names ENOBUFS when output passes the limit 475ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 496ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 579ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 605ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 619ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 572ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (18 tests) 515ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 334ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
  - .cursor/hooks.json

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 310ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 305ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 473ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 339ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 300ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 338ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 383ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 489ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 370ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 306ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 327ms
     ✓ .husky/pre-push: a gate fails → no disk prune 328ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 334ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 327ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 442ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 374ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 410ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 381ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 464ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 493ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 469ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 437ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 373ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 373ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 445ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 467ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 972ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 341ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 327ms
     ✓ untrusted .envrc still prints the direnv allow line 378ms
     ✓ no .envrc → no direnv call 553ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1385ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1474ms
     ✓ base fetch fails → warns, gates run 1895ms
     ✓ dev push → no PR lookup 1385ms
     ✓ min push of a conflicting PR → blocked 1911ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2931ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2889ms
     ✓ malformed .mcp.json fails install instead of being overwritten 452ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2192ms
> [bkit] TRUNCATED HERE — 1079 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 197 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 3282ms
   ✓ runUninstall — bkit's own repository (3)
     ✓ leaves .bkit/templates/ and the payload links in a linked worktree of the package root 302ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2360ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1949ms
 ✓ .bkit/core/engine/commands/workflow/junit.test.ts (18 tests) 1048ms
stderr | .bkit/core/engine/ledgers/telemetry.test.ts > foldFrom — several ledger files > emits maxRowsWarning when rowCount exceeds MAX_ROWS_BEFORE_ROLLUP
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

stderr | .bkit/core/engine/ledgers/telemetry.test.ts > workflowTelemetry — per-workflow summary signals > emits grep-able [bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP WARNING when exceeded
[bkit-telemetry] MAX_ROWS_BEFORE_ROLLUP exceeded: 5001 rows > 5000.

 ✓ .bkit/core/engine/ledgers/telemetry.test.ts (322 tests) 869ms
(node:73313) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 724ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode and Antigravity and executes their /bin/bash -c fallback against a stub serena binary 380ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 737ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 576ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 289ms
(node:87368) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:87368) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (85 tests) 131ms
 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 189ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 42ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (21 tests) 37ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 97862ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20057ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 3715ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 4712ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 3121ms
     ✓ node — with no report path the test file is left as it was 21685ms
     ✓ bats — with no report path the test file is left as it was 2363ms
     ✓ node — with no report path the test file is left as it was 2208ms
     ✓ vitest — with no report path the test file is left as it was 1125ms
     ✓ a run naming files of two kinds is refused as a usage error 550ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 763ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1178ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 875ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 873ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 1237ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1653ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31739ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (19 tests) 18ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 31ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 12ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 249455ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 388ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 408ms
     ✓ a refused --continue carries git's own reason 362ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 541ms
     ✓ produces byte-identical output to merge=union 565ms
     ✓ restores a trailing newline so the next append starts on its own line 328ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 482ms
     ✓ refuses a union that leaves a line which is not JSON 337ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 431ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 628ms
     ✓ refuses a lockfile whose regenerate command fails 371ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 623ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 751ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 539ms
     ✓ refuses and aborts when both sides changed the hand-written region 332ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 405ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 468ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 608ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 351ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 422ms
     ✓ refuses and aborts when a side deleted the install record 362ms
     ✓ removes a stale sentinel when the rebase succeeds 377ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 513ms
     ✓ resolves a conflict in each of two replayed commits across rounds 479ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 460ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 667ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 521ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 533ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 376ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 370ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 370ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 370ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 346ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 340ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 395ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 457ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 415ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ compares with origin/dev when local dev is behind it 463ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 432ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 359ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 648ms
     ✓ runs exactly one git push 577ms
     ✓ --set-upstream records the upstream 304ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 590ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1014ms
     ✓ --require-ci pushes as-is when dev has not moved 430ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 730ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1028ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 482ms
     ✓ --mode=abort pushes when the branch has no open PR 345ms
     ✓ --open-pr carries the MCP answer and skips gh 327ms
     ✓ --mode=abort on dev pushes plainly without probing 318ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1082ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 551ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 685ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1511ms
     ✓ skip-ci HEAD on the replay is refused 447ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1022ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1471ms
     ✓ a level local dev is a plain push, recording nothing extra 526ms
     ✓ a record with no commits pushes nothing 376ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 606ms
     ✓ a rewritten branch is refused, never forced 387ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 632ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 514ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 500ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 486ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 662ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 620ms
     ✓ an up-to-date branch is a no-op 385ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 584ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 337ms
     ✓ scan-diff still reports a new skip when its test … 331ms
     ✓ scan-diff reports a skip moved onto a different t… 313ms
     ✓ scan-diff does not cancel a skip moved between am… 317ms
     ✓ scan-diff does not spend an unchanged duplicate t… 341ms
     ✓ scan-diff recognizes a renamed test file 326ms
     ✓ scan-diff recognizes a suite moved into a differe… 322ms
     ✓ scan-diff does not let unrelated additions hide a… 322ms
     ✓ scan-diff attributes deletion to its old test ins… 322ms
     ✓ scan-diff consumes each moved assertion once and … 345ms
     ✓ scan-diff does not match identical assertions fro… 320ms
     ✓ scan-diff does not match the same leaf test name … 325ms
     ✓ scan-diff does not match a same-named test with d… 334ms
     ✓ scan-diff does not match a same-named test with c… 364ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 353ms
     ✓ --paths with no match exits 1 308ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 405ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 365ms
     ✓ --marker reads a diff over 1 MiB 309ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 318ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 303ms
     ✓ scan-diff finds an added skip 325ms
     ✓ scan-diff reports a disabled test with its line 306ms
     ✓ scan-diff reports an assertion re-added only outside the test file 318ms
     ✓ scan-diff finds an added pytest mark skip 365ms
     ✓ scan-diff finds an added unittest skip 348ms
     ✓ scan-diff finds an added bare skip call 366ms
     ✓ scan-diff ignores a quoted skip in a documentation file 361ms
     ✓ scan-diff ignores a marker literal in a non-test source file 364ms
     ✓ scan-diff ignores an assertion whose expectation changed 347ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 330ms
     ✓ scan-diff reports a deleted test file 342ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 782ms
     ✓ a title that already carries the marker is left alone 485ms
     ✓ with no open PR: pushes the marker commit and edits no title 516ms
     ✓ a re-run is deduped: no second marker commit 730ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 867ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 365ms
     ✓ --title-set skips gh entirely 556ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 948ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1631ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 964ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2038ms
     ✓ continues only the explicitly recorded target through the public merge command 1363ms
     ✓ fetches the unseen feature head before classifying the base 1060ms
     ✓ fast forwards the feature before either base path is chosen 2830ms
     ✓ merges divergent feature tips without rebasing either side 2055ms
     ✓ continues the feature merge before starting a dev merge 2993ms
     ✓ publishes local code with a CI running head before bookkeeping 3131ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4100ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3146ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2667ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1963ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2910ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1412ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1816ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2677ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1657ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1659ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1096ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1138ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 571ms
     ✓ Path B once dev moved; --head checks a given commit 899ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 888ms
     ✓ --merge-docs merges dev when docs/ is behind 1024ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1015ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1397ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1379ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1251ms
     ✓ --merge-docs skips an empty bkit:generate script 1156ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 827ms
     ✓ --merge-docs never merges on dev itself 807ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1193ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1152ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1146ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1112ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 683ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1570ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1239ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1858ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1251ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1499ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1876ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1305ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1518ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1044ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 512ms
     ✓ exits 10 when the fetch fails 524ms
     ✓ refuses --merge-docs with --head, and an unknown --head 571ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1237ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1207ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1191ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1302ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1209ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1232ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 556ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 616ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2997ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 867ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 757ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 932ms
     ✓ a failed install stops ship (16) 803ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 863ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 850ms
     ✓ exits 10 when the fetch fails 941ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 736ms
     ✓ preserves unlanded file type changes in the shared landed comparison 747ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1570ms
     ✓ names only the file whose branch version never reached dev 1653ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1474ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1864ms
     ✓ a path under a directory named : that dev never touched is not reported landed 831ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 545ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 736ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3482ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3381ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2308ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2277ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5040ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6799ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1360ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1017ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 903ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1811ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1845ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1385ms
     ✓ uses tree entry equivalence for design and plan land cleanup 9044ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2970ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1733ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1316ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 828ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3456ms
     ✓ land removes the worktree when only the copied .env is untracked 3656ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2840ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3223ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4015ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3427ms
     ✓ landPr refuses a main-based PR without retrying 791ms
     ✓ landPr refuses when the PR base is unknown 739ms
     ✓ PR not open (closed): stops (17) at once, no retry 1100ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 1238ms
     ✓ --attempt names the merge round in a fix commit 1091ms
     ✓ commits a rewritten and a deleted tracked file 949ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 532ms
     ✓ reports undeclared and runs nothing with no scripts 409ms
     ✓ reports undeclared and runs nothing with an empty script 400ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 491ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 580ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 422ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 531ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 523ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 585ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 570ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1181ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 309ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (271 tests) 263605ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 733ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 337ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 445ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 393ms
       ✓ workflows start writes a session row with platform unknown when no host is found 384ms
       ✓ a run resumed in another host gets a second session row naming that host 598ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 322ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 331ms
   ✓ bkit workflows fail (55)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 963ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 361ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 373ms
     ✓ aborts a rebase only when one is in progress 387ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 319ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 436ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 715ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 757ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 681ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 344ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 319ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 315ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 316ms
     ✓ skips an error file in the log folder that is a directory 316ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 329ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 320ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 308ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 431ms
     ✓ workflows fail derives every closed-list cause and validates --cause 2467ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 341ms
       ✓ counts subagents of an earlier chat the run's session rows name 325ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 608ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 334ms
       ✓ records no context block, and still closes, outside a Claude Code session 338ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 327ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 348ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 545ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 401ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 366ms
     ✓ records ending held and publish false on the workflow-done row 343ms
     ✓ defaults the close row to ending done 340ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 338ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 335ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 340ms
     ✓ always writes the telemetry, whatever the runtime 316ms
     ✓ an unwritable stats path is logged and never fails the close 302ms
     ✓ appends the completeness row before the workflow-done row 345ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 337ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 337ms
     ✓ writes one completeness row per close 570ms
     ✓ leaves out the previous run's rows that share a second with this run's start 344ms
     ✓ still closes when the completeness check throws 365ms
     ✓ still closes when the completeness row write throws 347ms
     ✓ ship: run.pr, size of the squash commit, and coverage 400ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 635ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 389ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 367ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 432ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 423ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 444ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 388ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 408ms
     ✓ --record-step writes the close step's row before workflow-done 307ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 307ms
     ✓ --number without --outbox is a usage error 301ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 393ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 390ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 415ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 399ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 307ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 969ms
     ✓ --flush with nothing to record commits and pushes nothing 488ms
     ✓ --flush carries the named worktree's logs into the dev commit 951ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1284ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1557ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1302ms
     ✓ closePr titles the PR by the record it carries 1304ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12676ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2454ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2414ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1445ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1452ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1452ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1608ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1914ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3357ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13490ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2788ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2670ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3094ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2337ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2283ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2539ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2653ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2555ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2149ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2378ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2385ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3289ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3451ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3779ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2555ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2257ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3218ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2220ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2269ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 649ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 499ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 675ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 765ms
       ✓ --ref, no push → route stop, no message 473ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 809ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1942ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2160ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1654ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1792ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1447ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1474ms
     ✓ --push on dev never carries a row whose references name another feature 1768ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2447ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4580ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2405ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1156ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6312ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2125ms
     ✓ preserves unlanded file deletions and ledger additions on close 3982ms
     ✓ preserves dirty work and uncertain branch evidence during close 5946ms
     ✓ preserves a local feature ref changed after its cleanup proof 5630ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2092ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1449ms
     ✓ a close that landed releases the lock 1881ms
     ✓ removes the worktree before it releases the lock 1882ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3867ms
       ✓ a second refused close for one FID reuses the open ship-close PR 15496ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 5713ms
       ✓ closePr refuses when the PR base is unknown 3122ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2690ms
   ✓ bkit workflows promote (7)
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 446ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 487ms
     ✓ names the branch, not the remote-tracking ref, in each URL 414ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 935ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 463ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 430ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 373ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1528ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 554ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1428ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 557ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 519ms
     ✓ a second run's record does not let this FID's close commit 671ms
     ✓ record is present after workflows close and before the push 1203ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1398ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1368ms
       ✓ a run closed by workflow-failed keeps no parked copy 1362ms
       ✓ a run closed by workflow-done keeps no parked copy 1398ms
       ✓ a FAILED run gets no row 1381ms
       ✓ a DONE run gets no row 1227ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1919ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 540ms
     ✓ --plan is appended when the file exists and skipped when it does not 313ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 538ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1121ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 845ms
     ✓ puts each --line after the summary, in flag order 872ms
     ✓ --summary prints the file and keeps a copy in --outbox 829ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 860ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 457ms
     ✓ a resumed start with another session keeps the run's first link 569ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 417ms

 Test Files  23 passed (23)
      Tests  2223 passed (2223)
   Start at  06:48:04
   Duration  263.97s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797367307625-43241-d255d38abb85-v4kL5d/reports/vitest-74007.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797367307625-43241-d255d38abb85-v4kL5d/reports/node-87899.xml scripts/gate/bkit-gate-changed.test.mjs scripts/harvest/bkit-harvest.test.mjs
✔ format skips a changed symlink instead of failing on it (2318.691875ms)
✔ format still fails a changed regular file prettier would rewrite (1469.073709ms)
✔ passes the limit args to the node --test stage (1120.732583ms)
✔ a changed workflow or prompt file runs the text ceiling test (127703.633166ms)
✔ a deleted tracked prompt file runs the text ceiling test (83.940333ms)
✔ a missing ceiling test file fails the named stage when a text path changed (59.795459ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (74.748791ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (64.661208ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (24.877959ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1493.301333ms)
✔ prose stage passes on a clean changed covered .md file (1272.076459ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1011.257417ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1144.951ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4180.868125ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2049.536667ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1916.669542ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (10.033417ms)
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (1.048875ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.287792ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.696042ms)
  ✔ modelFamily gives one name per model across hosts (0.34ms)
  ✔ versionAt is null before the first recorded version (0.169ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (17.255542ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (172.25125ms)
  ✔ a second scan appends nothing when the chats are unchanged (9.83ms)
  ✔ a stored chat row without the split across runs is read again (13.592167ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (3.876167ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (14.3915ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.112333ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.626416ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (5.67175ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (3.381ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.252083ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (19.38425ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (19.420791ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (13.42975ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (10.774875ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.202417ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.335042ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.586458ms)
  ✔ splitRuns keeps a close step written after the end row in its run (5.224ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.329334ms)
  ✔ derives held from a workflow-done row ending held (0.086417ms)
  ✔ keeps a normal done run as done (0.084167ms)
  ✔ counts held runs in the workflow report (2.660334ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (19.362916ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (150.25325ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (3.324292ms)
  ✔ the plan shape report reads a group plan (1.610792ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.366417ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (73.474959ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.890917ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (773.655334ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.15725ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.746209ms)
  ✔ plan marker and fence regexes are the TS parser's (0.373791ms)
  ✔ buildFacts keys verify rounds by group (0.607ms)
  ✔ buildFacts still reads an old subPlan run (0.935875ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (2.0955ms)
  ✔ planShape reads groups (1.283917ms)
  ✔ planShape still reads an old sub-plan run (1.434584ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.720875ms)
  ✔ validateTotals accepts every row the scans wrote (7.177542ms)
  ✔ validateTotals refuses each kind of mismatched total (9.745125ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.70575ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.582792ms)
  ✔ a schema-2 chat row reads with context names (0.139375ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.512959ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.125375ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.124709ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.105334ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.264417ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.879708ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.493292ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.586417ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.176625ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (1.692667ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.765792ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.21525ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.565709ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.069125ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.284667ms)
  ✔ a chat that started a workflow with no issue still counts as running it (1.149166ms)
  ✔ run usage splits one chat by turn time (1.619875ms)
  ✔ agent instance records context at turn 10 (0.532875ms)
  ✔ plan reads count full and partial (3.056333ms)
  ✔ run row records owner waits and stops (3.64775ms)
  ✔ MARK_ROWS is the engine's (0.981041ms)
  ✔ report shows per-run tokens and owner waits (4.990916ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (31.498625ms)
  ✔ writableRows skips a chat or run row missing a summary (1.543792ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (1.01625ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.549958ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (28.433708ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (97.369459ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (227.618583ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (175.920709ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (32.189875ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.443ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.403375ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.456333ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.003416ms)
✔ bkit-harvest (2237.020083ms)
ℹ tests 103
ℹ suites 0
ℹ pass 103
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 146339.545917

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797367307625-43241-d255d38abb85-v4kL5d/reports/bats-Nuoupt tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..11
ok 1 refresh builds the register from the staged files, not HEAD or unstaged edits # in 633 ms
ok 2 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 402 ms
ok 3 refresh drops a file deleted in the index from the build # in 314 ms
ok 4 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 430 ms
ok 5 a run replaces the text between the markers and leaves the text outside them unchanged # in 195 ms
ok 6 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 138 ms
ok 7 an absent doc is built from the starter # in 100 ms
ok 8 a doc with one marker stops the run and is not written # in 100 ms
ok 9 a doc with the markers out of order stops the run and is not written # in 100 ms
ok 10 a hand-written doc without markers stops the run and is not written # in 95 ms
ok 11 a marker named inside a sentence is not taken for a marker line # in 109 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/junit.test.ts .bkit/core/engine/commands/workflow/junit.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/run-facts.ts .bkit/core/engine/commands/workflow/time-split.test.ts .bkit/core/engine/commands/workflow/time-split.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/commands/workflow/workflows.ts DETAILS.md dist/commands/workflow/junit.js dist/commands/workflow/run-facts.js dist/commands/workflow/time-split.js dist/commands/workflow/workflows.js docs/capabilities.md scripts/harvest/bkit-harvest.mjs scripts/harvest/bkit-harvest.test.mjs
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
> [bkit] TRUNCATED — kept 1883 of 3922 lines (158 KB of 325 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
