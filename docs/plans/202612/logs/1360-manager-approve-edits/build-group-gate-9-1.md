
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js docs/capabilities.md

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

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

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .cursor/hooks.json

stdout | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > upgrades non-conflicting file while preserving conflicting consumer file
[bkit-upgrade] upgrade: .claude/agents/bkit-test.md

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

 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (59 tests) 133755ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1826ms
     ✓ local fix retains unchanged evidence at its original revision 960ms
     ✓ changed earlier obligation forces full even when later reverted 1166ms
     ✓ validated challenge additions receive fresh coverage 1640ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1033ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2242ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 984ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1521ms
     ✓ incomplete CONCERNS baseline is not reusable 981ms
     ✓ unresolved gaps survive multiple fix rounds 1531ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 3450ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 978ms
     ✓ interrupted expansion resumes full within existing allowance 2078ms
     ✓ only applicable completed full report clears pending expansion 6288ms
     ✓ uncertain handover restarts full without extra allowance 2240ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1032ms
     ✓ unchanged callers and documentation remain reachable for expansion 1125ms
     ✓ missing routing proof cannot enable holistic narrowing 1607ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3451ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 2036ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 4064ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 2899ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 3401ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 3525ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1563ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 1723ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 2009ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 951ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2987ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 2729ms
     ✓ completed full review clears an uncertain-provenance pending handover 2264ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 4081ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 1179ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 1024ms
     ✓ pending full review persistence omits local cwd path from tracked reports 1187ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 5152ms
   ✓ disabled candidate challenge round 1 findings (group 8) (2)
     ✓ challenge task addition requires an active owner Fix now answer for that exact question and task 4981ms
     ✓ pending full review diagnostics scrub secrets and collapse newlines within bounded length 1716ms
   ✓ disabled candidate challenge round 2 findings (group 9) (5)
     ✓ challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers 3919ms
     ✓ open takeover group finishes verify and gate without clearing unrelated pending full review 3463ms
     ✓ prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching 1681ms
     ✓ uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group 2434ms
     ✓ unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers 2772ms
   ✓ disabled candidate challenge round 2 findings (group 11) (5)
     ✓ candidate path containment rejects case-varied secret files, envrc, and harvest paths 1772ms
     ✓ uncertain handover preserves holistic or group scope and requires active-run plan and run match 3538ms
     ✓ production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage 4337ms
     ✓ selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order 2530ms
     ✓ steps finish enforces pending full review when invoked from a checkout subdirectory 1550ms
   ✓ disabled candidate challenge round 2 findings (group 12) (1)
     ✓ selectCandidateReview and validateCandidateCoverage do not overwrite aliased sourceReport or input artifacts 2487ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 778ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1718ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1238ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 1131ms
     ✓ round-2 scope keeps a file a merge commit resolved 1215ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 764ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 2001ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4080ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2733ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2006ms
 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 179141ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1366ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2391ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1333ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2771ms
     ✓ continues only the explicitly recorded target through the public merge command 1944ms
     ✓ fetches the unseen feature head before classifying the base 1320ms
     ✓ fast forwards the feature before either base path is chosen 3285ms
     ✓ merges divergent feature tips without rebasing either side 1877ms
     ✓ continues the feature merge before starting a dev merge 3039ms
     ✓ publishes local code with a CI running head before bookkeeping 3572ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5012ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2894ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2058ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1706ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2717ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1534ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1782ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2889ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1820ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1571ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1046ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1165ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 588ms
     ✓ Path B once dev moved; --head checks a given commit 934ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 880ms
     ✓ --merge-docs merges dev when docs/ is behind 1101ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1095ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1448ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1494ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1278ms
     ✓ --merge-docs skips an empty bkit:generate script 1242ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1070ms
     ✓ --merge-docs never merges on dev itself 905ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1210ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1191ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1146ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1232ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 707ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1570ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1630ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2155ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1411ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2102ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2256ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1665ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1794ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1215ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 589ms
     ✓ exits 10 when the fetch fails 630ms
     ✓ refuses --merge-docs with --head, and an unknown --head 626ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1547ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1341ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1287ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1218ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1346ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1353ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 767ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 625ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3751ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1097ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1180ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1304ms
     ✓ a failed install stops ship (16) 1150ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1290ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1130ms
     ✓ exits 10 when the fetch fails 884ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 601ms
     ✓ preserves unlanded file type changes in the shared landed comparison 617ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1294ms
     ✓ names only the file whose branch version never reached dev 1354ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1170ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1378ms
     ✓ a path under a directory named : that dev never touched is not reported landed 629ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 390ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 620ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2456ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2548ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2537ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2597ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4855ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5847ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 936ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1093ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1192ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2634ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2063ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1482ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7573ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2230ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2422ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1968ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1690ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 946ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3333ms
     ✓ land removes the worktree when only the copied .env is untracked 2719ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2148ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2170ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3380ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2367ms
     ✓ landPr refuses a main-based PR without retrying 732ms
     ✓ landPr refuses when the PR base is unknown 693ms
     ✓ PR not open (closed): stops (17) at once, no retry 942ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 229061ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1795ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 13742ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1180ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 948ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 782ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1193ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1345ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2041ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1158ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 669ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 454ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 788ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 741ms
     ✓ design installs dependencies like build and debug 866ms
     ✓ plan installs dependencies like build and debug 743ms
     ✓ design stops on a failed install (5) 700ms
     ✓ plan stops on a failed install (5) 730ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 706ms
     ✓ tracks origin/feat/{fid} when only the remote has it 864ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 689ms
     ✓ reports a package manager that could not run (127) apart from a failed install 884ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1908ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3593ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3611ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2762ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2467ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2493ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3260ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2415ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1632ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2290ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1755ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1663ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2613ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2578ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2687ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3046ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3075ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2702ms
     ✓ build: a leftover in a path with a space is set aside 2793ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2402ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2232ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2852ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2885ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2767ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2784ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2940ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2260ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2252ms
     ✓ build: restoring a file over a fully saved directory succeeds 2155ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1769ms
     ✓ build: saves an ignored submodule commit alone 3161ms
     ✓ build: saves an ignored submodule commit beside a source edit 3037ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3866ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 2790ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2926ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1611ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1564ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1823ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1690ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2295ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2052ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1966ms
     ✓ build: honors a stable excludes file with different case in the config 1799ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1316ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2044ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2179ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2131ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2116ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1929ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3072ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1884ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1939ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1652ms
     ✓ build: a submodule with a changed commit survives resume 3248ms
     ✓ build: a submodule with an inner edit survives resume 2826ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2259ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2205ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2025ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2181ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2538ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 511ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2148ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1946ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1881ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2325ms
     ✓ commits leftovers when a copy entry points outside the checkout 1928ms
     ✓ never commits the entries setup copies in from the main checkout 1926ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1919ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1211ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1087ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1175ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1182ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1104ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1051ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1276ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1486ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1773ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 658ms
     ✓ leaves a clean worktree's history alone 1641ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1937ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2254ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2366ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2439ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2709ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2332ms
     ✓ does not mark a resumed worktree it did not create 1149ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1013ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 912ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 445ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 388ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 388ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 557ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1024ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1613ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 910ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 274854ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 974ms
     ✓ install --claude does not write Serena or graphify examples 1074ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 732ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 793ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 735ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 764ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2406ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2463ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2450ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4877ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4717ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4709ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1157ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4097ms
     ✓ an adopted copy of every template survives upgrade and check 4841ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4673ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4995ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1644ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6321ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3754ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2942ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3574ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 6293ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 4661ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 4134ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6507ms
     ✓ branded script migration is idempotent and dry-run writes nothing 6062ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4289ms
     ✓ a dry-run hook and CI token migration writes nothing 2182ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5484ms
     ✓ a second check-name migration writes nothing 5036ms
     ✓ a dry-run check-name migration writes and moves nothing 2004ms
     ✓ a second Vale migration and a dry run write nothing 4936ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3669ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3452ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3873ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2686ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2476ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2542ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2568ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2298ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2200ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2356ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3039ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3788ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 3734ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2015ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 558ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 533ms
     ✓ passes -w when the consumer is a pnpm workspace root 501ms
     ✓ starts the package runner for the install and the re-exec 751ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 517ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3680ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 4110ms
     ✓ migrates legacy ownership without changing project text or core ownership 4775ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3432ms
     ✓ previews project document migration without mutating the checkout 2177ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3751ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2528ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2529ms
     ✓ install names the missing root lint-staged config under its own log prefix 2360ms
     ✓ check names the missing root lint-staged config under its own log prefix 2236ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1988ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2487ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2498ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2305ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2168ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4230ms
     ✓ upgrade names each retired entry it removed 2241ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 2123ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4621ms
     ✓ upgrade over a contained settings file changes only the retired line 2452ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1968ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 3089ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 2892ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 4729ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 1199ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 3629ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 6989ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2889ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2757ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2631ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2727ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 9031ms
     ✓ area migration runs with no tracker and with adoption declined 5166ms
     ✓ customised local guides forms and project rules survive upgrade 2675ms
     ✓ resolved migration repeats with identical repository bytes 3874ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 106272ms
   ✓ Scenario 1 — blocker: no package.json → exit 1, zero writes (4)
     ✓ spawning bkit-install with no package.json exits 1 and produces zero output files 556ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 1233ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 1532ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 2266ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 1153ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 1164ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 1202ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 1202ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 1223ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 1226ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 1226ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --auto=codex without .codex/ exits 1 naming --codex and writes nothing 529ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 949ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 444ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 485ms
     ✓ explicit `bkit help` prints the same usage and exits 0 461ms
     ✓ `bkit check --claude` (stray module flag) errors 457ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 468ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1034ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 921ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 538ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 311ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1855ms
     ✓ --flush with nothing to record commits and pushes nothing 888ms
     ✓ --flush carries the named worktree's logs into the dev commit 1644ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2162ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2243ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2083ms
     ✓ closePr titles the PR by the record it carries 2141ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14352ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3536ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3513ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2157ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2045ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2060ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2082ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2231ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3142ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13171ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2237ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2181ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1699ms
     ✓ --push commits in the named worktree, not the checkout it runs from 933ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3639ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 623ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 309ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1028ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 325ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1799ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1818ms
       ✓ a run closed by workflow-failed keeps no parked copy 1776ms
       ✓ a run closed by workflow-done keeps no parked copy 1831ms
       ✓ a FAILED run gets no row 1782ms
       ✓ a DONE run gets no row 1783ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1671ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 483ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1098ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 474ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 925ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 377ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1122ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 329ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 400ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 326ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 366ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 466ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 80305ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 646ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 370ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 359ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 556ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 853ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 319ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1231ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 448ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1114ms
     ✓ finishes validated CI evidence rounds without local clamp records 426ms
     ✓ finishes a CI round only with its own failed job count 500ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 311ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 368ms
     ✓ a failed commit leaves no row staged in the index 368ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 406ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 334ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 301ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 321ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 346ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 336ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 438ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 536ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 866ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 548ms
     ✓ --post needs --number; without --post there is no tracker key 389ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 844ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2544ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1760ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5241ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 504ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 412ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 646ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 609ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1249ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 5255ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 7518ms
     ✓ steps finish bounds generation and records timeout without committing 1260ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1021ms
     ✓ the gaps-remediate and holistic steps build the output too 1767ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 526ms
     ✓ a step that is not a code step never runs bkit:generate 524ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1532ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1518ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1527ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 708ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 938ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 743ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 719ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 614ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 774ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 669ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 716ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 696ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 664ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 636ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1214ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 471ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 691ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 456ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 923ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1157ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 779ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 566ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 836ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 561ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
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
     ✓ isolates two overlapping executed gates sharing requested output paths 3058ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2647ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3450ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4816ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2582ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1316ms
     ✓ uses tested on a local formal row with no source discriminator 3276ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4549ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6029ms
     ✓ diagnostic comparison runs each unchanged failed file once 1834ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1477ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 769ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1240ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1372ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2484ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1378ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5100ms
     ✓ does not attribute a later report generation to the original suite 2530ms
     ✓ compares distinct classes in one file with one runner invocation 2396ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5673ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1543ms
     ✓ keeps gate generations separate across resume and reused log retries 3404ms
     ✓ recognizes passing reports and custom logs by captured provenance 2090ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 917ms
     ✓ a failing file absent at the base commit is the branch's 485ms
     ✓ an undeclared bkit:test:file reads unknown 385ms
     ✓ a failed base install reads unknown and removes the worktree 481ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 641ms
     ✓ copies the worktreeCopy entries into the base checkout 682ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 3575ms
     ✓ a pull_request-event CI run at the base sha does not settle none 707ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 682ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 684ms
     ✓ the base test run does not inherit the hooks-off git config 653ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ refuses to append to symlinked status file targets during tests run 1883ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 3397ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 335ms
     ✓ refuses a code conflict and aborts the rebase on the spot 421ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 573ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 382ms
     ✓ produces byte-identical output to merge=union 958ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 610ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 586ms
     ✓ refuses a lockfile whose regenerate command fails 525ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 866ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 973ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 483ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 593ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 656ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 818ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 533ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 379ms
       ✓ runs (0) with the landed path count once dev moved 673ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 364ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 481ms
         ✓ compares with origin/dev when local dev is behind it 736ms
         ✓ names the ref it skipped on when local dev and origin/dev match 375ms
         ✓ errors (2) when --against is given as well 361ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 760ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1218ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1789ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 476ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 653ms
     ✓ --mode=abort pushes when the branch has no open PR 613ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 470ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 439ms
     ✓ --open-pr carries the MCP answer and skips gh 605ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1007ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1043ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2174ms
     ✓ skip-ci HEAD on the replay is refused 703ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1812ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 623ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1090ms
     ✓ a fetch that fails exits 10 465ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 566ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 562ms
     ✓ scan-diff attributes deletion to its old test ins… 607ms
     ✓ scan-diff consumes each moved assertion once and … 656ms
     ✓ scan-diff does not match identical assertions fro… 591ms
     ✓ scan-diff does not match the same leaf test name … 635ms
     ✓ scan-diff does not match a same-named test with d… 629ms
     ✓ scan-diff does not match a same-named test with c… 629ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 699ms
     ✓ --paths with no match exits 1 571ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 421ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 767ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 805ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 551ms
     ✓ scan-diff ignores a removed comment in a test file 552ms
     ✓ scan-diff ignores an assertion moved within the file 554ms
     ✓ scan-diff still reports a removed assertion 587ms
     ✓ scan-diff reports an assertion re-added only outside the test file 574ms
     ✓ scan-diff finds an added pytest mark skip 576ms
     ✓ scan-diff finds an added unittest skip 496ms
     ✓ scan-diff finds an added bare skip call 512ms
     ✓ scan-diff ignores a quoted skip in a documentation file 567ms
     ✓ scan-diff ignores a marker literal in a non-test source file 553ms
     ✓ scan-diff ignores an assertion whose expectation changed 491ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 545ms
     ✓ scan-diff reports a deleted test file 503ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 370ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 529ms
     ✓ reports undeclared and runs nothing with an empty script 572ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 662ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 804ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 513ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 178 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 152 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 174 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 158 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 168 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 206 lines omitted. Dropped content was NOT read.
     ✓ codex rules › install writes .codex/rules/bkit.rules, bkit check reports a hand edit as drift, and uninstall removes it while keeping another file in .codex/rules/ 4271ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 110599ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1861ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 412ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 587ms
     ✓ writes no row when status.jsonl does not exist 305ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 333ms
     ✓ aborts a rebase only when one is in progress 655ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 664ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 569ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 640ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 719ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 487ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 683ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 479ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1133ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 398ms
     ✓ --max-exceeded says a handover is due without any sentinel 354ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 313ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 354ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 344ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1221ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1297ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 703ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 638ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 574ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 624ms
     ✓ skips an error file in the log folder that is a directory 596ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 666ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 635ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 629ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 650ms
     ✓ a debug run in SOAK mode always needs a handover 466ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 897ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 955ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4935ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 634ms
       ✓ counts subagents of an earlier chat the run's session rows name 597ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1299ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 614ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1509ms
       ✓ records no context block, and still closes, outside a Claude Code session 648ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 631ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 991ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 627ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 766ms
     ✓ records ending held and publish false on the workflow-done row 656ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 498ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 537ms
     ✓ an unwritable stats path is logged and never fails the close 514ms
     ✓ appends the completeness row before the workflow-done row 637ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 552ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 572ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 910ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 570ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 500ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1113ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 537ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 616ms
     ✓ --number without --outbox is a usage error 502ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2168ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3899ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2063ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1575ms
     ✓ a close that landed releases the lock 1919ms
     ✓ removes the worktree before it releases the lock 2210ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2542ms
     ✓ vitest — with no report path the test file is left as it was 1427ms
     ✓ a run naming files of two kinds is refused as a usage error 598ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 798ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 909ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 518ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 662ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30863ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 49743ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1146ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 862ms
     ✓ a CI selection keeps the failed job names, capstone left out 430ms
     ✓ filters branch and PR discovery by configured workflow and exact head 463ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1092ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1088ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 850ms
     ✓ checks the named repository base and fails closed on missing evidence 352ms
     ✓ rejects MCP capstone jobs belonging to another run 339ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 341ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 371ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 503ms
     ✓ a failed re-trigger push names the cause in the log 344ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 669ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1178ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 491ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 369ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 441ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 452ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 591ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 628ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 656ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 646ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 445ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 323ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1379ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 414ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 329ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 527ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 383ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 341ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1869ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 447ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 343ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 355ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 457ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 420ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 425ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 448ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 587ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2907ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1142ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 861ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 358ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 338ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 336ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 327ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 901ms
     ✓ numbers runs within the workflow's active run and per step 852ms
     ✓ tests run --file records the tested snapshot on its test-run row 388ms
     ✓ a FAIL test-run row records each failing case as file and name 328ms
     ✓ a PASS test-run row records no failed tests 853ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 330ms
     ✓ preserves the formal result when local evidence capture is unavailable 1081ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 990ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 769ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1062ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 691ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 456ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 460ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 513ms
     ✓ a deleted file that no file mentions passes and the log says so 352ms
     ✓ a failed importer search runs the whole check 506ms
     ✓ --changed-since=feature-base starts at the feature's start commit 567ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 426ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 331ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 379ms
     ✓ a failing required push gate leaves the failed marker 313ms
     ✓ uncommitted code blocks the receipt until it is committed 586ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 439ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 411ms
     ✓ a file that fails to load is a red of kind red-not-loaded 370ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 417ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 553ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 800ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 876ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 426ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 417ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 549ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 590ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 620ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 687ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 398ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 739ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 479ms
     ✓ green: lists each gap kind, with the runner output 463ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 868ms
       ✓ green keeps an excepted existing test that fails as not-green 351ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 337ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 515ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 480ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 342ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 327ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1290ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 407ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 337ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 341ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 415ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 519ms
     ✓ within one run, a change after the red is touched even when it is committed 303ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 357ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 309ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 500ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1118ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1244ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1010ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1014ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 997ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 572ms
     ✓ runs the full gate for replayed debug code 792ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1159ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1023ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1169ms
     ✓ a push that fails without a server answer is returned once, never retried 892ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1402ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 902ms
     ✓ lands from a clone whose fetch refspec omits dev 1318ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1225ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 43345ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 560ms
     ✓ names each net-new and worsened finding in the log and the JSON 355ms
     ✓ fails on a net score rise with no net count change 351ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 313ms
     ✓ treats a net score at or below 0.001 as float noise 394ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 371ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 386ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 352ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 347ms
     ✓ exits 4 on a dropped net field instead of silently passing 387ms
     ✓ exits 4 on no summary instead of silently passing 386ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4454ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1082ms
     ✓ a genuinely new finding fails the gate 812ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 797ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 728ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 558ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 456ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 305ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 576ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 653ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 37253ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1033ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 3040ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2954ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 669ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1414ms
     ✓ a third run moves run 2's files into build-run-2 702ms
     ✓ a name clash in build-run-n fails the start and moves nothing 681ms
     ✓ context brief --next returns group 1 after the move 1286ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ decisions route recovers missing verification commits without an allowance or tick 827ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 380ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 330ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 373ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 331ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 33457ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 419ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 513ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 444ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1905ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 569ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 869ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2289ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1807ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1884ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5587ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4889ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1391ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4463ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2419ms
   ✓ only tests pause early on stuck or worse progress 1932ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 650ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 32791ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2085ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2009ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2031ms
     ✓ does not fall back through a malformed later success receipt 1157ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 668ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 742ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 813ms
     ✓ a gate that has not finished leaves no failed receipt 529ms
     ✓ the restore step leaves another worktree's .failed file alone 544ms
     ✓ a pending attempt whose process is gone is not treated as running 1855ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1773ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 460ms
     ✓ does not record a committed tree 485ms
     ✓ records no proof for a failed gate or lighter gate 836ms
     ✓ requires integration proof when integration is declared 917ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1583ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3616ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2591ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1030ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1295ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 820ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2329ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1148ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1146ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 595ms
     ✓ counts files committed since --base 484ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 630ms
     ✓ runs nothing and exits 0 when no file changed 412ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 403ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 12965ms
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1620ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 426ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1885ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 391ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 428ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 377ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1626ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 2082ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 480ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 8202ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2393ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2394ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 378ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 438ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 634ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 469ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (143 tests) 7918ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 418ms
     ✓ writes zero files (purely read-only — write-set assertion) 480ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 375ms
     ✓ reports opencode as absent when .opencode/ does not exist 377ms
> [bkit] TRUNCATED HERE — 63 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 324ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1066ms
     ✓ a refused dev push is logged, never fails the close 1311ms
     ✓ an unreachable remote is logged, never fails the close 330ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 5054ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 5345ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1317ms
     ✓ runGit names ENOBUFS when output passes the limit 504ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 562ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1024ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 2871ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2525ms
> [bkit] TRUNCATED HERE — 137 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 924ms
     ✓ finishes validated CI evidence rounds without local clamp records 368ms
     ✓ finishes a CI round only with its own failed job count 480ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 384ms
     ✓ reports a failed commit with exit 8 without writing the row 436ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 365ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 304ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 489ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 492ms
   ✓ bkit steps gate (8)
     ✓ --ref exits 3 when the ref does not carry the status file 370ms
     ✓ fails on a placeholder left in the artifact 318ms
     ✓ fails when the row's verdict differs from the artifact's 316ms
     ✓ fails when the row does not list the artifact, or carries another attempt 363ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 346ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 493ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 441ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 773ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 450ms
     ✓ --post needs --number; without --post there is no tracker key 327ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 760ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2091ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1649ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 4478ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 669ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 604ms
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 644ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 782ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1518ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 5774ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 7528ms
     ✓ steps finish bounds generation and records timeout without committing 1283ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1220ms
     ✓ the gaps-remediate and holistic steps build the output too 1886ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 477ms
     ✓ a step that is not a code step never runs bkit:generate 516ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1544ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1577ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1637ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 303ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 718ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1204ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 820ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 771ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 632ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 933ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 705ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 727ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 709ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 666ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 652ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1227ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 337ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 446ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 474ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 881ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1128ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 791ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 576ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 837ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 525ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 485ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 365ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 403ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 469ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 417ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 485ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 356ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 351ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 482ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 421ms
     ✓ .husky/pre-push: a gate fails → no disk prune 394ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 429ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 366ms
     ✓ a stale register stops the push before any gate runs 343ms
     ✓ bkit check fails → the push stops before any gate runs 324ms
     ✓ the dependency audit runs before any gate, when its script is present 424ms
     ✓ no dependency-audit script → skipped, the gates still run 375ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 531ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 443ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 552ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 448ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 607ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 514ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 616ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 554ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 385ms
     ✓ branch with no open PR → no check, push goes on 436ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 461ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 606ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 610ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 863ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 312ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 322ms
     ✓ untrusted .envrc still prints the direnv allow line 351ms
     ✓ no .envrc → no direnv call 529ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1378ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1391ms
     ✓ base fetch fails → warns, gates run 1784ms
     ✓ dev push → no PR lookup 1369ms
     ✓ min push of a conflicting PR → blocked 1816ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 701ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 517ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1557ms
     ✓ --flush with nothing to record commits and pushes nothing 752ms
     ✓ --flush carries the named worktree's logs into the dev commit 1595ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2500ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2268ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2259ms
     ✓ closePr titles the PR by the record it carries 1987ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14120ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2944ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3249ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1925ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1967ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2145ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2154ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2258ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3150ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13276ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1963ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1999ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1503ms
     ✓ --push commits in the named worktree, not the checkout it runs from 824ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4157ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 607ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1004ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 305ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1986ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1787ms
       ✓ a run closed by workflow-failed keeps no parked copy 1764ms
       ✓ a run closed by workflow-done keeps no parked copy 1729ms
       ✓ a FAILED run gets no row 1758ms
       ✓ a DONE run gets no row 1907ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1967ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 602ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1266ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 526ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1025ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 425ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1331ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 395ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 439ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 390ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 471ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 579ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 77322ms
   ✓ closed workflow runs do not supply a slop base to the full gate 929ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 761ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3542ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1187ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 994ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 389ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 375ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 367ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 364ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 849ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 321ms
     ✓ numbers runs within the workflow's active run and per step 890ms
     ✓ tests run --file records the tested snapshot on its test-run row 387ms
     ✓ a FAIL test-run row records each failing case as file and name 412ms
     ✓ a PASS test-run row records no failed tests 902ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 359ms
     ✓ preserves the formal result when local evidence capture is unavailable 1132ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1051ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 786ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1166ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 834ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 595ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 524ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 585ms
     ✓ a deleted file that no file mentions passes and the log says so 389ms
     ✓ a failed importer search runs the whole check 554ms
     ✓ --changed-since=feature-base starts at the feature's start commit 664ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 491ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 505ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 400ms
     ✓ a failing required push gate leaves the failed marker 364ms
     ✓ uncommitted code blocks the receipt until it is committed 607ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 418ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 435ms
     ✓ a file that fails to load is a red of kind red-not-loaded 391ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 426ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 575ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 314ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 895ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1041ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 463ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 518ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 609ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 654ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 632ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 784ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 422ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 737ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 481ms
     ✓ green: lists each gap kind, with the runner output 488ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 847ms
       ✓ green keeps an excepted existing test that fails as not-green 323ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 370ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 523ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 467ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 360ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 319ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1307ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 362ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 315ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 384ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 376ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 387ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 389ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 316ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 454ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (297 tests) 66465ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ decisions route recovers missing verification commits without an allowance or tick 839ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 411ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 384ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 406ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 342ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4951ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4716ms
     ✓ malformed .mcp.json fails install instead of being overwritten 791ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3830ms
> [bkit] TRUNCATED HERE — 106 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 501ms
     ✓ refuses a code conflict and aborts the rebase on the spot 444ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 623ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 375ms
     ✓ produces byte-identical output to merge=union 976ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 587ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 594ms
     ✓ refuses a lockfile whose regenerate command fails 507ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 800ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 781ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 452ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 532ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 636ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 792ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 476ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 375ms
       ✓ runs (0) with the landed path count once dev moved 762ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 423ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 524ms
         ✓ compares with origin/dev when local dev is behind it 787ms
         ✓ names the ref it skipped on when local dev and origin/dev match 423ms
         ✓ errors (2) when --against is given as well 384ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 785ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1276ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1894ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 478ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 700ms
     ✓ --mode=abort pushes when the branch has no open PR 640ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 504ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 448ms
     ✓ --open-pr carries the MCP answer and skips gh 727ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 974ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1054ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2188ms
     ✓ skip-ci HEAD on the replay is refused 735ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1847ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 666ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1285ms
     ✓ a fetch that fails exits 10 521ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 650ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 594ms
     ✓ scan-diff attributes deletion to its old test ins… 655ms
     ✓ scan-diff consumes each moved assertion once and … 561ms
     ✓ scan-diff does not match identical assertions fro… 599ms
     ✓ scan-diff does not match the same leaf test name … 617ms
     ✓ scan-diff does not match a same-named test with d… 580ms
     ✓ scan-diff does not match a same-named test with c… 687ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 666ms
     ✓ --paths with no match exits 1 541ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 463ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 785ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 808ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 608ms
     ✓ scan-diff ignores a removed comment in a test file 572ms
     ✓ scan-diff ignores an assertion moved within the file 639ms
     ✓ scan-diff still reports a removed assertion 582ms
     ✓ scan-diff reports an assertion re-added only outside the test file 559ms
     ✓ scan-diff finds an added pytest mark skip 639ms
     ✓ scan-diff finds an added unittest skip 624ms
     ✓ scan-diff finds an added bare skip call 603ms
     ✓ scan-diff ignores a quoted skip in a documentation file 605ms
     ✓ scan-diff ignores a marker literal in a non-test source file 590ms
     ✓ scan-diff ignores an assertion whose expectation changed 596ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 604ms
     ✓ scan-diff reports a deleted test file 633ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 466ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1100ms
     ✓ reports undeclared and runs nothing with an empty script 1385ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 970ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1308ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 670ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
   ✓ retry log › a refusal and its retry change no tracked file 306ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 586ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8358ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 529ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8310ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 304ms
   ✓ feature worktree › plain git reset with nothing to lose runs 343ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 58367ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 635ms
     ✓ names each net-new and worsened finding in the log and the JSON 485ms
     ✓ fails on a net score rise with no net count change 1238ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 633ms
     ✓ treats a net score at or below 0.001 as float noise 460ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 603ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 437ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 382ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 406ms
     ✓ exits 4 on a dropped net field instead of silently passing 465ms
     ✓ exits 4 on no summary instead of silently passing 510ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 7173ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1172ms
     ✓ a genuinely new finding fails the gate 1011ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 856ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 912ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit ci min-push (44)
     ✓ exits 1 naming the files outside, whatever the commit message says 322ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 552ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 358ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 300ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 895ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 622ms
     ✓ stops the step when the command crashed or was misused 531ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 3609ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 4153ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 2209ms
     ✓ a failed deferral keeps every item listed for the retry 4112ms
     ✓ the local landing deferral command runs as documented 3441ms
     ✓ CLI decision provenance survives persistence and resume 4894ms
> [bkit] TRUNCATED HERE — 842 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1632ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1585ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1348ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 25217ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 357ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 425ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 486ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 497ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 442ms
   ✓ importersOf (7)
     ✓ importersOf ignores bare common stems like config or user while finding real importers 301ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 916ms
     ✓ counts files committed since --base 609ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 779ms
     ✓ runs nothing and exits 0 when no file changed 477ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 449ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 734ms
     ✓ runs the --fallback gate even when no file changed, as it did before 717ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 457ms
     ✓ exits 4 when the gate could not run 700ms
     ✓ changed-since exits 81 with the holder read from the status file 710ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 635ms
     ✓ exits 1 when the gate exits 75 and writes no status file 599ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 542ms
     ✓ tests changed prints the waiting-for-room note while it waits 575ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1778ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2659ms
     ✓ lists a file the subagent committed after the last step-done commit 636ms
     ✓ lists the same file when it is left uncommitted 591ms
     ✓ leaves out a file only the previous step's own commit touched 616ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 653ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1118ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 804ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 966ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1064ms
(node:39169) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (64 tests) 1204ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 373ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1547ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1330ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 386ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (29 tests) 247ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 570ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 321ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 21452ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 624ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 780ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 469ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 385ms
     ✓ completes missing subagent attribution before a real append 378ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 435ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2384ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 459ms
     ✓ resolves a pending ledger intent after its invocation is stale 476ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 321ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7766ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1293ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1679ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 381ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1469ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 216ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 210ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 159ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 36616ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 351ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 357ms
     ✓ brand-new untracked ledger is staged and committed 331ms
     ✓ path containing a space is staged and committed 312ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 370ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 450ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 306ms
     ✓ --mode=stage stages the sweep but creates no commit 322ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 910ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 361ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 320ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 431ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 384ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 350ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 490ms
     ✓ commits a deleted literal file and a filename beginning with two dots 593ms
     ✓ commits a new dangling symlink as one file 399ms
     ✓ refuses removed directories and staged directory replacements without changing the index 342ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 437ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 305ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 496ms
     ✓ --path records its commit on the run's record, like every other commit mode 700ms
     ✓ a recorded ledger commits only the rows the run appended 684ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 847ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 790ms
     ✓ commitBookkeeping refuses when a recorded path changed 425ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 519ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 508ms
     ✓ under --mode=commit counts the squashed paths as something to commit 536ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 315ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 346ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 315ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 359ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3284ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 507ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 346ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 377ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 403ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 485ms
     ✓ real ledger append refuses supplied attribution without changing bytes 522ms
     ✓ an agent revision of an owner decision key is refused before any write 324ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 376ms
       ✓ real appended decision revisions reach only their run summary after resume 907ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 633ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 524ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 32ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 21ms
(node:52821) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:52821) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 110ms

 Test Files  32 passed (32)
      Tests  3893 passed (3893)
   Start at  23:36:56
   Duration  334.76s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798464361023-3109-3e0834b14890-qZnz2K/reports/vitest-61934.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798464361023-3109-3e0834b14890-qZnz2K/reports/node-5099.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (158.554583ms)
✔ changed gate executes selected checks and propagates failures (1983.967834ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (474.897375ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (147.284458ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (87.17875ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (284.325ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (158.879708ms)
✔ format skips a changed symlink instead of failing on it (1041.590917ms)
✔ format still fails a changed regular file prettier would rewrite (1123.310292ms)
✔ passes the limit args to the node --test stage (1533.427042ms)
✔ a changed workflow or prompt file runs the text ceiling test (135660.321ms)
✔ a changed or deleted rules master runs the text ceiling test (131.756625ms)
✔ a deleted tracked prompt file runs the text ceiling test (101.349292ms)
✔ a missing ceiling test file fails the named stage when a text path changed (74.416959ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (90.557ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (94.854791ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (57.018667ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1843.016083ms)
✔ prose stage passes on a clean changed covered .md file (1651.232375ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1187.860458ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1421.597708ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5189.050792ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2543.113917ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2401.189334ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (14.106875ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 159695.969667

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798464361023-3109-3e0834b14890-qZnz2K/reports/bats-scFYQJ tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 762 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 916 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 492 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 536 ms
ok 5 refresh drops a file deleted in the index from the build # in 387 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 530 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 283 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 427 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 269 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 179 ms
ok 11 an absent doc is built from the starter # in 137 ms
ok 12 a doc with one marker stops the run and is not written # in 132 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 150 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 136 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 127 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> bkit ci slop

[bkit-ci] base 81060890e8dd378c50f5ee1aa6c9c9abf1c2bfda (81060890e8dd378c50f5ee1aa6c9c9abf1c2bfda) vs working tree
[bkit-ci] added 1, resolved 0, worsened 0; net findings 1, net score 1.00
[bkit-ci] Net-new / worsened findings:
[bkit-ci]   added     .bkit/core/engine/commands/workflow/decisions.ts:947  defensive.error-obscuring  Found 1 error-obscuring catch block
[bkit-ci] FAIL — change adds/worsens slop on net.
[bkit-ci] - ONLY fix net-new, NEVER the baseline. New lines matching existing patterns are consistent, NOT slop.
[bkit-ci] - Type-suppression (any casts, double casts through unknown, @ts-* directives): Assert real type, else Record<string, unknown>, NEVER any; suppress only with written reason.
[bkit-ci] - Structure/defensive (over-fragmentation, pass-through-wrapper, empty-catch, ...): Fix in place; NEVER delete/move/merge files or rewire callers to satisfy — refactors are separate decisions, NOT lint side effects.
[bkit-ci] Inspect: slop-scan delta --base <base-worktree> --head .
passed: false
skipped: null
baseRef: 81060890e8dd378c50f5ee1aa6c9c9abf1c2bfda
base: 81060890e8dd378c50f5ee1aa6c9c9abf1c2bfda
added: 1
resolved: 0
worsened: 0
netFindingCount: 1
netScore: 1
findings:

<!-- prettier-ignore -->
| status | path | line | ruleId | message |
| --- | --- | --- | --- | --- |
| added | .bkit/core/engine/commands/workflow/decisions.ts | 947 | defensive.error-obscuring | Found 1 error-obscuring catch block |
 ELIFECYCLE  Command failed with exit code 1.

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: re-extracting 4 of 578 scanned files that changed since the last build.
  AST cache: 0/4 files served from cache (0%); 4 to extract
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10049 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 285 community nodes, 1780 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10049 nodes, 27487 edges, 285 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27488 links total)
Loading existing graph...
Graph: 10049 nodes, 27487 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 285 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 5379fbe16.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] failed: slop
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 3027 of 12830 lines (247 KB of 946 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
