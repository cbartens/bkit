
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/counters.js dist/commands/workflow/steps.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/counters.js dist/commands/workflow/steps.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops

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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 71746ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 645ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1053ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 682ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1396ms
     ✓ continues only the explicitly recorded target through the public merge command 1044ms
     ✓ fetches the unseen feature head before classifying the base 746ms
     ✓ fast forwards the feature before either base path is chosen 1541ms
     ✓ merges divergent feature tips without rebasing either side 871ms
     ✓ continues the feature merge before starting a dev merge 1270ms
     ✓ publishes local code with a CI running head before bookkeeping 1356ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1617ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1074ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 793ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 714ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1200ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 533ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 665ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1309ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1387ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 699ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 423ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 421ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 339ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 362ms
     ✓ --merge-docs merges dev when docs/ is behind 405ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 411ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 612ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 544ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 491ms
     ✓ --merge-docs skips an empty bkit:generate script 427ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 352ms
     ✓ --merge-docs never merges on dev itself 321ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 493ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 520ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 455ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 433ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 594ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 677ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 657ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 477ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 576ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 719ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 503ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 607ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 394ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 496ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 461ms
     ✓ sync writes --sentinel under a linked folder inside the repository 403ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 415ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 432ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 434ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1153ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 340ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 342ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 467ms
     ✓ a failed install stops ship (16) 433ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 444ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 444ms
     ✓ exits 10 when the fetch fails 308ms
   ✓ shared landed comparison (7)
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 500ms
     ✓ names only the file whose branch version never reached dev 515ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 544ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 614ms
   ✓ branches land (29)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 951ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 931ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 884ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 940ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2002ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 2584ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 347ms
     ✓ local: names unpushed dev as the cause when the branch carries it 413ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 450ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 866ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 929ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 764ms
     ✓ uses tree entry equivalence for design and plan land cleanup 3386ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 866ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 846ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 881ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 782ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 503ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1440ms
     ✓ land removes the worktree when only the copied .env is untracked 1073ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 876ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 965ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 1543ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 983ms
     ✓ landPr refuses a main-based PR without retrying 415ms
     ✓ landPr refuses when the PR base is unknown 397ms
     ✓ PR not open (closed): stops (17) at once, no retry 506ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 101129ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 537ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 584ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 351ms
       ✓ workflows start writes a session row with platform unknown when no host is found 349ms
       ✓ a run resumed in another host gets a second session row naming that host 654ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 321ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 320ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 341ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 326ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 709ms
     ✓ --flush with nothing to record commits and pushes nothing 357ms
     ✓ --flush carries the named worktree's logs into the dev commit 695ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 917ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1142ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1014ms
     ✓ closePr titles the PR by the record it carries 955ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12134ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1518ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1577ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 835ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 967ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 976ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 988ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 909ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1385ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11505ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 864ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 865ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1205ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 897ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1031ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1010ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1004ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 978ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 887ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 969ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 890ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1466ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1520ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1554ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 942ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 882ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1652ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 925ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 905ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 692ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 853ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 694ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 788ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 692ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 704ms
     ✓ --push on dev never carries a row whose references name another feature 696ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 663ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1226ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 648ms
     ✓ --push commits in the named worktree, not the checkout it runs from 345ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1969ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 339ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 501ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 653ms
     ✓ record is present after workflows close and before the push 601ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1145ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1130ms
       ✓ a run closed by workflow-failed keeps no parked copy 1227ms
       ✓ a run closed by workflow-done keeps no parked copy 1177ms
       ✓ a FAILED run gets no row 1166ms
       ✓ a DONE run gets no row 1154ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1048ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 310ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 510ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 386ms
     ✓ puts each --line after the summary, in flag order 383ms
     ✓ --summary prints the file and keeps a copy in --outbox 447ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 424ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 337ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 759ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 353ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 743ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 845ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 314ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 116072ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 862ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 6916ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 683ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 511ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 526ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 578ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 746ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1063ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 524ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 394ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 401ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 394ms
     ✓ design installs dependencies like build and debug 449ms
     ✓ plan installs dependencies like build and debug 526ms
     ✓ design stops on a failed install (5) 513ms
     ✓ plan stops on a failed install (5) 417ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 419ms
     ✓ tracks origin/feat/{fid} when only the remote has it 455ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 394ms
     ✓ reports a package manager that could not run (127) apart from a failed install 450ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1626ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1842ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1501ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1141ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1084ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1071ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1486ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1099ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 754ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 820ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 778ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 748ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1045ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1051ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1031ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1021ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1040ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 958ms
     ✓ build: a leftover in a path with a space is set aside 976ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 965ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1015ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1174ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1247ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1164ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1025ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1031ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 816ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 878ms
     ✓ build: restoring a file over a fully saved directory succeeds 841ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 771ms
     ✓ build: saves an ignored submodule commit alone 1462ms
     ✓ build: saves an ignored submodule commit beside a source edit 1339ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 1564ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1182ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1214ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 720ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 729ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 827ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 783ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1000ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 881ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 885ms
     ✓ build: honors a stable excludes file with different case in the config 870ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 692ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1090ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 997ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 958ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 862ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 821ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1250ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 864ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 884ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 787ms
     ✓ build: a submodule with a changed commit survives resume 1511ms
     ✓ build: a submodule with an inner edit survives resume 1396ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1161ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1097ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1181ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1424ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1527ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1293ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1286ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1335ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1618ms
     ✓ commits leftovers when a copy entry points outside the checkout 1319ms
     ✓ never commits the entries setup copies in from the main checkout 1313ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1424ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 693ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 677ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 710ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 758ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 810ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1001ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 988ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1175ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1366ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 493ms
     ✓ leaves a clean worktree's history alone 1193ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1360ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1663ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1448ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1638ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1793ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1495ms
     ✓ does not mark a resumed worktree it did not create 681ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 677ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 590ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 413ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 680ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 990ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 596ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 119857ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 765ms
     ✓ install --claude does not write Serena or graphify examples 561ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 355ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 361ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 316ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1174ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1224ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1269ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 2020ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1821ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1608ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1516ms
     ✓ an adopted copy of every template survives upgrade and check 1976ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1701ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 2710ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 681ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 2421ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1448ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 961ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1408ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2065ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1286ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1295ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2167ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2091ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 1443ms
     ✓ a dry-run hook and CI token migration writes nothing 682ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 1835ms
     ✓ a second check-name migration writes nothing 1998ms
     ✓ a dry-run check-name migration writes and moves nothing 872ms
     ✓ a second Vale migration and a dry run write nothing 2028ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1307ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1179ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 1421ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1040ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 946ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1090ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 956ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 956ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 934ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 958ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1167ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 1275ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1317ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 745ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ starts the package runner for the install and the re-exec 419ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1378ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 1610ms
     ✓ migrates legacy ownership without changing project text or core ownership 2114ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 1453ms
     ✓ previews project document migration without mutating the checkout 812ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 1389ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 986ms
     ✓ upgrade names the missing root lint-staged config with the copy command 947ms
     ✓ install names the missing root lint-staged config under its own log prefix 893ms
     ✓ check names the missing root lint-staged config under its own log prefix 896ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 765ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1009ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 971ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1001ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1053ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 2216ms
     ✓ upgrade names each retired entry it removed 1365ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1294ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 2677ms
     ✓ upgrade over a contained settings file changes only the retired line 1405ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1148ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 1789ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 1604ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 2627ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 752ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2212ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 3905ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 1616ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 1485ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 1399ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 1618ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 5360ms
     ✓ area migration runs with no tracker and with adoption declined 3099ms
     ✓ customised local guides forms and project rules survive upgrade 1636ms
     ✓ resolved migration repeats with identical repository bytes 2244ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 69506ms
   ✓ branches rebase: behaviour (32)
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 414ms
     ✓ produces byte-identical output to merge=union 403ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 313ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 342ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 330ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 305ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 402ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 336ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 390ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 443ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 476ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 440ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 414ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 373ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 432ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 309ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 384ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 394ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 457ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 432ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 520ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ runs (0) with the landed path count once dev moved 452ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 318ms
         ✓ compares with origin/dev when local dev is behind it 483ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 469ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 315ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 404ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 693ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 1212ms
     ✓ runs exactly one git push 584ms
     ✓ --set-upstream records the upstream 390ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 791ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1075ms
     ✓ --require-ci pushes as-is when dev has not moved 428ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 838ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1092ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 481ms
     ✓ --mode=abort pushes when the branch has no open PR 385ms
     ✓ --open-pr carries the MCP answer and skips gh 329ms
     ✓ --mode=abort on dev pushes plainly without probing 374ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1117ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 528ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 586ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1577ms
     ✓ skip-ci HEAD on the replay is refused 402ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1133ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 1509ms
     ✓ a level local dev is a plain push, recording nothing extra 537ms
     ✓ a record with no commits pushes nothing 373ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 576ms
     ✓ a rewritten branch is refused, never forced 428ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 561ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 494ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 472ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 561ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 638ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 587ms
     ✓ an up-to-date branch is a no-op 352ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 625ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 399ms
     ✓ scan-diff still reports a new skip when its test … 303ms
     ✓ scan-diff reports a skip moved onto a different t… 360ms
     ✓ scan-diff does not cancel a skip moved between am… 342ms
     ✓ scan-diff does not spend an unchanged duplicate t… 361ms
     ✓ scan-diff recognizes a renamed test file 329ms
     ✓ scan-diff recognizes a suite moved into a differe… 341ms
     ✓ scan-diff does not let unrelated additions hide a… 346ms
     ✓ scan-diff attributes deletion to its old test ins… 343ms
     ✓ scan-diff consumes each moved assertion once and … 343ms
     ✓ scan-diff does not match identical assertions fro… 354ms
     ✓ scan-diff does not match the same leaf test name … 355ms
     ✓ scan-diff does not match a same-named test with d… 347ms
     ✓ scan-diff does not match a same-named test with c… 379ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 372ms
     ✓ --paths with no match exits 1 308ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 430ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 435ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 335ms
     ✓ --marker reads a diff over 1 MiB 353ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 408ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 418ms
     ✓ scan-diff finds an added skip 413ms
     ✓ scan-diff ignores a skip predating the base 372ms
     ✓ scan-diff reports a disabled test with its line 449ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 347ms
     ✓ scan-diff ignores a removed comment in a test file 426ms
     ✓ scan-diff ignores an assertion moved within the file 343ms
     ✓ scan-diff still reports a removed assertion 348ms
     ✓ scan-diff reports an assertion re-added only outside the test file 354ms
     ✓ scan-diff finds an added pytest mark skip 413ms
     ✓ scan-diff finds an added unittest skip 314ms
     ✓ scan-diff finds an added bare skip call 301ms
     ✓ scan-diff ignores a quoted skip in a documentation file 327ms
     ✓ scan-diff ignores a marker literal in a non-test source file 317ms
     ✓ scan-diff ignores an assertion whose expectation changed 326ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 723ms
     ✓ a title that already carries the marker is left alone 428ms
     ✓ with no open PR: pushes the marker commit and edits no title 478ms
     ✓ a re-run is deduped: no second marker commit 714ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 672ms
     ✓ --title-set skips gh entirely 419ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 508ms
     ✓ --attempt names the merge round in a fix commit 511ms
     ✓ commits a rewritten and a deleted tracked file 513ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 421ms
     ✓ reports undeclared and runs nothing with no scripts 307ms
     ✓ reports undeclared and runs nothing with an empty script 305ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 423ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 514ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 368ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 520ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 514ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 521ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 492ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1004ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 25925ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 1788ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1327ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1101ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 977ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1059ms
   ✓ planned-test refusal and takeover (8)
     ✓ a fix that removes lines of an open task's planned test in its own group 962ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 781ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 477ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 548ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 509ms
     ✓ a later run's tests step finishes when dev changed an earlier run's planned test before the run started 853ms
     ✓ a later run's refusal of its own edit names the run-start lines to restore 660ms
     ✓ the code step's refusal identifies the recorded red to restore 582ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1031ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 3045ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 4133ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 1831ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 4260ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 81872ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 912ms
     ✓ isolates two overlapping executed gates sharing requested output paths 1667ms
     ✓ keeps a queue-only contender from changing another gate's evidence 1434ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 1980ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 3149ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 1470ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 775ms
     ✓ uses tested on a local formal row with no source discriminator 2095ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 3904ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 2970ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 4104ms
     ✓ diagnostic comparison runs each unchanged failed file once 1284ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 954ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 456ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 758ms
     ✓ cannot verify a comparison when the runner edits the tracked source 822ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 1564ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1028ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 3247ms
     ✓ does not attribute a later report generation to the original suite 1493ms
     ✓ compares distinct classes in one file with one runner invocation 1732ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 3721ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1052ms
     ✓ keeps gate generations separate across resume and reused log retries 2055ms
     ✓ recognizes passing reports and custom logs by captured provenance 1358ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 2914ms
     ✓ rejects source edits and unsafe generated output claims 5248ms
     ✓ invalidates passing observations when source or capture changes during comparison 3215ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 1922ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 515ms
     ✓ a failing file absent at the base commit is the branch's 334ms
     ✓ a failed base install reads unknown and removes the worktree 344ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 430ms
     ✓ copies the worktreeCopy entries into the base checkout 502ms
     ✓ a base file run that writes no report reads unknown 447ms
     ✓ a CI run that cannot settle the base falls back to the local run 2309ms
     ✓ a pull_request-event CI run at the base sha does not settle none 426ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 418ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 421ms
     ✓ the base test run does not inherit the hooks-off git config 437ms
     ✓ adopt follows the run's runtimeWorktrees 854ms
     ✓ preserves pinned plain base numbers and nested-report case order 1851ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 1678ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 4114ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 2262ms
     ✓ refuses to overwrite a symlink target at --out 1553ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 927ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 1625ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 74202ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1178ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 346ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 378ms
     ✓ aborts a rebase only when one is in progress 427ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 377ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 345ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 403ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 492ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 330ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 393ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 644ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 932ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 836ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 452ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 341ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 328ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 366ms
     ✓ skips an error file in the log folder that is a directory 395ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 336ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 347ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 356ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 330ms
     ✓ a debug run in SOAK mode always needs a handover 323ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 536ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 569ms
     ✓ workflows fail derives every closed-list cause and validates --cause 2967ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 387ms
       ✓ counts subagents of an earlier chat the run's session rows name 399ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 835ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 471ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1013ms
       ✓ records no context block, and still closes, outside a Claude Code session 417ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 405ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 401ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 386ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 414ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 604ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 396ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 455ms
     ✓ records ending held and publish false on the workflow-done row 447ms
     ✓ defaults the close row to ending done 389ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 389ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 375ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 370ms
     ✓ always writes the telemetry, whatever the runtime 344ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 335ms
     ✓ an unwritable stats path is logged and never fails the close 337ms
     ✓ appends the completeness row before the workflow-done row 406ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 382ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 388ms
     ✓ writes one completeness row per close 671ms
     ✓ leaves out the previous run's rows that share a second with this run's start 356ms
     ✓ still closes when the completeness check throws 328ms
     ✓ still closes when the completeness row write throws 335ms
     ✓ ship: run.pr, size of the squash commit, and coverage 376ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 568ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 362ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 717ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 385ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 700ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 450ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 427ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 420ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 429ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 440ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 337ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1285ms
     ✓ preserves unlanded file deletions and ledger additions on close 2798ms
     ✓ preserves dirty work and uncertain branch evidence during close 2813ms
     ✓ preserves a local feature ref changed after its cleanup proof 2847ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1410ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1107ms
     ✓ a close that landed releases the lock 1370ms
     ✓ removes the worktree before it releases the lock 1298ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1725ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12433ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2908ms
       ✓ closePr refuses when the PR base is unknown 1426ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1173ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 78881ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 18349ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 1623ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 1705ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 903ms
     ✓ node — with no report path the test file is left as it was 18473ms
     ✓ bats — with no report path the test file is left as it was 1513ms
     ✓ node — with no report path the test file is left as it was 1693ms
     ✓ vitest — with no report path the test file is left as it was 886ms
     ✓ a run naming files of two kinds is refused as a usage error 414ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 529ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 586ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 341ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 332ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 499ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 452ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30579ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 50637ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 743ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 932ms
     ✓ says so when the adopted worktree has no hooks directory 429ms
     ✓ does not report a ~ hooks directory that exists 334ms
     ✓ names no package install for a missing hooks directory outside the checkout 317ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 350ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 459ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 456ms
     ✓ debug in place on dev from a linked worktree records its own checkout 441ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 420ms
     ✓ a new run of the same FID rewrites startSha 615ms
     ✓ a resume of the same FID reuses the record 587ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 698ms
       ✓ drops a commit id that is not on the branch 726ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 731ms
       ✓ writes an empty commit list when the run has no run-commits row 747ms
       ✓ ignores a row from before the open run started 726ms
       ✓ restores the commits from the row on origin/dev when the handover landed 934ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 961ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 849ms
       ✓ ignores the row on origin/dev when the run there is closed 883ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 822ms
         ✓ wins over the row on origin/dev, which is then not needed 1049ms
         ✓ wins over the row in the checkout's own log while the run is open 896ms
         ✓ still drops a commit id that is not on the branch 851ms
         ✓ is ignored and removed when the checkout's log shows the run closed 876ms
         ✓ is ignored when it was parked for another workflow 960ms
         ✓ is removed once the record is rebuilt 887ms
         ✓ is removed when the live record already stands for the open run 861ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 428ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 506ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 532ms
     ✓ a stale record without a lock is replaced 525ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 420ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1435ms
     ✓ names inherited commits and ship recovery in the refusal 327ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 401ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 384ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 513ms
       ✓ preserves staged-only mode during landed cleanup 522ms
       ✓ preserves staged-only type during landed cleanup 530ms
       ✓ preserves staged-only deletion during landed cleanup 521ms
       ✓ removes landed staged content when both index and working contents are on dev 543ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 602ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 1108ms
         ✓ still refuses appended friction rows as uncommitted 587ms
         ✓ still refuses friction rows alone as uncommitted 511ms
         ✓ still refuses another dirty path as uncommitted 649ms
         ✓ still refuses an edited committed row as uncommitted 627ms
         ✓ still refuses a removed committed row as uncommitted 621ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 587ms
       ✓ deletes the proved local and remote branch at their landed tips 616ms
       ✓ retains the remote branch when origin refuses its conditional deletion 875ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 954ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 972ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 708ms
       ✓ still refuses as not-landed when a branch file differs from local dev 644ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 434ms
   ✓ bkit worktrees setup — detached-HEAD linked worktree and read-only .git (16)
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 942ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 393ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 623ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 861ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 336ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 460ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 48140ms
   ✓ closed workflow runs do not supply a slop base to the full gate 406ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 441ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 1976ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 742ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 683ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 576ms
     ✓ numbers runs within the workflow's active run and per step 572ms
     ✓ a PASS test-run row records no failed tests 601ms
     ✓ preserves the formal result when local evidence capture is unavailable 712ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 349ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 772ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 646ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 504ms
     ✓ --since-pass-of skips failing runs and steps it does not name 786ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 607ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 350ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 414ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 400ms
     ✓ a failed importer search runs the whole check 380ms
     ✓ --changed-since=feature-base starts at the feature's start commit 470ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 359ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 625ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ uncommitted code blocks the receipt until it is committed 436ms
     ✓ only the required push gate records a receipt 379ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 353ms
   ✓ bkit tests red / green (61)
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 353ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 537ms
     ✓ per-test proof (5)
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 833ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 582ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 643ms
     ✓ takeover (8)
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 316ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 386ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 350ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 388ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 554ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 324ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 373ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 381ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 388ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 326ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 430ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 315ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 552ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 791ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 696ms
   ✓ touchedTests across build runs (9)
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 329ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (274 tests) 40724ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 662ms
     ✓ Try again is offered for every base verdict 463ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 502ms
   ✓ bkit decisions route (27)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 962ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 526ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 2292ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 984ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 756ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 3495ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1374ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1595ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1080ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1307ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 735ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 467ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1314ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 398ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route returns CHECK_HARM Run check and Skip check to Step 11 and routes Stop to stop 309ms
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 442ms
 ✓ .bkit/core/engine/commands/install/install.integration.test.ts (72 tests) 65083ms
   ✓ Scenario 5 — full install smoke against scratch consumer (1)
     ✓ bkit install --full against a clean consumer exits 0 and writes core mirrors 683ms
   ✓ #507 — full install writes core/ and shared/, never a template or a stray LICENSE.md (1)
     ✓ every payload file lands, no template does, and .bkit/LICENSE.md is the only LICENSE.md 895ms
   ✓ Scenario 5b — docs/roadmap.md is consumer-owned: bkit install never creates it (#380 matrix row 18) (1)
     ✓ `bkit install --full` against a clean consumer does NOT create docs/roadmap.md, and `bkit check` reports clean drift 1270ms
   ✓ Scenario 7 — bkit install subprocess exits 1 on Phase 3 blocker (P2.T9) (1)
     ✓ bkit install exits 1 when Phase 3 blocker detected + recovery line in output 616ms
   ✓ Scenario 8 — bkit install --auto-revert reverts on Phase 3 blocker (P2.T10) (1)
     ✓ --auto-revert: exits 1, auto-revert message present, Tier-1 writes reverted 684ms
   ✓ MCP config — fresh install and a consumer's own file (5)
     ✓ fresh install via bkit install --full (no --tracker) scaffolds .mcp.json with empty mcpServers 685ms
     ✓ bkit install --tracker=github seeds .mcp.json with only that tracker's entry 661ms
     ✓ bkit install --tracker=linear seeds .mcp.json with only that tracker's entry 769ms
     ✓ bkit install --tracker=jira seeds .mcp.json with only that tracker's entry 666ms
     ✓ re-install with no tracker (bkit owns no entry) leaves a consumer .mcp.json byte-for-byte unchanged 783ms
   ✓ cloud variants — wired trackers and host prerequisites (5)
     ✓ --tracker=jira --codex --auto=codex exits 0 and records codex 639ms
     ✓ --tracker=github --auto=cursor exits 0 and records cursor 563ms
     ✓ --tracker=github --opencode --auto=opencode in one run exits 0 and records opencode 651ms
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 584ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 673ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 634ms
     ✓ `bkit install --claude` writes no bkit-ci.yml, .vale.ini or hooks (templates); no .cursor 691ms
     ✓ `bkit check` after a --cursor-only install reports no drift (no false .claude drift) 1253ms
     ✓ `bkit install --tracker=github` alone switches the tracker on every installed host 2158ms
     ✓ `bkit install --tracker=linear` alone switches the tracker on every installed host 2186ms
     ✓ `bkit install --tracker=jira` alone switches the tracker on every installed host 2173ms
     ✓ `bkit install --claude --tracker=github` also re-renders the installed cursor host 2155ms
   ✓ opencodeProviders persist block — sequential installs (issue #281 Task 2) (1)
     ✓ two sequential installs: opencodeProviders = both, opencodeProvider = second 1422ms
   ✓ T10 — claudeAllowDerived survives a real install (1)
     ✓ records the resolved grant set, then updates it when allowed-domains shrinks 2065ms
   ✓ Scenario — Codex + Antigravity install side by side without conflict (#534) (6)
     ✓ combined `--codex --antigravity`: skills at separate paths, check green, advisory fires 1394ms
     ✓ separate `--antigravity` then `--codex`: both land at their own paths, check green 1977ms
     ✓ separate `--codex` then `--antigravity`: both land at their own paths, check green 1983ms
     ✓ a --codex install reports the private-key and .env shell-read protection status 701ms
     ✓ a --codex install tells the reader how to act on the private-key status 712ms
     ✓ the codex-setup private-key action is self-contained in a fresh consumer 675ms
   ✓ Scenario — tracker switch and active opencode provider removal leave check green (7)
     ✓ --tracker=linear then --tracker=github removes the first MCP entry everywhere 2208ms
     ✓ --tracker=jira then --tracker=github removes the first MCP entry everywhere 3226ms
     ✓ --tracker=linear then --tracker=jira removes the first MCP entry everywhere 2351ms
     ✓ --tracker=jira then --tracker=linear removes the first MCP entry everywhere 2354ms
     ✓ a linear entry the consumer edited survives the switch, with a warning 1420ms
     ✓ a jira entry the consumer edited survives the switch, with a warning 1491ms
     ✓ uninstall --opencode=<active> re-renders the agents to the remaining provider 2437ms
   ✓ 5.x package.json layout — the tracker survives the first re-render (1)
     ✓ bkit install on the flat bkit.issueTracker layout renders the tracker and check passes 2067ms
   ✓ #864 — project document starters and their index (4)
     ✓ ships ten optional document starters on fresh install 1489ms
     ✓ preserves the contents of a legacy managed document when reinstalling 1555ms
     ✓ registers an adopted starter without duplicating project rows 2190ms
     ✓ preserves indexed equivalents and warns about unsafe registration paths 2366ms
   ✓ #1079 — built package footprint for the guide, area map and form starters (3)
     ✓ built package installs the guide canonical map and three renamed form starters 1127ms
     ✓ built package upgrade preserves customised maps and form copies 1409ms
     ✓ built package reinstall preserves host tracker and guide choices 1667ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 36440ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 716ms
   ✓ preserves the requested event for selected-workflow verification 342ms
   ✓ requires selected other-workflow success at the exact pushed head 1056ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 575ms
     ✓ a CI selection keeps the failed job names, capstone left out 507ms
     ✓ saves no failed job count when no job failed 309ms
     ✓ filters branch and PR discovery by configured workflow and exact head 366ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 768ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 764ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 742ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 641ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1066ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 385ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 478ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 808ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 360ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 325ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 330ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 430ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 448ms
     ✓ CLI: verdict JSON, body scan, exit codes 326ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 647ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 451ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 452ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 471ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 329ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1176ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1052ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 328ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1100ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 322ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 363ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 303ms
 ✓ .bkit/core/engine/commands/land.test.ts (51 tests) 34427ms
   ✓ pushToDev (37)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 726ms
     ✓ runs code.ts through its declared gate in the built checkout 794ms
     ✓ runs code.ts through its declared gate in the built checkout 844ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 828ms
     ✓ runs an audit template's project-section change through bkit:gate:min 936ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 642ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 687ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 747ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 450ms
     ✓ runs the full gate for replayed debug code 587ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 844ms
     ✓ installs local dependencies against the built target tree 961ms
     ✓ runs the configured frozen install even without root dependencies 660ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 650ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 630ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 661ms
     ✓ never pushes local dev commits missing from origin/dev 636ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1446ms
     ✓ dev moved before every push: exhausted, nothing landed 2001ms
     ✓ any other refusal is returned, not retried 668ms
     ✓ pushToDev replays a commit range onto origin/dev 786ms
     ✓ a replay retries on the new dev when dev moved 1338ms
     ✓ pushToDev log line names what it lands 651ms
     ✓ runs no git hooks in the throwaway checkout, and says so 649ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 780ms
     ✓ a push that fails without a server answer is returned once, never retried 709ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1047ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 766ms
     ✓ lands from a clone whose fetch refspec omits dev 861ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 889ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 0 other active run(s) 2631ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 1 other active run(s) 1866ms
     ✓ runs bkit ci prose and bkit ci slop cleanly during landing with 2 other active run(s) 1846ms
     ✓ still blocks the push when a landing gate exits 0 after modifying a tracked file 810ms
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 1878ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (32 tests) 26173ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 320ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 364ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1310ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 386ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 584ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 1758ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1315ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1267ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 3790ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 3668ms
   ✓ a rerun decided in an earlier attempt does not decide the current round 585ms
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1045ms
   ✓ post-fix progress includes intermediate commits since the preceding step 3444ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 1942ms
   ✓ only tests pause early on stuck or worse progress 1546ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 561ms
   ✓ loops next rejects invalid workflow, debug loop names, bad group flags, missing outbox, and missing status or check rows 410ms
   ✓ loops next counts fix rounds for verify and tests and continues tests on stuck or worse when ask is false 1100ms
   ✓ loops next emits completedFixes + 1 for post-fix pauseAttempt at the loop limit 339ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 33902ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 472ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4268ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3378ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 805ms
     ✓ a genuinely new finding fails the gate 613ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 606ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 603ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 645ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 948ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 411ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 442ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 495ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 306ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 301ms
     ✓ --target=main refuses a change to an audit template's project section only 349ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 397ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 394ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 302ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 343ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 336ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 313ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 354ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 320ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 368ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 543ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 560ms
1-minute load 11.39, limit 0.00, waited 1 s — not started
1-minute load 11.39, limit 0.00, waited 1 s — not started
1-minute load 11.12, limit 0.00, waited 1 s — not started
[feat/test 86c662d] gate
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 26190ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 631ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 331ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 300ms
     ✓ commits a deleted literal file and a filename beginning with two dots 413ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 334ms
     ✓ --path records its commit on the run's record, like every other commit mode 475ms
     ✓ a recorded ledger commits only the rows the run appended 710ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 623ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 500ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 372ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 403ms
     ✓ under --mode=commit counts the squashed paths as something to commit 409ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 313ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2499ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 311ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 426ms
     ✓ real ledger append refuses supplied attribution without changing bytes 320ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 571ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 27676ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2237ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2096ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1519ms
     ✓ does not fall back through a malformed later success receipt 817ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 474ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 613ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 599ms
     ✓ a gate that has not finished leaves no failed receipt 575ms
     ✓ the restore step leaves another worktree's .failed file alone 433ms
     ✓ a pending attempt whose process is gone is not treated as running 1553ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1840ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1114ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 665ms
       ✓ runs at normal speed and says so when the lock script is too old 1223ms
       ✓ changes nothing when the variable is '' 1201ms
       ✓ changes nothing when the variable is '0' 1195ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 870ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1045ms
     ✓ requires proof even when the pushed increment changes no files 447ms
     ✓ ignores malformed receipts 491ms
     ✓ does not record a mutated tree 336ms
     ✓ does not record a committed tree 331ms
     ✓ records no proof for a failed gate or lighter gate 570ms
     ✓ requires integration proof when integration is declared 720ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1273ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 588ms
     ✓ invalidates proof when the gate definition changes 512ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 328ms
     ✓ passes opts.env only to the gate child process without mutating process.env 596ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 19725ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 2558ms
     ✓ a foreign commit made mid-run never reaches the remote 2546ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 2409ms
     ✓ push from a level local dev is a plain push 1178ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 2631ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 1638ms
     ✓ two records on dev: each push selects its own FID's commits 2481ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 961ms
     ✓ close commit tree excludes foreign files 1705ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 1614ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 16718ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 5312ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2559ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1796ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 661ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 724ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 560ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1817ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 692ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 737ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 1853ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 16848ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 310ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 449ms
     ✓ counts files committed since --base 393ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 609ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 311ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 450ms
     ✓ runs the --fallback gate even when no file changed, as it did before 502ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 307ms
     ✓ exits 4 when the gate could not run 484ms
     ✓ changed-since exits 81 with the holder read from the status file 571ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 478ms
     ✓ exits 1 when the gate exits 75 and writes no status file 472ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 416ms
     ✓ tests changed prints the waiting-for-room note while it waits 412ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1173ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1897ms
     ✓ lists a file the subagent committed after the last step-done commit 442ms
     ✓ lists the same file when it is left uncommitted 420ms
     ✓ leaves out a file only the previous step's own commit touched 465ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 501ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 693ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 444ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 616ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 694ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (330 tests) 88255ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 2111ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 346ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 396ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 317ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 313ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1802ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 653ms
     ✓ finishes a CI round only with its own failed job count 329ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 319ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 332ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 307ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 396ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 483ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 375ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 445ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 684ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 428ms
     ✓ --post needs --number; without --post there is no tracker key 305ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 339ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 470ms
     ✓ writeStepRow refuses when a recorded path changed 566ms
     ✓ writeStepRow appends its commit sha to the record 470ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 513ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (53)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 504ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 470ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 617ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1447ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 1230ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 1257ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 1654ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 993ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 891ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 581ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 457ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 756ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 319ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 309ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 330ms
     ✓ the tests step's finish passes its own group's and taken-over tests 479ms
     ✓ refuses a later code step that changes a BLOCKED change again 336ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 634ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 375ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 330ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 315ms
     ✓ the same contradicted finish run again adds no second task or row 365ms
     ✓ a mixed refusal names both tests and words the problem for each kind 370ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 356ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 571ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 431ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 564ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 549ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 374ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 386ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 504ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 333ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 495ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ does not count an artifact the run found committed when it started 356ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 356ms
     ✓ commits a bkit.workflows change that only rewords comments 392ms
     ✓ commits a package.json change outside bkit.workflows 327ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 543ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 712ms
     ✓ the gaps-remediate and holistic steps build the output too 1292ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 385ms
     ✓ an empty bkit:generate script counts as undeclared 390ms
     ✓ a step that is not a code step never runs bkit:generate 340ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 800ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 768ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 823ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 659ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 955ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 686ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 545ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 839ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 661ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 591ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 880ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1277ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 502ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 556ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 406ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 657ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 484ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 539ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 522ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 771ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 442ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 968ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 378ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 384ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 348ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1000ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 712ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 932ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 611ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 446ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 654ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 449ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 345ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 19445ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 799ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2434ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1894ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 997ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 2774ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 418ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 2966ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 1728ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 1789ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 553ms
     ✓ a resumed build run moves nothing 1068ms
     ✓ a third run moves run 2's files into build-run-2 545ms
     ✓ a name clash in build-run-n fails the start and moves nothing 474ms
     ✓ context brief --next returns group 1 after the move 956ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 12215ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 947ms
     ✓ refuses merged entry when current feature evidence cannot be read 310ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 400ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 15655ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 518ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 524ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 315ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2327ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 349ms
     ✓ resolves a pending ledger intent after its invocation is stale 368ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 5487ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 860ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1159ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 898ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 11589ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 591ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 12168ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 953ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 429ms
   ✓ postCommentOnce (13)
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 431ms
     ✓ invalidates missing corrupt and unsupported progress cache 549ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (133 tests) 9460ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 364ms
     ✓ keeps each context's own section banner and drops every other context's 784ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 310ms
   ✓ bkit context diff (10)
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 326ms
     ✓ --reset-log empties the step's clamp log before the record lands 494ms
   ✓ featureBase (#960) (7)
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 456ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 424ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 7207ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 495ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 710ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 321ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 9901ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 537ms
     ✓ requires a provider only for installed OpenCode agents: true 549ms
     ✓ exits 0 on a minimal consumer (no crash) 528ms
     ✓ prints [bkit-doctor] log prefix 525ms
     ✓ prints Payload roots line (WS5-T1) 552ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 1132ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 1244ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 641ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 333ms
     ✓ writes zero files (purely read-only — write-set assertion) 344ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 324ms
     ✓ reports opencode as absent when .opencode/ does not exist 350ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 515ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 371ms
     ✓ keeps singular provider: format when only one provider installed 334ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 492ms
     ✓ marks the active provider with (active) label in doctor output 502ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 18896ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2884ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2839ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 474ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 392ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 3258ms
     ✓ counters progress raises on repeats during closing or unknown after round one 1933ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1232ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1278ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 649ms
     ✓ counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round 311ms
     ✓ counters progress resets repeatTests after a clean holistic PASS and honours explicit --gate in loopTier 317ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (142 tests) 8407ms
   ✓ status resume suppresses gate rerun during verification recovery 702ms
   ✓ status resume reruns the gate after a lone rerun answer before build-decision finish 543ms
   ✓ decisions route --rerun repeated after an interrupted gate rerun routes to the gate without a second answer 671ms
   ✓ status resume and repeated decisions route --rerun recover an interrupted gate rerun after a headless automatic Stop 1491ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 825ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 758ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (13 tests) 5971ms
   ✓ workflow progress command wiring (13)
     ✓ progress loop attempts and grants 724ms
     ✓ workflow progress command wiring progress specialized completion producers 2741ms
     ✓ workflow progress command wiring progress gate only completions 427ms
     ✓ progress excludes noncompletions 934ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (73 tests) 7383ms
   ✓ tasks rejects escaped plan green and decision inputs before reading or ticking 1070ms
   ✓ bkit tasks takeover (28)
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 1009ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 385ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > ignores unreadable Codex rollouts outside the run window unless the run names them
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > keeps an unreadable archived copy of a known Codex descendant in scope after close
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > A Codex rollout that cannot be read while listing makes the host's idle null
[bkit-telemetry] chat file rollout-2026-12-01T10-00-00-0199a1b2-0000-7000-8000-0000000000b2.jsonl.zst not read: Unknown frame descriptor

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when a subagent chat of a single-host run cannot be read
[bkit-telemetry] chat file agent-1.jsonl not read: EACCES: permission denied, open 'agent-1.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > chatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (145 tests) 6066ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 349ms
   ✓ vitest.setup.ts host session isolation (3)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 2115ms
     ✓ vitest.setup.ts isolates HOME and XDG_DATA_HOME so Antigravity, OpenCode, and Cursor chat stores stay empty under real process ancestry 813ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 685ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 438ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 5593ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 390ms
     ✓ commits only a literal filename containing pathspec characters 1289ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1203ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 2205ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 5301ms
   ✓ repo facts on a real repository (6)
     ✓ a host-made linked worktree holds the run 306ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1357ms
     ✓ runGit names ENOBUFS when output passes the limit 569ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 564ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 705ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 4812ms
   ✓ bkit review unit (27)
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 448ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 601ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 329ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 6559ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 892ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 959ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 994ms
     ✓ never touches the main checkout and never pushes its local dev commits 972ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 319ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 910ms
     ✓ a refused dev push is logged, never fails the close 954ms
     ✓ an unreachable remote is logged, never fails the close 376ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (96 tests) 4862ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 313ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 559ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 4155ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 321ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1300ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 641ms
     ✓ without --phase grades, writes no rows and says so 562ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 2963ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 1754ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 639ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2712ms
(node:92579) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 826ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 599ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (82 tests) 1561ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 1751ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 401ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 344ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (61 tests) 1474ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 1184ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 456ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 1029ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1184ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (57 tests | 3 skipped) 1066ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (445 tests) 972ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 792ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 998ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 507ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 309ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 410ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 584ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (146 tests) 647ms
   ✓ buildSummary (41)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 324ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 229ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 169ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 335ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 218ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 293ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

 ✓ .bkit/core/engine/ledgers/status.test.ts (40 tests) 104ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-hb6zOw/nonexistent.md — skipping .claude/agents/bkit-foo.md

 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 95ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > block-merge skip is seedable even though disk carries consumer prose outside the block
[bkit-upgrade] upgrade (merge): docs/foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — skippedSeedable (#459) > a consumer edit survives a no-op upgrade and is a conflict on the next template change
[bkit-upgrade] conflict: .bkit/scripts/bkit-foo.sh — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > template with a slash-prefixed HTML marker (// <!-- bkit:start -->) is classified html-comment, not slash-comment (site-9 mis-classification trap)
[bkit-upgrade] upgrade (merge): weird.js

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > a marker-less consumer file gets the block appended, its own content kept
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > runUpgrade — markered-text (#422) > the shipped hook template upgrades to its generated form: shared parts spliced into the block
[bkit-upgrade] upgrade (merge): .claude/hooks/gateguard.cjs

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: auto-applies non-conflicting changes
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: does NOT overwrite consumer drift (conflict preserved)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 97ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 56ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 53ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 65ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 50ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 43ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (24 tests) 47ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 57ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 22ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 25ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 17ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 35ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 4ms

 Test Files  82 passed (82)
   Affected  82 of 281 test files (related to 6 files)
      Tests  6219 passed | 3 skipped (6222)
   Start at  07:47:57
   Duration  373.99s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798494476295-51643-8be2a91f50f1-r7elLk/reports/vitest-51925.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/steps.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops

 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1089ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 323ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 106ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 52ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (127 tests) 17021ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2827ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2749ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 468ms
   ✓ fix-loop tier selection (9)
     ✓ counters progress sums build-group-gate failures with loop verify and preserves legacy check/fix including build-failure-remediate 326ms
     ✓ counters progress carries a prior raise only into matching owner-granted rounds after the limit 2792ms
     ✓ counters progress raises on repeats during closing or unknown after round one 1708ms
     ✓ counters progress returns to normal after 4 → 4 → 1 failures without repeats on ordinary rounds 1065ms
     ✓ counters progress selects normal on round one and raises on stuck or worse in all four eligible loops 1153ms
     ✓ counters progress keeps holistic completedRounds active-run scoped while resetting alreadyRaised after clean PASS 594ms
     ✓ counters progress keeps fix round one normal with null rowTrend when prior checks ran without a fix round 383ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (274 tests) 35398ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 681ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 310ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 309ms
     ✓ recommends Try again when the last round made progress 341ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 305ms
     ✓ Try again is offered for every base verdict 363ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 407ms
   ✓ bkit decisions route (27)
     ✓ decisions route sends holistic retry pauses to Step 9 subStep 1 while keeping verify and holistic gateRerun subSteps 889ms
     ✓ decisions route recovers missing verification commits without an allowance or tick 519ms
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 1885ms
     ✓ decisions check preserves raised-tier Try again wording on resume and decisions counts --loop=fix recommends raised Try again while keeping soak at Stop 726ms
     ✓ decisions counts --loop=fix words Q1 so yes accepts Try again when recommending a raised attempt 362ms
     ✓ decisions counts recommends Try again at the raised tier for build.tests stuck or worse within fix-round limit and decisions route grants only on completed fix rounds 2551ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1019ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 1135ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 781ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 953ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 568ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 342ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1063ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 310ms
   ✓ decisions route — UNSETTLED and CHECK_HARM (9)
     ✓ decisions route stops CHECK_HARM without owner approval and decisions check refuses Recommended option or Accept on CHECK_HARM and UNSETTLED 339ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (330 tests) 59245ms
   ✓ steps finish build-plan-verify refuses --plan and --green paths traversing or symlinked outside cwd 2314ms
   ✓ steps finish build-plan-tasks without --plan refuses to read a symlinked or outside-checkout runPlanPath target 416ms
   ✓ steps finish CODE_STEPS guard escaping runPlanPath symlinks and refuse uncontained --plan on gaps-remediate 467ms
   ✓ steps finish build-plan-verify refuses nested worktree plan and green paths from main checkout 363ms
   ✓ steps finish build-plan-verify accepts absolute plan and green paths through a symlinked checkout root 315ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1952ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 569ms
   ✓ bkit steps finish (34)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 302ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 439ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 308ms
     ✓ writeStepRow refuses when a recorded path changed 340ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 528ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (53)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 331ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 361ms
     ✓ fix-step tier telemetry (5)
       ✓ steps finish rejects invalid trend or tier values and fails loudly when raised pin is unconfigured 1004ms
       ✓ steps finish returns raised twin in reask.agent on exit 5, 6, and 11 and blocks --field overrides via CORE_ROW_KEYS 840ms
       ✓ steps finish records build.challenge trend with tier normal via challenge-merge on resume, excludes non-challenge groups, and refuses raised tier 856ms
       ✓ steps finish strips tier and trend on non-challenge groups and strips trend on challenge round 1 962ms
       ✓ steps finish records trend, tier, model, and effort on raised and normal fix-step rows 608ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 501ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 342ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 308ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 426ms
     ✓ the tests step's finish passes its own group's and taken-over tests 354ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 338ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 355ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 409ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 326ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 444ms
     ✓ the gaps-remediate and holistic steps build the output too 710ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 445ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 435ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 434ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 301ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 430ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 358ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 428ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 316ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 323ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 473ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 714ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 331ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 375ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 388ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 555ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 303ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 614ms
   ✓ bkit steps finish — compaction advice (9)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 705ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 401ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 489ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 319ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 335ms

 Test Files  7 passed (7)
      Tests  929 passed (929)
   Start at  07:54:12
   Duration  59.91s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798494476295-51643-8be2a91f50f1-r7elLk/reports/vitest-8323.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/counters.test.ts .bkit/core/engine/commands/workflow/counters.ts .bkit/core/engine/commands/workflow/steps.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/counters.js dist/commands/workflow/steps.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1192-feature-fix-loops
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
