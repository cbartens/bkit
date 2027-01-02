
> @cbartens/bkit@6.4.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1303-show-owner-answer
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/repo.test.ts .bkit/core/engine/commands/workflow/repo.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/plans.js dist/commands/workflow/repo.js docs/capabilities.md docs/testing.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests --reporter=default --reporter=junit --reporter=json --outputFile.json=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-related-ZmjCme/related.json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/repo.test.ts .bkit/core/engine/commands/workflow/repo.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/plans.js dist/commands/workflow/repo.js docs/capabilities.md docs/testing.md

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1303-show-owner-answer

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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (110 tests) 126884ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1248ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1988ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 989ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2198ms
     ✓ continues only the explicitly recorded target through the public merge command 1565ms
     ✓ fetches the unseen feature head before classifying the base 1124ms
     ✓ fast forwards the feature before either base path is chosen 2326ms
     ✓ merges divergent feature tips without rebasing either side 1381ms
     ✓ continues the feature merge before starting a dev merge 2139ms
     ✓ publishes local code with a CI running head before bookkeeping 2422ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3171ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2100ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1453ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1105ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1810ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 987ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1077ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1781ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1114ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1020ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 640ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 604ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 312ms
     ✓ Path B once dev moved; --head checks a given commit 481ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 473ms
     ✓ --merge-docs merges dev when docs/ is behind 585ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 610ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 833ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 881ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 681ms
     ✓ --merge-docs skips an empty bkit:generate script 646ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 530ms
     ✓ --merge-docs never merges on dev itself 483ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 688ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 665ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 556ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 574ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 312ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 841ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 969ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1065ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 748ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 872ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1129ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 787ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 921ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 647ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 301ms
     ✓ exits 10 when the fetch fails 307ms
     ✓ refuses --merge-docs with --head, and an unknown --head 376ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 892ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 821ms
     ✓ sync writes --sentinel under a linked folder inside the repository 755ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 787ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 767ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 783ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 410ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 349ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2113ms
   ✓ branches sync-dev (9)
     ✓ fast-forwards local dev without checking it out 599ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 527ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 812ms
     ✓ a failed install stops ship (16) 755ms
     ✓ names the command that shows local-only dev commits, and pushes nothing 777ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 780ms
     ✓ exits 10 when the fetch fails 579ms
     ✓ emits localDev and keeps exit 16 when the install fails 808ms
     ✓ ahead: reports the counts and no git pull --rebase advice 474ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 399ms
     ✓ preserves unlanded file type changes in the shared landed comparison 370ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 785ms
     ✓ names only the file whose branch version never reached dev 829ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 815ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 800ms
     ✓ a path under a directory named : that dev never touched is not reported landed 355ms
   ✓ branches land (35)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 307ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1545ms
     ✓ a failed fetch after the landing keeps exit 0 and reports localDev unavailable: fetch-failed 1768ms
     ✓ fast-forwards local dev to the fetched origin/dev tip and emits localDev 2294ms
     ✓ a runtime that cannot push dev emits localDev not-applicable 1003ms
     ✓ a failed frozen install on the main checkout on dev keeps exit 0 and reports installed false 1673ms
     ✓ the landPr fallback on a runtime that pushes dev emits localDev 2282ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1810ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1660ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1726ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3490ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3898ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 634ms
     ✓ local: names unpushed dev as the cause when the branch carries it 739ms
     ✓ unpushedDevCause advises git log --oneline origin/dev..dev and manual level-up, not git push origin dev 731ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 781ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1655ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1533ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1216ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5217ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1600ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1608ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1360ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1204ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 720ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2323ms
     ✓ land removes the worktree when only the copied .env is untracked 1856ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1563ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1730ms
     ✓ a concurrent landing already moved local dev past this close: localDev is equal, no publish advice 2511ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1804ms
     ✓ landPr refuses a main-based PR without retrying 529ms
     ✓ landPr refuses when the PR base is unknown 526ms
     ✓ PR not open (closed): stops (17) at once, no retry 699ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (124 tests) 165185ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1673ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 11834ms
   ✓ bkit worktrees setup — mint (create) (27)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 846ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 737ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 645ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 810ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1011ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1571ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 743ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 570ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 327ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 579ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 563ms
     ✓ design installs dependencies like build and debug 587ms
     ✓ plan installs dependencies like build and debug 575ms
     ✓ design stops on a failed install (5) 571ms
     ✓ plan stops on a failed install (5) 582ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 554ms
     ✓ tracks origin/feat/{fid} when only the remote has it 798ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 544ms
     ✓ setup removes its own node_modules and repeats the install without CI when pnpm has no terminal 536ms
     ✓ setup exits 5 when the repeated install fails too 631ms
     ✓ an install with a time limit repeats once inside the same limit 5053ms
     ✓ reports a package manager that could not run (127) apart from a failed install 694ms
     ✓ an install does not repeat when the worktree has no node_modules 311ms
     ✓ setup does not repeat the install when node_modules is a link 537ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1213ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 2142ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 2124ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1500ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1293ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1455ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1903ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1485ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1041ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1196ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1055ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1137ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1694ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1748ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1583ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1695ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1512ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1547ms
     ✓ build: a leftover in a path with a space is set aside 1949ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1677ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1461ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1765ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1516ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1461ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1457ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1485ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1164ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1207ms
     ✓ build: restoring a file over a fully saved directory succeeds 1131ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1049ms
     ✓ build: saves an ignored submodule commit alone 2484ms
     ✓ build: saves an ignored submodule commit beside a source edit 2135ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2559ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1832ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1952ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1138ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1099ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1253ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1269ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1602ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1367ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1362ms
     ✓ build: honors a stable excludes file with different case in the config 1367ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1024ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1508ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1554ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1466ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1320ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1315ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1952ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1273ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1402ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1233ms
     ✓ build: a submodule with a changed commit survives resume 2182ms
     ✓ build: a submodule with an inner edit survives resume 1977ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1727ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1679ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1598ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1727ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1787ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 330ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1398ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1387ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1440ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1703ms
     ✓ commits leftovers when a copy entry points outside the checkout 1453ms
     ✓ never commits the entries setup copies in from the main checkout 1451ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1454ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 839ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 787ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 808ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 770ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 844ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 853ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1047ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1227ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1458ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 549ms
     ✓ leaves a clean worktree's history alone 1318ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1484ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1783ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1720ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1777ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1990ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1711ms
     ✓ does not mark a resumed worktree it did not create 781ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 762ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 654ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 446ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 746ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1144ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 648ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (112 tests) 201633ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1209ms
     ✓ install --claude does not write Serena or graphify examples 972ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 900ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 911ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 840ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 838ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2064ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2102ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2084ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 3396ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3306ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3341ms
     ✓ malformed .mcp.json fails install instead of being overwritten 635ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3124ms
     ✓ an adopted copy of every template survives upgrade and check 3117ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 3219ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2756ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 910ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 3763ms
   ✓ generated cloud setup docs through install, upgrade, check and uninstall (5)
     ✓ codex: gitignored at 0600, regenerated by upgrade, clean in check, removed 2509ms
     ✓ antigravity: gitignored at 0600, regenerated by upgrade, clean in check, removed 2259ms
     ✓ git ignores every keys file after install, and after an upgrade that adds the lines 2209ms
     ✓ a repo without the Antigravity host gets no Antigravity doc from install or upgrade 1555ms
     ✓ install and upgrade keep bkit.cloud.environments; a full uninstall removes it 1908ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 1512ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2391ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 3787ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2419ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2241ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4689ms
     ✓ branded script migration is idempotent and dry-run writes nothing 3749ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2376ms
     ✓ a dry-run hook and CI token migration writes nothing 1166ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2920ms
     ✓ a second check-name migration writes nothing 2670ms
     ✓ a dry-run check-name migration writes and moves nothing 1272ms
     ✓ a second Vale migration and a dry run write nothing 3461ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2542ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2185ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2592ms
   ✓ upgrade-render (12)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (7)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1850ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1817ms
       ✓ rejected override reported: upgrade names an override row whose model ID is not accepted, exit 0 1755ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1680ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1643ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1677ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1590ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1694ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2139ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2416ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2395ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1380ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 347ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 382ms
     ✓ passes -w when the consumer is a pnpm workspace root 374ms
     ✓ starts the package runner for the install and the re-exec 606ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 349ms
   ✓ bkit upgrade where it cannot run (7)
     ✓ without package.json it writes nothing, says what to run and exits 1 342ms
     ✓ without .git/HEAD it writes nothing, says what to run and exits 1 348ms
     ✓ without .bkit/version it writes nothing, says what to run and exits 1 364ms
     ✓ refuses before a self-bump 354ms
     ✓ refuses a dry run too 334ms
     ✓ upgrades an install whose version record is missing 792ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2522ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2897ms
     ✓ migrates legacy ownership without changing project text or core ownership 3569ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2539ms
     ✓ previews project document migration without mutating the checkout 1526ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2634ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1835ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1825ms
     ✓ install names the missing root lint-staged config under its own log prefix 1728ms
     ✓ check names the missing root lint-staged config under its own log prefix 1535ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1446ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1849ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1747ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1786ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1717ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3340ms
     ✓ upgrade names each retired entry it removed 1731ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1596ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3178ms
     ✓ upgrade over a contained settings file changes only the retired line 1690ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1368ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 2093ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 1999ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 3419ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 836ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2523ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 4870ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2069ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2007ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1994ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1906ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 6672ms
     ✓ area migration runs with no tracker and with adoption declined 3812ms
     ✓ customised local guides forms and project rules survive upgrade 1972ms
     ✓ resolved migration repeats with identical repository bytes 2815ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (288 tests) 219633ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 306ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1081ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 414ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 610ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 411ms
       ✓ workflows start writes a session row with platform unknown when no host is found 407ms
       ✓ a run resumed in another host gets a second session row naming that host 647ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 357ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 370ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 411ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 386ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1094ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 407ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 596ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2502ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 917ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 350ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 693ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1743ms
     ✓ waiting locates the feature build from main for ship and debug 774ms
     ✓ waiting exits 0 for a completed or failed run 314ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 526ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 478ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 763ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 336ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 372ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 653ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 346ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 525ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 381ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 408ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 475ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 453ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 464ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 460ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 348ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 1523ms
     ✓ --flush with nothing to record commits and pushes nothing 605ms
     ✓ --flush carries the named worktree's logs into the dev commit 1279ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1102ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1423ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1559ms
     ✓ closePr titles the PR by the record it carries 1443ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12809ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2404ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2735ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1530ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1482ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1436ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1681ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1844ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2670ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12447ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1430ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1566ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2159ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1560ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1464ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1665ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1603ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1674ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1337ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 2305ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 1340ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 1235ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 2425ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 1965ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 1534ms
     ✓ abort-mode --push on a feature branch emits localDev null 806ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1154ms
     ✓ --push commits in the named worktree, not the checkout it runs from 629ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3412ms
     ✓ a failed run's new handover gets one failure-handover row 1785ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 1235ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 366ms
     ✓ the push and the flush save the failure-handover row 3835ms
     ✓ a question-handover row carries the blob of its handover 452ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 432ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 728ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 703ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1389ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1357ms
       ✓ a run closed by workflow-failed keeps no parked copy 1372ms
       ✓ a run closed by workflow-done keeps no parked copy 1407ms
       ✓ a FAILED run gets no row 1425ms
       ✓ a DONE run gets no row 1399ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1386ms
   ✓ bkit workflows input (68)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 381ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 379ms
     ✓ a plan that quotes its own input heading keeps its whole section 456ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 382ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 1637ms
     ✓ the next input takes a ship handover that is only on origin/dev 330ms
     ✓ without a handover every input stays the same 804ms
     ✓ a build started again after a failed build gets the handover start moved aside 1124ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 1174ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 582ms
     ✓ a build input keeps the earlier plan section and picks its own handover 1238ms
     ✓ the plan check of an input that holds handovers (5)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
       ✓ takes no condition from a handover that repeats an owner decision 474ms
       ✓ takes no condition from a handover that leaves a code block open 472ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 694ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 689ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 360ms
     ✓ the next input takes the failed run's own handover from origin/dev 430ms
     ✓ the next input holds the handover that workflows handover recorded 1819ms
     ✓ the next input leaves out a handover that is a link out of the checkout 469ms
     ✓ the next input holds the handover of a run that failed before its start row 780ms
     ✓ the handover heading prints its row's time in one fixed form 692ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 1495ms
     ✓ the next input obeys no Git settings from the feature's log folder 761ms
     ✓ reads and writes only files of the checkout (26)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 909ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 379ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 729ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 892ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 337ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 305ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 323ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (360 tests) 107940ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 2118ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 737ms
     ✓ finishes a CI round only with its own failed job count 326ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 376ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 411ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 445ms
   ✓ bkit steps finish (35)
     ✓ a commit hook does not see the settings of bkit's own Git calls 517ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 384ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 597ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 372ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 408ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 540ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1654ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1170ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 3589ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 460ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 404ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 561ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1303ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1194ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1176ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 516ms
   ✓ bkit steps finish — a build code step makes the generated output current first (51)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 484ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 993ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes (8)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
       ✓ number/no-workflows 517ms
       ✓ number/with-workflows 512ms
     ✓ steps finish bounds generation and records timeout without committing 1177ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 861ms
     ✓ the gaps-remediate and holistic steps build the output too 1236ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 366ms
     ✓ a step that is not a code step never runs bkit:generate 378ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1057ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1084ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1066ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 450ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 845ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 519ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 454ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 389ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 529ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 437ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 485ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 446ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 423ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 436ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 915ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 354ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 367ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 351ms
   ✓ bkit steps finish — compaction advice (9)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 595ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 755ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 486ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 385ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 512ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 357ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 338ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (130 tests) 101028ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1341ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 357ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 427ms
     ✓ aborts a rebase only when one is in progress 490ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 417ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 385ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 459ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 515ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 358ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 496ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 318ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 816ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 961ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 951ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 466ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 465ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 445ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 451ms
     ✓ skips an error file in the log folder that is a directory 462ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 454ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 469ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 468ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 413ms
     ✓ a debug run in SOAK mode always needs a handover 332ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 626ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 700ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3600ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 455ms
       ✓ counts subagents of an earlier chat the run's session rows name 475ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 913ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 420ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1071ms
       ✓ records no context block, and still closes, outside a Claude Code session 435ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 428ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 677ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 502ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 466ms
     ✓ records ending held and publish false on the workflow-done row 451ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 372ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 414ms
     ✓ an unwritable stats path is logged and never fails the close 411ms
     ✓ appends the completeness row before the workflow-done row 477ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 431ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 462ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 683ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 435ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 391ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 932ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 336ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 429ms
     ✓ --number without --outbox is a usage error 378ms
   ✓ bkit workflows close --flush (ship) (23)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 1929ms
     ✓ a blocked local dev sync still exits 0 1795ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 2007ms
     ✓ the ship close posts its comment before the local dev install runs 2280ms
     ✓ the ship close removes the worktree and releases the lock after the local dev install 1738ms
     ✓ a ship close whose comment step fails still removes the worktree and the lock after the sync 1678ms
     ✓ the ship close's comment file outlives the worktree 1558ms
     ✓ starts the detached min disk clean-up after the close 1572ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3061ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1517ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1134ms
     ✓ a close that landed releases the lock 1523ms
     ✓ removes the worktree before it releases the lock 1356ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2198ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1917ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2329ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 3755ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1911ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1001ms
     ✓ uses tested on a local formal row with no source discriminator 2417ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2915ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4294ms
     ✓ diagnostic comparison runs each unchanged failed file once 1304ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 980ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 521ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 857ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1023ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1912ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 937ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3466ms
     ✓ does not attribute a later report generation to the original suite 1518ms
     ✓ compares distinct classes in one file with one runner invocation 1342ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 2954ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 785ms
     ✓ keeps gate generations separate across resume and reused log retries 1666ms
     ✓ recognizes passing reports and custom logs by captured provenance 916ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 496ms
     ✓ a failed base install reads unknown and removes the worktree 305ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 464ms
     ✓ copies the worktreeCopy entries into the base checkout 410ms
     ✓ a base file run that writes no report reads unknown 354ms
     ✓ a CI run that cannot settle the base falls back to the local run 1753ms
     ✓ a pull_request-event CI run at the base sha does not settle none 361ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 400ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 405ms
     ✓ the base test run does not inherit the hooks-off git config 387ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 342ms
     ✓ a refused --continue carries git's own reason 324ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 474ms
     ✓ produces byte-identical output to merge=union 555ms
     ✓ restores a trailing newline so the next append starts on its own line 354ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 403ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 394ms
     ✓ refuses a lockfile whose regenerate command fails 333ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 526ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 539ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 344ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 392ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 466ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 593ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 353ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 516ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 626ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1774ms
     ✓ skip-ci HEAD on the replay is refused 378ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1015ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not spend an unchanged duplicate t… 308ms
     ✓ scan-diff recognizes a suite moved into a differe… 306ms
     ✓ scan-diff does not match identical assertions fro… 319ms
     ✓ scan-diff does not match the same leaf test name … 328ms
     ✓ scan-diff does not match a same-named test with d… 315ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 367ms
     ✓ scan-diff ignores a removed comment in a test file 361ms
     ✓ scan-diff ignores an assertion moved within the file 363ms
     ✓ scan-diff still reports a removed assertion 355ms
     ✓ scan-diff reports an assertion re-added only outside the test file 367ms
     ✓ scan-diff finds an added pytest mark skip 391ms
     ✓ scan-diff finds an added unittest skip 352ms
     ✓ scan-diff finds an added bare skip call 352ms
     ✓ scan-diff ignores a quoted skip in a documentation file 356ms
     ✓ scan-diff ignores a marker literal in a non-test source file 358ms
     ✓ scan-diff ignores an assertion whose expectation changed 339ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 354ms
     ✓ scan-diff reports a deleted test file 356ms
   ✓ branches force-build (9)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ commits a rewritten and a deleted tracked file 468ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 384ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 356ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 409ms
   ✓ branches scan-diff --since-step (7)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1667ms
     ✓ vitest — with no report path the test file is left as it was 914ms
     ✓ a run naming files of two kinds is refused as a usage error 387ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 525ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 639ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 338ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 401ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30520ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (59 tests) 75451ms
   ✓ disabled candidate evidence selection (6)
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
[bkit-install] core: scripts/slop/bkit-slop-type-suppression.mjs left unchanged (the copy differs from the shipped version); merge the corrected .bkit/templates/scripts/slop/bkit-slop-type-suppression.mjs by hand to avoid false skip/focus findings in inert text
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy differs from the shipped version); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then waiting runs take the lock out of arrival order
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy never writes LOCAL_STACK_LOCK_STATUS_FILE); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then a lock wait that gives up reads as a gate failure (exit 1) instead of exit 81
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy has no LOCAL_STACK_LOCK_HOLD_S hold limit); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then a hung run holds the tests lock until someone stops it by hand
[bkit-install] core: scripts/ci/bkit-machine-lock.sh left unchanged (the copy writes no wait_ms= / held_ms= timings to the lock status file); merge .bkit/templates/scripts/ci/bkit-machine-lock.sh by hand, until then lock-wait and held-time durations stay 0 until merged
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-test-proof.md
[bkit-install] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-install] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-install] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .opencode/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 180 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-test-proof.toml
[bkit-install] write: .codex/agents/bkit-debug-abort-handover.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-diagnose.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-remediate.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-reproduce.toml
[bkit-install] write: .codex/agents/bkit-debug-failure-soak.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-1.toml
[bkit-install] write: .codex/agents/bkit-design-brainstorm-ideate-2.toml
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-utility-update-deferrals.toml
[bkit-install] write: .codex/agents/bkit-utility-update-documentation.toml
[bkit-install] write: .codex/agents/bkit-utility-update-failures.toml
[bkit-install] write: .codex/agents/bkit-utility-update-knowledge.toml
[bkit-install] write: .codex/agents/bkit-utility-update-roadmap.toml
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-test-proof.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-test-proof.md
[bkit-install] write: .cursor/agents/bkit-debug-abort-handover.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .cursor/agents/bkit-debug-failure-soak.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .cursor/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .cursor/agents/bkit-utility-update-documentation.md
[bkit-install] write: .cursor/agents/bkit-utility-update-failures.md
[bkit-install] write: .cursor/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .cursor/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 176 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-test-proof.md
[bkit-install] write: .claude/agents/bkit-debug-abort-handover.md
[bkit-install] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit-install] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit-install] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit-install] write: .claude/agents/bkit-debug-failure-soak.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit-install] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit-install] write: .claude/agents/bkit-utility-update-documentation.md
[bkit-install] write: .claude/agents/bkit-utility-update-failures.md
[bkit-install] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit-install] write: .claude/agents/bkit-utility-update-roadmap.md
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 248 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 442ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2222ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 875ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 753ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 367ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 376ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 553ms
     ✓ numbers runs within the workflow's active run and per step 570ms
     ✓ a PASS test-run row records no failed tests 574ms
     ✓ preserves the formal result when local evidence capture is unavailable 988ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 695ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 574ms
     ✓ --since-pass-of skips failing runs and steps it does not name 888ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 651ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 405ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 424ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 476ms
     ✓ a deleted file that no file mentions passes and the log says so 320ms
     ✓ a failed importer search runs the whole check 525ms
     ✓ --changed-since=feature-base starts at the feature's start commit 541ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 389ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 465ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 398ms
     ✓ a failing required push gate leaves the failed marker 454ms
     ✓ uncommitted code blocks the receipt until it is committed 799ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 474ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 328ms
     ✓ a file that fails to load is a red of kind red-not-loaded 303ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 302ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 441ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 633ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 685ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 334ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 332ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 435ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 514ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 477ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 587ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 336ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 556ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 366ms
     ✓ green: lists each gap kind, with the runner output 357ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 632ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 407ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 383ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 706ms
     ✓ a CI selection keeps the failed job names, capstone left out 366ms
     ✓ filters branch and PR discovery by configured workflow and exact head 424ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 947ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 915ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 727ms
     ✓ checks the named repository base and fails closed on missing evidence 318ms
     ✓ rejects MCP capstone jobs belonging to another run 309ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 337ms
     ✓ --fetch refreshes origin/<branch> before gating 343ms
     ✓ runs gate emits next, nextStep, and limitNext for merge, step-3, step-9, regenerate, ask, and failure across all exit codes 1463ms
     ✓ runs gate prints next ask for every used-up limit with mergeAsk false when ask is off or headless 2654ms
     ✓ --validated carry-forward (17) (6)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 494ms
     ✓ a failed re-trigger push names the cause in the log 312ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 639ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1036ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 460ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 427ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 431ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 535ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 572ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 699ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 686ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 363ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ runs revalidate exit 21 emits next and limitNext against ship.merge limit 372ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 405ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 375ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ ahead: reports the count and a manual step, keeps local commits 468ms
     ✓ divergent: reports both counts and never moves 743ms
     ✓ a failed fetch reports unavailable: fetch-failed 403ms
     ✓ an open close PR reports pending and fetches nothing 558ms
     ✓ not-applicable for a runtime that cannot push dev and for a clone without local dev 866ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ an edit to an unrelated file still fast-forwards and keeps the edit 663ms
     ✓ a staged change to an unrelated file still fast-forwards and keeps the index 717ms
     ✓ a failed frozen install keeps fast-forwarded and names the re-run 901ms
     ✓ an exception inside the sync reports unavailable: internal and does not throw 552ms
     ✓ the routine debug-on-dev wording counts the run's replayed commits 743ms
     ✓ the routine failure-handover wording for edited-files 686ms
     ✓ two concurrent syncs in one clone end level and never move dev backwards 1643ms
     ✓ an index lock in the main checkout logs git's own error text and reports blocked: git-refused 742ms
     ✓ an edit in the way logs git's error text with the file name and reports blocked: edited-files 703ms
     ✓ an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted 1276ms
     ✓ a folder replaced by a link keeps the link when the update changes a file of that folder 1034ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 903ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1043ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 805ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 838ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 834ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 468ms
     ✓ runs the full gate for replayed debug code 539ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 893ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 802ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 856ms
     ✓ a push that fails without a server answer is returned once, never retried 754ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1141ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 838ms
     ✓ lands from a clone whose fetch refspec omits dev 1108ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1249ms
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 43244ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 569ms
     ✓ names each net-new and worsened finding in the log and the JSON 413ms
     ✓ fails on a net score rise with no net count change 334ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 346ms
     ✓ treats a net score at or below 0.001 as float noise 334ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 356ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 403ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 410ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 396ms
     ✓ exits 4 on a dropped net field instead of silently passing 357ms
     ✓ exits 4 on no summary instead of silently passing 368ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4519ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1194ms
     ✓ a genuinely new finding fails the gate 877ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 830ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 796ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 474ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 465ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 365ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 509ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 33428ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2058ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2249ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2014ms
     ✓ does not fall back through a malformed later success receipt 1126ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 712ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 715ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 793ms
     ✓ a gate that has not finished leaves no failed receipt 516ms
     ✓ the restore step leaves another worktree's .failed file alone 467ms
     ✓ a pending attempt whose process is gone is not treated as running 1792ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1643ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 444ms
     ✓ does not record a committed tree 476ms
     ✓ records no proof for a failed gate or lighter gate 785ms
     ✓ requires integration proof when integration is declared 957ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1926ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (35 tests) 40731ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 485ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 665ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 519ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2384ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 775ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1152ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 3045ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2113ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2156ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5575ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4663ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1389ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4767ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2699ms
   ✓ only tests pause early on stuck or worse progress 2787ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 877ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3305ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2388ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 981ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1377ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 832ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2323ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1112ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1171ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1355ms
     ✓ counts files committed since --base 698ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1012ms
     ✓ runs nothing and exits 0 when no file changed 606ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 645ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1193ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (132 tests) 25267ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 3894ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 3695ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 616ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 469ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 4118ms
     ✓ counters progress raises on repeats during closing or unknown after round one 2447ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1555ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1786ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 876ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2400ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (23 tests) 45490ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1123ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2878ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2969ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ the posted plan summary comment holds no owner-answer command and no decision file path 673ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1458ms
     ✓ a third run moves run 2's files into build-run-2 780ms
     ✓ a name clash in build-run-n fails the start and moves nothing 668ms
     ✓ context brief --next returns group 1 after the move 1286ms
   ✓ plan ask settings real-CLI integration (8)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 2140ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 334ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 552ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 394ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2269ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 335ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 456ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 537ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2022ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 415ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ returns an explicit terminal reason for other merge refusals 352ms
   ✓ bkit prs merge ship retry next route (3)
     ✓ prs merge --ship-retry --file emits next and limitNext for merged, revalidate, integrate, ask, and failure 1080ms
     ✓ prs merge --ship-retry counts the pending attempt and allowance-granted rows against ship.merge 826ms
     ✓ prs merge --ship-retry prints reconcileRequired and gate-refusal on revalidate, and next null on exit 80 521ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 15625ms
   ✓ best effort comment friction (4)
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (172 tests) 14857ms
   ✓ buildSummary (67)
     ✓ a manager-approved guard fix that changed a must-block case gives FAIL 417ms
     ✓ a guard fix that names only a case file or the hook folder gives FAIL when a case went 1997ms
     ✓ a guard fix that names only a hook test no list knows gives FAIL when a line of it goes 366ms
     ✓ workflows summary keeps the guard FAIL after the build is started again 482ms
     ✓ workflows summary keeps the guard FAIL after debug is started again 404ms
     ✓ a newer owner answer to the same question ends the guard check of an earlier run 548ms
     ✓ an earlier manager answer whose reason alone names a guard file does not fail the next summary 316ms
     ✓ an owner answer to a different question with the same title keeps the guard check of an earlier run 394ms
     ✓ a guard fix approved before a restart is still checked when workflows start moved its question away 3484ms
     ✓ a guard fix that names the shell lexer gives FAIL when a case went 375ms
     ✓ an edit guard fix gives FAIL when a line of its test went 826ms
     ✓ a guard fix gives FAIL when a line of a host's hook command test went 1260ms
     ✓ a guard fix gives FAIL when only the plan task of the question names the guard file and a case went 518ms
     ✓ a guard fix that names a hook test without its folder gives FAIL when a case went 1151ms
     ✓ a guard fix that names a hook source no list names gives FAIL when a case went 1067ms
     ✓ the summary takes the guard files from the answer's row and not from the question's words 362ms
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 428ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 373ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1341ms
     ✓ runGit names ENOBUFS when output passes the limit 702ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 680ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ skips a symlinked run folder among the checkout's changed logs 434ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1167ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (120 tests) 9692ms
   ✓ waiting question labels (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 589ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1120ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 403ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (25 tests) 10191ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 472ms
     ✓ writes zero files (purely read-only — write-set assertion) 473ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 464ms
     ✓ reports opencode as absent when .opencode/ does not exist 472ms
> [bkit] TRUNCATED HERE — 91 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 462ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 828ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 305ms
     ✓ challenge gate without --base sizes only the branch's own lines 374ms
   ✓ bkit challenge merge — shared findings integration (18)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ takes owner/repo from gh when it answers 388ms
     ✓ counts commits behind origin/dev and the divergence age 347ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 502ms
   ✓ bkit repo info — where the wired tracker's issues live (12)
     ✓ prints nulls under github without a board, and for keys left unset 458ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 436ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1571ms
     ✓ a refused dev push is logged, never fails the close 1481ms
     ✓ an unreachable remote is logged, never fails the close 484ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 3696ms
   ✓ stepBase (7)
> [bkit] TRUNCATED HERE — 160 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (52 tests) 33105ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 452ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8303ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 373ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8249ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 328ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 421ms
> [bkit] TRUNCATED HERE — 390 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-build-test-proof.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-abort-handover.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-diagnose.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-remediate.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-reproduce.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-soak.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-1.md
[bkit-uninstall] write: .opencode/agents/bkit-design-brainstorm-ideate-2.md
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-deferrals.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-documentation.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-failures.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-knowledge.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-roadmap.md
[bkit-uninstall] write: .opencode/agents/bkit-utility-update-tracker.md
[bkit-uninstall] write: .opencode/agents/bkit-build-plan-gaps-remediate-raised.md
[bkit-uninstall] write: .opencode/agents/bkit-debug-failure-diagnose-raised.md
[bkit-uninstall] write: .opencode/commands/bkit-auto.md
[bkit-uninstall] write: .opencode/commands/bkit-build.md
> [bkit] TRUNCATED HERE — 84 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 522ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 305ms
     ✓ stops the step when the command crashed or was misused 498ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 3232ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3938ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1994ms
     ✓ a failed deferral keeps every item listed for the retry 3596ms
     ✓ the local landing deferral command runs as documented 3111ms
     ✓ CLI decision provenance survives persistence and resume 4270ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 173 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 189 lines omitted. Dropped content was NOT read.
[bkit-test] delete: docs/templates/bkit-audit-documentation.md
[bkit-test] delete: docs/templates/bkit-audit-duplication.md
[bkit-test] delete: docs/templates/bkit-audit-failures.md
[bkit-test] delete: docs/templates/bkit-audit-flakes.md
[bkit-test] delete: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
[bkit-test] core: docs/templates/bkit-audit-documentation.md
[bkit-test] core: docs/templates/bkit-audit-duplication.md
[bkit-test] core: docs/templates/bkit-audit-failures.md
[bkit-test] core: docs/templates/bkit-audit-flakes.md
[bkit-test] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 1129 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 335 lines omitted. Dropped content was NOT read.

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — cursor: generated cloud file .cursor/bkit-cloud.md > leaves .cursor/bkit-cloud.md untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — cursor: generated cloud file .cursor/.env.bkit-cloud > deletes .cursor/.env.bkit-cloud when the cursor host is uninstalled
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/mcp.json (file not found — nothing to do)
[bkit-uninstall-test] delete: .cursor/.env.bkit-cloud (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — cursor: generated cloud file .cursor/.env.bkit-cloud > dry-run reports the deletion but leaves the file on disk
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


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — cursor: generated cloud file .cursor/.env.bkit-cloud > leaves .cursor/.env.bkit-cloud untouched when cursor is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — cursor: generated cloud file .cursor/.env.bkit-cloud > leaves .cursor/.env.bkit-cloud untouched when cursor is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > deletes .codex/bkit-cloud.md when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/bkit-cloud.md (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/bkit-cloud.md > leaves .codex/bkit-cloud.md untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > deletes .codex/.env.bkit-cloud when the codex host is uninstalled
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] delete: .codex/.env.bkit-cloud (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .codex

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.codex/hooks.json                                | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-gateguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-readguard.cjs                  | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-guardrails.cjs                 | skip-absent            | file not found — nothing to do
.codex/rules/bkit.rules                          | skip-absent            | file not found — nothing to do
.codex/hooks/bkit-rules.cjs                      | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > leaves .codex/.env.bkit-cloud untouched when codex is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — codex: generated cloud file .codex/.env.bkit-cloud > leaves .codex/.env.bkit-cloud untouched when codex is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > deletes .agents/plugins/bkit/bkit-cloud.md when the antigravity host is uninstalled
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .agents/plugins/bkit/bkit-cloud.md (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .agents/plugins/bkit
[bkit-uninstall-test] prune empty dir: .agents/plugins
[bkit-uninstall-test] prune empty dir: .agents

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.agents/plugins/bkit/plugin.json                 | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks.json                  | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-gateguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-readguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-guardrails.cjs   | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-rules.cjs        | skip-absent            | file not found — nothing to do
GEMINI.md                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > leaves .agents/plugins/bkit/bkit-cloud.md untouched when antigravity is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/bkit-cloud.md > leaves .agents/plugins/bkit/bkit-cloud.md untouched when antigravity is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > deletes .agents/plugins/bkit/.env.bkit-cloud when the antigravity host is uninstalled
[bkit-uninstall-test] absent: .agents/plugins/bkit/plugin.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/plugins/bkit/hooks/bkit-rules.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: GEMINI.md (file not found — nothing to do)
[bkit-uninstall-test] delete: .agents/plugins/bkit/.env.bkit-cloud (generated cloud setup file)
[bkit-uninstall-test] prune empty dir: .agents/plugins/bkit
[bkit-uninstall-test] prune empty dir: .agents/plugins
[bkit-uninstall-test] prune empty dir: .agents

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > dry-run reports the deletion but leaves the file on disk
[bkit-uninstall-test] [dry-run] Decision table:
FILE                                             | DECISION               | REASON
-------------------------------------------------+------------------------+-----------------------------------------
.agents/plugins/bkit/plugin.json                 | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks.json                  | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-gateguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-readguard.cjs    | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-guardrails.cjs   | skip-absent            | file not found — nothing to do
.agents/plugins/bkit/hooks/bkit-rules.cjs        | skip-absent            | file not found — nothing to do
GEMINI.md                                        | skip-absent            | file not found — nothing to do


stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > leaves .agents/plugins/bkit/.env.bkit-cloud untouched when antigravity is NOT in the uninstall set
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

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — antigravity: generated cloud file .agents/plugins/bkit/.env.bkit-cloud > leaves .agents/plugins/bkit/.env.bkit-cloud untouched when antigravity is NOT in the uninstall set
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .codex/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/rules/bkit.rules (file not found — nothing to do)
[bkit-uninstall-test] absent: .codex/hooks/bkit-rules.cjs (file not found — nothing to do)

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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (120 tests) 1817ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 6698ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 542ms
     ✓ claude: agent-read file gets § All Agent-Read Files 349ms
     ✓ claude: files no agent reads get no authoring advisory 388ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 557ms
     ✓ cursor: agent-read file gets § All Agent-Read Files 354ms
     ✓ cursor: files no agent reads get no authoring advisory 407ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 546ms
     ✓ codex: agent-read file gets § All Agent-Read Files 340ms
     ✓ codex: files no agent reads get no authoring advisory 381ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 618ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 382ms
     ✓ opencode: files no agent reads get no authoring advisory 415ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1186ms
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

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 539ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 417ms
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

stdout | .bkit/core/engine/checks/after/tools.test.ts > detectProjectDocs > does not advise bkit upgrade for a default doc that sync leaves to an indexed equivalent
[bkit-install] skip: docs/security.md — .agents/docs.md already lists engineering/security.md for this topic, so no row was added. Add a row by hand if both documents matter.

 ✓ .bkit/core/engine/checks/after/tools.test.ts (65 tests) 277ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (39 tests) 218ms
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

 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 203ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1418ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (319 tests) 349ms
 ✓ .bkit/core/engine/checks/before/repo.test.ts (32 tests) 114ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 165ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (254 tests) 140ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 81ms
(node:257) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:257) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (90 tests) 121ms
 ✓ .bkit/core/engine/audits/templates/template-shape.test.ts (14 tests) 72ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 28ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 39ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 18ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 148001ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 372ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 345ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 402ms
     ✓ .husky/pre-push: empty stdin → gates still run 405ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 361ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 462ms
     ✓ tag delete alongside that tag → still skipped 410ms
     ✓ tag on a commit no origin branch holds → gates run 615ms
     ✓ tag pushed with a branch → gates run 699ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 341ms
     ✓ release branch and a tag, both already tested → still skipped 379ms
     ✓ branch with files no origin dev / main tip has → gates run 619ms
     ✓ dev push with the files origin/dev already has → gates run 599ms
     ✓ main push with the files origin/main already has → gates run 602ms
     ✓ no origin dev / main ref fetched → a branch push gates 620ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 546ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 544ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 867ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 704ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 970ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 748ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1129ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1036ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 682ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 685ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 742ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 733ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 776ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 772ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 1252ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1184ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 862ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 878ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 466ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 362ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 432ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 557ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 542ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 500ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 383ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 367ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 360ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 433ms
     ✓ .husky/pre-push: a gate fails → no disk prune 441ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 455ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 423ms
     ✓ a stale register stops the push before any gate runs 403ms
     ✓ bkit check fails → the push stops before any gate runs 364ms
     ✓ the dependency audit runs before any gate, when its script is present 440ms
     ✓ no dependency-audit script → skipped, the gates still run 371ms
     ✓ no register script → skipped, the gates still run 387ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 637ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 515ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 605ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 552ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 677ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 566ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 691ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 570ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 510ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 450ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 596ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 655ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 514ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 790ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 3137ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 3152ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 1909ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2698ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1388ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 1408ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1523ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1555ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1884ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1817ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1942ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1521ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1700ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1852ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1676ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1647ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1691ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1568ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 1520ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 2451ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 2554ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 1504ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 2845ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 1340ms
     ✓ .husky/pre-push: a code file in the push → the full gate 1500ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 1560ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 1570ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 1842ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 1841ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 1992ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 1558ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 1722ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 1918ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 1641ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 1542ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 1672ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 1560ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 1649ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1368ms
     ✓ .husky/pre-push: a code push still runs them 1345ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 1765ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 1281ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 737ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 320ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 310ms
     ✓ untrusted .envrc still prints the direnv allow line 324ms
     ✓ no .envrc → no direnv call 554ms
     ✓ direnv not on PATH → gates run, no warning 743ms
     ✓ CI set → no direnv call 488ms
     ✓ delete-only push through direnv exec → exit 0, no gate 381ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 797ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 784ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 725ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 1259ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 1524ms
     ✓ open PR that merges cleanly → gates run, no message 1568ms
     ✓ no open PR → no fetch, gates run 1415ms
     ✓ gh not on PATH → warns, gates run 1122ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1155ms
     ✓ base fetch fails → warns, gates run 1570ms
     ✓ dev push → no PR lookup 1128ms
     ✓ min push of a conflicting PR → blocked 1538ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1439ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 1986ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 1632ms
     ✓ fork PR with the same head branch name → ignored, gates run 1509ms
     ✓ shallow clone → no base fetch, warns, gates run 1556ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1263ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1274ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 1510ms

 Test Files  26 passed (26)
      Tests  2165 passed (2165)
   Start at  04:37:54
   Duration  148.41s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798828067325-45084-7b88b046cd70-cNwRTK/reports/vitest-48606.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798828067325-45084-7b88b046cd70-cNwRTK/reports/node-46326.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (124.444ms)
✔ changed gate executes selected checks and propagates failures (2097.152542ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (446.680541ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (100.631667ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (75.872333ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (236.508292ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (138.381917ms)
✔ format skips a changed symlink instead of failing on it (869.260916ms)
✔ format still fails a changed regular file prettier would rewrite (1006.222959ms)
✔ passes the limit args to the node --test stage (1434.431541ms)
✔ a changed workflow or prompt file runs the text ceiling test (133058.932583ms)
✔ a changed or deleted rules master runs the text ceiling test (124.176666ms)
✔ a deleted tracked prompt file runs the text ceiling test (95.294042ms)
✔ a missing ceiling test file fails the named stage when a text path changed (74.410834ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (92.873667ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (98.38225ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (52.924166ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1595.184708ms)
✔ prose stage passes on a clean changed covered .md file (1409.695833ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1122.116667ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1328.998291ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4390.943458ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2173.853ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2182.715ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.010834ms)
✔ every failing stage writes a JUnit case (3367.928917ms)
✔ the template gate writes a JUnit case for a failing stage without a report (979.469584ms)
✔ both gates stay green with a folder named like a report in the report folder (561.894041ms)
✔ the gate ends with an error when git's list of tracked files is cut (502.35025ms)
✔ the gate ends with an error when git's list of deleted ceiling files is cut (485.778917ms)
✔ the gate fails its named stage when git grep's list of tests is cut (642.364209ms)
✔ the template gate fails its named stage when git grep's list of tests is cut (266.87275ms)
✔ a test reported by related is left out of named (1059.083916ms)
✔ the gate leaves out only what a passing related run reported (4279.834958ms)
✔ the template gate leaves out only what a passing related run reported (2069.407417ms)
✔ the template gate keeps the reporters the project configures (1153.465542ms)
✔ both gates run a file again that one of its projects has not run (2787.06275ms)
✔ both gates leave a file out only when every project passed it (7117.238625ms)
ℹ tests 38
ℹ suites 0
ℹ pass 38
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 179800.7985

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798828067325-45084-7b88b046cd70-cNwRTK/reports/bats-BIzAlV tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..16
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 804 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 975 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 501 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 532 ms
ok 5 refresh replaces a damaged saved graph with the one it built, so the next check starts from it # in 507 ms
ok 6 refresh drops a file deleted in the index from the build # in 393 ms
ok 7 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 540 ms
ok 8 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 326 ms
ok 9 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 418 ms
ok 10 a run replaces the text between the markers and leaves the text outside them unchanged # in 263 ms
ok 11 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 183 ms
ok 12 an absent doc is built from the starter # in 144 ms
ok 13 a doc with one marker stops the run and is not written # in 135 ms
ok 14 a doc with the markers out of order stops the run and is not written # in 139 ms
ok 15 a hand-written doc without markers stops the run and is not written # in 137 ms
ok 16 a marker named inside a sentence is not taken for a marker line # in 137 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/repo.test.ts .bkit/core/engine/commands/workflow/repo.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/repo.test.ts .bkit/core/engine/commands/workflow/repo.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/plans.js dist/commands/workflow/repo.js docs/capabilities.md docs/testing.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md --glob=docs/testing.md
✔ 0 errors, 0 warnings and 0 suggestions in 3 files.
passed: true
skipped: null
files: 3

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.4.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1303-show-owner-answer
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.4.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1303-show-owner-answer
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.4.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1303-show-owner-answer
> bkit ci slop

[bkit-ci] base 5aca7c6ee418bc0fafb2a9b2453930ddc22aa249 (5aca7c6ee418bc0fafb2a9b2453930ddc22aa249) vs working tree
[bkit-ci] added 1, resolved 1, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 5aca7c6ee418bc0fafb2a9b2453930ddc22aa249
base: 5aca7c6ee418bc0fafb2a9b2453930ddc22aa249
added: 1
resolved: 1
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.4.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1303-show-owner-answer
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 590 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2027-01-02/
Graph has 10714 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 292 community nodes, 2024 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10714 nodes, 29589 edges, 292 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (29590 links total)
Loading existing graph...
Graph: 10714 nodes, 29589 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2027-01-02/
Done - 292 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 20506258a.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md docs/testing.md

0/2 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2720 of 14116 lines (223 KB of 1.0 MB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
