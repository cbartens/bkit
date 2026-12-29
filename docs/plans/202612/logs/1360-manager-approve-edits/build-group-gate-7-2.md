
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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 84667ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 544ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1037ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 605ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 1340ms
     ✓ continues only the explicitly recorded target through the public merge command 910ms
     ✓ fetches the unseen feature head before classifying the base 646ms
     ✓ fast forwards the feature before either base path is chosen 1315ms
     ✓ merges divergent feature tips without rebasing either side 785ms
     ✓ continues the feature merge before starting a dev merge 1203ms
     ✓ publishes local code with a CI running head before bookkeeping 1395ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 1726ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 1167ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 847ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 595ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 1149ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 535ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 633ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 931ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 585ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 599ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 382ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 429ms
   ✓ branches sync (37)
     ✓ Path B once dev moved; --head checks a given commit 313ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 331ms
     ✓ --merge-docs merges dev when docs/ is behind 387ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 385ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 533ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 541ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 449ms
     ✓ --merge-docs skips an empty bkit:generate script 451ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 345ms
     ✓ --merge-docs never merges on dev itself 307ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 453ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 436ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 419ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 471ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 626ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 989ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 830ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 516ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 642ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 811ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 568ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 716ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 506ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 651ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 616ms
     ✓ sync writes --sentinel under a linked folder inside the repository 571ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 577ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 622ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 610ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 340ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 1613ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 450ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 427ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 565ms
     ✓ a failed install stops ship (16) 515ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 519ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 547ms
     ✓ exits 10 when the fetch fails 402ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded file type changes in the shared landed comparison 353ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 620ms
     ✓ names only the file whose branch version never reached dev 570ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 556ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 638ms
   ✓ branches land (29)
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1243ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1226ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1438ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1443ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3081ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3811ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 513ms
     ✓ local: names unpushed dev as the cause when the branch carries it 576ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 546ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1346ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1223ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 910ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4465ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1224ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1258ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1188ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 998ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 696ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 1855ms
     ✓ land removes the worktree when only the copied .env is untracked 1602ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1279ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1408ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2211ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1823ms
     ✓ landPr refuses a main-based PR without retrying 508ms
     ✓ landPr refuses when the PR base is unknown 491ms
     ✓ PR not open (closed): stops (17) at once, no retry 638ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 131275ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 436ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 409ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 332ms
       ✓ workflows start writes a session row with platform unknown when no host is found 345ms
       ✓ a run resumed in another host gets a second session row naming that host 596ms
   ✓ bkit workflows handover (62)
     ✓ handover --push commits the record when a copy entry points outside the checkout 303ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 301ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 699ms
     ✓ --flush with nothing to record commits and pushes nothing 335ms
     ✓ --flush carries the named worktree's logs into the dev commit 654ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 780ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1210ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 991ms
     ✓ closePr titles the PR by the record it carries 1006ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11962ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1565ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1989ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 960ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1050ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1117ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1276ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1199ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1805ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11964ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1289ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1282ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2046ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1328ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1379ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1592ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1650ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1308ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1113ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1289ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1158ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2043ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2033ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2153ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1330ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1191ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2015ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1358ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1382ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 375ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 428ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 368ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 329ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1049ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1262ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1271ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1376ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 960ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1077ms
     ✓ --push on dev never carries a row whose references name another feature 1069ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1374ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2208ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1138ms
     ✓ --push commits in the named worktree, not the checkout it runs from 551ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2895ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 459ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 673ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 630ms
     ✓ a second run's record does not let this FID's close commit 306ms
     ✓ record is present after workflows close and before the push 644ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1303ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1315ms
       ✓ a run closed by workflow-failed keeps no parked copy 1531ms
       ✓ a run closed by workflow-done keeps no parked copy 1543ms
       ✓ a FAILED run gets no row 1513ms
       ✓ a DONE run gets no row 1548ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1673ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 447ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 427ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 834ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 701ms
     ✓ puts each --line after the summary, in flag order 1010ms
     ✓ --summary prints the file and keeps a copy in --outbox 661ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 700ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 391ms
     ✓ a folder outside the outbox sessions folder is kept 386ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 352ms
     ✓ a resumed start with another session keeps the run's first link 553ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 306ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1203ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 543ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1616ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 1175ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2041ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 567ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 402ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 645ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 511ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 583ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 747ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 304ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 150494ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 766ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 6206ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 609ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 510ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 503ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 582ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 868ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1039ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 522ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 399ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 435ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 497ms
     ✓ design installs dependencies like build and debug 433ms
     ✓ plan installs dependencies like build and debug 413ms
     ✓ design stops on a failed install (5) 489ms
     ✓ plan stops on a failed install (5) 497ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 419ms
     ✓ tracks origin/feat/{fid} when only the remote has it 459ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 407ms
     ✓ reports a package manager that could not run (127) apart from a failed install 480ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 827ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 1498ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 1411ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 1007ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1084ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1039ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 1308ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1137ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1049ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 950ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 806ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 838ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1188ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1312ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1247ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1330ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1375ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1326ms
     ✓ build: a leftover in a path with a space is set aside 1262ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1121ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1113ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1513ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1284ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1237ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1304ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1265ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1147ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1242ms
     ✓ build: restoring a file over a fully saved directory succeeds 1255ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1206ms
     ✓ build: saves an ignored submodule commit alone 1831ms
     ✓ build: saves an ignored submodule commit beside a source edit 1970ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2385ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1464ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1556ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 874ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 899ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1186ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1065ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1258ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1116ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1207ms
     ✓ build: honors a stable excludes file with different case in the config 1146ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 879ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1394ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1296ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1318ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1174ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1178ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 1812ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1155ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1483ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1195ms
     ✓ build: a submodule with a changed commit survives resume 1981ms
     ✓ build: a submodule with an inner edit survives resume 1975ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1947ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1704ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1532ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1674ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1877ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 352ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1371ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1347ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1383ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1661ms
     ✓ commits leftovers when a copy entry points outside the checkout 1616ms
     ✓ never commits the entries setup copies in from the main checkout 1619ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1706ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 901ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1028ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1123ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1191ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1107ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1220ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1477ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1980ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 3137ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 790ms
     ✓ leaves a clean worktree's history alone 1834ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 3716ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3064ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3008ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3333ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3675ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2842ms
     ✓ does not mark a resumed worktree it did not create 1271ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1093ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 841ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 372ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 302ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 316ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 516ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 950ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1410ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 772ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 172097ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 395ms
     ✓ install --claude does not write Serena or graphify examples 469ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 307ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 311ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 320ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 329ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 1129ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 1127ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 1139ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 1906ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 1805ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 1753ms
     ✓ malformed .mcp.json fails install instead of being overwritten 329ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 1613ms
     ✓ an adopted copy of every template survives upgrade and check 1864ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 1606ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 1614ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 595ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 2265ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 1318ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 977ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 1313ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 2214ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 1619ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 1472ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 2681ms
     ✓ branded script migration is idempotent and dry-run writes nothing 2743ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 2020ms
     ✓ a dry-run hook and CI token migration writes nothing 935ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 2284ms
     ✓ a second check-name migration writes nothing 2469ms
     ✓ a dry-run check-name migration writes and moves nothing 960ms
     ✓ a second Vale migration and a dry run write nothing 2291ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 1700ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 1844ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2346ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1605ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1485ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1584ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1586ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1273ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1221ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1291ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 1538ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2021ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 1832ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1081ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ passes -w when the consumer is a pnpm workspace root 324ms
     ✓ starts the package runner for the install and the re-exec 523ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 1907ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2350ms
     ✓ migrates legacy ownership without changing project text or core ownership 3094ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2165ms
     ✓ previews project document migration without mutating the checkout 1259ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2519ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1430ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1571ms
     ✓ install names the missing root lint-staged config under its own log prefix 1856ms
     ✓ check names the missing root lint-staged config under its own log prefix 1584ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1338ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1649ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1672ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 1802ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1543ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3223ms
     ✓ upgrade names each retired entry it removed 1672ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1786ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3824ms
     ✓ upgrade over a contained settings file changes only the retired line 2389ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1913ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 3598ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 3962ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 7162ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 1869ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 5544ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 9221ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2708ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2491ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2277ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2220ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 8244ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ customised local guides forms and project rules survive upgrade 2121ms
     ✓ resolved migration repeats with identical repository bytes 3023ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 636ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 387ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 417ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 422ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 330ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 463ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 910ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 508ms
     ✓ --post needs --number; without --post there is no tracker key 421ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 903ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 3945ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1990ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5439ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 523ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1047ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 653ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 548ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1100ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 4589ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 5919ms
     ✓ steps finish bounds generation and records timeout without committing 1229ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1192ms
     ✓ the gaps-remediate and holistic steps build the output too 1727ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 497ms
     ✓ a step that is not a code step never runs bkit:generate 485ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1509ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1588ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1349ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 506ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 588ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 996ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 554ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 715ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 544ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 857ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 641ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 649ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 596ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 589ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 615ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 976ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 382ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 371ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 370ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 726ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 921ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 608ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 476ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 651ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 474ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 361ms
     ✓ refuses a code conflict and aborts the rebase on the spot 383ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 598ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 357ms
     ✓ produces byte-identical output to merge=union 985ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 732ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 613ms
     ✓ refuses a lockfile whose regenerate command fails 435ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 695ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 685ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 527ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 515ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 648ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 874ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 478ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1155ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1480ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 399ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 661ms
     ✓ --mode=abort pushes when the branch has no open PR 456ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 466ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 307ms
     ✓ --open-pr carries the MCP answer and skips gh 487ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 714ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 819ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2143ms
     ✓ skip-ci HEAD on the replay is refused 680ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1514ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 453ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 857ms
     ✓ a fetch that fails exits 10 494ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 643ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 373ms
     ✓ scan-diff attributes deletion to its old test ins… 365ms
     ✓ scan-diff consumes each moved assertion once and … 382ms
     ✓ scan-diff does not match identical assertions fro… 383ms
     ✓ scan-diff does not match the same leaf test name … 372ms
     ✓ scan-diff does not match a same-named test with d… 407ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 471ms
     ✓ scan-diff ignores a removed comment in a test file 428ms
     ✓ scan-diff ignores an assertion moved within the file 421ms
     ✓ scan-diff still reports a removed assertion 422ms
     ✓ scan-diff reports an assertion re-added only outside the test file 433ms
     ✓ scan-diff finds an added pytest mark skip 484ms
     ✓ scan-diff finds an added unittest skip 431ms
     ✓ scan-diff finds an added bare skip call 460ms
     ✓ scan-diff ignores a quoted skip in a documentation file 428ms
     ✓ scan-diff ignores a marker literal in a non-test source file 476ms
     ✓ scan-diff ignores an assertion whose expectation changed 464ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 435ms
     ✓ scan-diff reports a deleted test file 445ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 373ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 413ms
     ✓ reports undeclared and runs nothing with an empty script 425ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 503ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 634ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 439ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 4326ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3480ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3641ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4992ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2394ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1226ms
     ✓ uses tested on a local formal row with no source discriminator 3226ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4419ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5137ms
     ✓ diagnostic comparison runs each unchanged failed file once 1413ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1305ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 698ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1065ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1250ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2278ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1250ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5128ms
     ✓ does not attribute a later report generation to the original suite 2408ms
     ✓ compares distinct classes in one file with one runner invocation 2474ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4488ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1243ms
     ✓ keeps gate generations separate across resume and reused log retries 2678ms
     ✓ recognizes passing reports and custom logs by captured provenance 1853ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 588ms
     ✓ a failing file absent at the base commit is the branch's 315ms
     ✓ a failed base install reads unknown and removes the worktree 322ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 478ms
     ✓ copies the worktreeCopy entries into the base checkout 470ms
     ✓ a base file run that writes no report reads unknown 465ms
     ✓ a CI run that cannot settle the base falls back to the local run 2788ms
     ✓ a pull_request-event CI run at the base sha does not settle none 557ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 568ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 524ms
     ✓ the base test run does not inherit the hooks-off git config 543ms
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
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 91855ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1281ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 375ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 466ms
     ✓ aborts a rebase only when one is in progress 565ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 499ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 419ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 520ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 551ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 393ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 522ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 347ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 890ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 319ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1009ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1507ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 662ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 597ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 549ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 627ms
     ✓ skips an error file in the log folder that is a directory 645ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 629ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 588ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 561ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 311ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 496ms
     ✓ a debug run in SOAK mode always needs a handover 362ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 731ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 688ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3843ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 465ms
       ✓ counts subagents of an earlier chat the run's session rows name 442ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1046ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 549ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1202ms
       ✓ records no context block, and still closes, outside a Claude Code session 544ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 500ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 760ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 499ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 525ms
     ✓ records ending held and publish false on the workflow-done row 440ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 333ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 449ms
     ✓ an unwritable stats path is logged and never fails the close 418ms
     ✓ appends the completeness row before the workflow-done row 452ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 442ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 458ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 711ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 653ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 574ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1209ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 360ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 375ms
     ✓ --number without --outbox is a usage error 351ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1543ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3420ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1752ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1289ms
     ✓ a close that landed releases the lock 1684ms
     ✓ removes the worktree before it releases the lock 1717ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 183 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 557ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2575ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 997ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 842ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 308ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 314ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 311ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 697ms
     ✓ numbers runs within the workflow's active run and per step 776ms
     ✓ tests run --file records the tested snapshot on its test-run row 304ms
     ✓ a PASS test-run row records no failed tests 646ms
     ✓ preserves the formal result when local evidence capture is unavailable 806ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 783ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 585ms
     ✓ --since-pass-of skips failing runs and steps it does not name 839ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 563ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 384ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 374ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 393ms
     ✓ a failed importer search runs the whole check 385ms
     ✓ --changed-since=feature-base starts at the feature's start commit 452ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 340ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 325ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 452ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 622ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 635ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 320ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 310ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 442ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 476ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 427ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 539ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 480ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 318ms
     ✓ green: lists each gap kind, with the runner output 326ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 560ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 404ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 381ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 800ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 375ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 412ms
     ✓ explicit `bkit help` prints the same usage and exits 0 422ms
     ✓ `bkit check --claude` (stray module flag) errors 396ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 377ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 913ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 868ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 27711ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 434ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 426ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3153ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 746ms
     ✓ a genuinely new finding fails the gate 590ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 512ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 510ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 643ms
     ✓ runs an audit template's project-section change through bkit:gate:min 804ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 743ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 813ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 793ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 443ms
     ✓ runs the full gate for replayed debug code 592ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 851ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 561ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 657ms
     ✓ a push that fails without a server answer is returned once, never retried 498ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1007ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 702ms
     ✓ lands from a clone whose fetch refspec omits dev 660ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 616ms
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 547ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 783ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 310ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1201ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 400ms
     ✓ setup adopts a clean detached-HEAD linked worktree when a stale detached worktree path holds an unrelated repository rebasing feat/{fid} 546ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 27163ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 548ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1737ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2065ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 442ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1343ms
     ✓ a third run moves run 2's files into build-run-2 769ms
     ✓ a name clash in build-run-n fails the start and moves nothing 648ms
     ✓ context brief --next returns group 1 after the move 1119ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 1894ms
     ✓ vitest — with no report path the test file is left as it was 1084ms
     ✓ a run naming files of two kinds is refused as a usage error 510ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 655ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 685ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 406ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 469ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30656ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 41717ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 913ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 663ms
     ✓ a CI selection keeps the failed job names, capstone left out 346ms
     ✓ filters branch and PR discovery by configured workflow and exact head 364ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 775ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 411ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 568ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1013ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 438ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 406ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 369ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 490ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 530ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 574ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 545ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 374ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1169ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 359ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 460ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 320ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 329ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1500ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 335ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 322ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 346ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 340ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 316ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 355ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 26528ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1889ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1751ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1647ms
     ✓ does not fall back through a malformed later success receipt 958ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 557ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 662ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 679ms
     ✓ a gate that has not finished leaves no failed receipt 475ms
     ✓ the restore step leaves another worktree's .failed file alone 475ms
     ✓ a pending attempt whose process is gone is not treated as running 1670ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1621ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 334ms
     ✓ does not record a committed tree 338ms
     ✓ records no proof for a failed gate or lighter gate 582ms
     ✓ requires integration proof when integration is declared 643ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1087ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 23595ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 350ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 463ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 370ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1701ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 560ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 845ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2058ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1449ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1323ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 3600ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 3111ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 855ms
   ✓ post-fix progress includes intermediate commits since the preceding step 2793ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 1433ms
   ✓ only tests pause early on stuck or worse progress 1261ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 432ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2627ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1983ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 673ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1013ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 577ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2005ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 926ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 860ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 647ms
     ✓ counts files committed since --base 315ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 378ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 407ms
     ✓ runs the --fallback gate even when no file changed, as it did before 409ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
   ✓ test-proof (WS-2) (30)
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1491ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 331ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1540ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 333ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1392ms
     ✓ re-runs replay when file-level helper or candidate pass state changes and enforces the 4-checkout budget across reused EXIT.AGENT_WAIT receipts 2065ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 6523ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 389ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1042ms
     ✓ a refused dev push is logged, never fails the close 995ms
     ✓ an unreachable remote is logged, never fails the close 333ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (139 tests) 8769ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 346ms
     ✓ writes zero files (purely read-only — write-set assertion) 346ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 385ms
     ✓ reports opencode as absent when .opencode/ does not exist 364ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ preserves verdictOwnerRequired across empty-body and unparsed-heading malformed retries 388ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 8172ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 2575ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 2546ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 397ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 469ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 665ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 344ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 5184ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 5352ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1319ms
     ✓ runGit names ENOBUFS when output passes the limit 516ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 549ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 986ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 4273ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 146 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 47 lines omitted. Dropped content was NOT read.
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 636ms
     ✓ finishes a CI round only with its own failed job count 317ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 395ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 400ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 403ms
   ✓ bkit steps finish (34)
     ✓ steps finish refuses route=continue that decisions skip would refuse 369ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 451ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1117ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 906ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 2815ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 471ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 375ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 385ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 413ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 770ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 3614ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 5108ms
     ✓ steps finish bounds generation and records timeout without committing 1169ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 849ms
     ✓ the gaps-remediate and holistic steps build the output too 1116ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 339ms
     ✓ a step that is not a code step never runs bkit:generate 321ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1043ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 998ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 998ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 433ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 429ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 804ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 475ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 521ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 442ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 562ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 486ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 521ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 460ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 447ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 449ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 827ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 340ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 314ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 344ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 922ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1094ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 685ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 532ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 670ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 432ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 307ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 304ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ tag on a commit no origin branch holds → gates run 503ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 374ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 315ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 331ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 389ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 409ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 380ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 360ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 336ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 332ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 352ms
     ✓ .husky/pre-push: a gate fails → no disk prune 336ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 336ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 310ms
     ✓ bkit check fails → the push stops before any gate runs 302ms
     ✓ the dependency audit runs before any gate, when its script is present 350ms
     ✓ no dependency-audit script → skipped, the gates still run 366ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 417ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 367ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 392ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 373ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 448ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 415ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 458ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 392ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 334ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 342ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 427ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 455ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1272ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1282ms
     ✓ base fetch fails → warns, gates run 1736ms
     ✓ dev push → no PR lookup 1225ms
     ✓ min push of a conflicting PR → blocked 1744ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 456ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 332ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1036ms
     ✓ --flush with nothing to record commits and pushes nothing 494ms
     ✓ --flush carries the named worktree's logs into the dev commit 957ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1384ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1616ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1598ms
     ✓ closePr titles the PR by the record it carries 1344ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12717ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2188ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2411ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1408ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1512ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1489ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1457ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1467ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2325ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12395ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1409ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1516ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1287ms
     ✓ --push commits in the named worktree, not the checkout it runs from 665ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3647ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 528ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 864ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 813ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1542ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1557ms
       ✓ a run closed by workflow-failed keeps no parked copy 1339ms
       ✓ a run closed by workflow-done keeps no parked copy 1334ms
       ✓ a FAILED run gets no row 1635ms
       ✓ a DONE run gets no row 1624ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1273ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 388ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 865ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 331ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 709ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 300ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 924ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 336ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 330ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 375ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (16 tests) 30377ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 2716ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3008ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1540ms
     ✓ a failed deferral keeps every item listed for the retry 2910ms
     ✓ the local landing deferral command runs as documented 2504ms
     ✓ CLI decision provenance survives persistence and resume 2819ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 2733ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 2810ms
     ✓ malformed .mcp.json fails install instead of being overwritten 549ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 2358ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
     ✓ a refused --continue carries git's own reason 408ms
     ✓ refuses a code conflict and aborts the rebase on the spot 315ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 591ms
     ✓ produces byte-identical output to merge=union 725ms
     ✓ restores a trailing newline so the next append starts on its own line 415ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 449ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 644ms
     ✓ refuses a lockfile whose regenerate command fails 367ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 620ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 633ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 377ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 447ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 534ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 678ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 422ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 335ms
       ✓ runs (0) with the landed path count once dev moved 628ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 341ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 450ms
         ✓ compares with origin/dev when local dev is behind it 612ms
         ✓ names the ref it skipped on when local dev and origin/dev match 346ms
         ✓ errors (2) when --against is given as well 339ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 691ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 964ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1295ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 328ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 540ms
     ✓ --mode=abort pushes when the branch has no open PR 407ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 327ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 319ms
     ✓ --open-pr carries the MCP answer and skips gh 408ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 663ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 737ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1916ms
     ✓ skip-ci HEAD on the replay is refused 517ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1201ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 439ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 739ms
     ✓ a fetch that fails exits 10 320ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 455ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 394ms
     ✓ scan-diff attributes deletion to its old test ins… 397ms
     ✓ scan-diff consumes each moved assertion once and … 430ms
     ✓ scan-diff does not match identical assertions fro… 356ms
     ✓ scan-diff does not match the same leaf test name … 355ms
     ✓ scan-diff does not match a same-named test with d… 392ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 449ms
     ✓ scan-diff ignores a removed comment in a test file 361ms
     ✓ scan-diff ignores an assertion moved within the file 316ms
     ✓ scan-diff still reports a removed assertion 312ms
     ✓ scan-diff reports an assertion re-added only outside the test file 341ms
     ✓ scan-diff finds an added pytest mark skip 404ms
     ✓ scan-diff finds an added unittest skip 369ms
     ✓ scan-diff finds an added bare skip call 364ms
     ✓ scan-diff ignores a quoted skip in a documentation file 357ms
     ✓ scan-diff ignores a marker literal in a non-test source file 331ms
     ✓ scan-diff ignores an assertion whose expectation changed 327ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 323ms
     ✓ scan-diff reports a deleted test file 415ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 307ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 376ms
     ✓ reports undeclared and runs nothing with an empty script 376ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 464ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 555ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 352ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 521ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2262ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 827ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 822ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 301ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 621ms
     ✓ numbers runs within the workflow's active run and per step 582ms
     ✓ a PASS test-run row records no failed tests 537ms
     ✓ preserves the formal result when local evidence capture is unavailable 779ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 766ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 575ms
     ✓ --since-pass-of skips failing runs and steps it does not name 846ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 587ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 388ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 391ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 370ms
     ✓ a failed importer search runs the whole check 406ms
     ✓ --changed-since=feature-base starts at the feature's start commit 440ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 352ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 300ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 314ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 494ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 694ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 591ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 365ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 324ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 391ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 438ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 444ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 575ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 340ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 539ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 358ms
     ✓ green: lists each gap kind, with the runner output 330ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 531ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 358ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 339ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 650ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 337ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 380ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 30229ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (52 tests) 28590ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 449ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8214ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8172ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 1387ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 400ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 29406ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 407ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 449ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 2584ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 678ms
     ✓ a genuinely new finding fails the gate 500ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 466ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 462ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 350ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 330ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 381ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 314ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 488ms
     ✓ counts files committed since --base 349ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 577ms
     ✓ runs nothing and exits 0 when no file changed 325ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 319ms
> [bkit] TRUNCATED HERE — 771 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's linear entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's jira entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] strip-json-scope: .mcp.json

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's github entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's linear entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > deletes the file when bkit's jira entry was all it held
[bkit-uninstall-test] absent: .cursor/hooks.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/cli.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .cursor/rules/bkit-rules.mdc (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .cursor/mcp.json
[bkit-uninstall-test] prune empty dir: .cursor

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes a 100%-bkit markered-text file (residual == shipped scaffold, not a dead husk)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after strip): .claude/hooks/bkit-preflight.sh
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .claude/hooks
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves a markered-text file when the consumer added content outside the block
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] strip-block: .claude/hooks/bkit-preflight.sh
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes opencode.json on full uninstall (renders @@sentinel@@ keys before strip-scope)
[bkit-uninstall-test] delete (empty after JSON scope strip): .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .opencode

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > deletes opencode.json holding every provider block and tracker entry earlier installs left
[bkit-uninstall-test] delete (empty after JSON scope strip): .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .opencode

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a github tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a linear tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > keeps a provider block and a jira tracker entry the consumer edited, whole, and their own entries
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — 100%-bkit residual + opencode scope (4.6.2) > preserves opencode.json when the consumer added their own key
[bkit-uninstall-test] strip-json-scope: .opencode/opencode.json
[bkit-uninstall-test] absent: .opencode/plugin/bkit-gateguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-readguard.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-guardrails.js (file not found — nothing to do)
[bkit-uninstall-test] absent: .opencode/plugin/bkit-rules.js (file not found — nothing to do)

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > deletes .bkit/version on a full/core uninstall (bkit install-state, zero-footprint)
[bkit-uninstall-test] absent: AGENTS.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitignore (file not found — nothing to do)
[bkit-uninstall-test] absent: .gitattributes (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/.env.example (file not found — nothing to do)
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
[bkit-uninstall-test] absent: .agents/context.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)
[bkit-uninstall-test] prune empty dir: .bkit

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — .bkit/version install-state (4.6.3) > keeps .bkit/version on a targeted (non-core) uninstall
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-preflight.sh (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-gateguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-readguard.cjs (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/hooks/bkit-guardrails.cjs (file not found — nothing to do)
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1073ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 947ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 23384ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 629ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 301ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 320ms
     ✓ commits a deleted literal file and a filename beginning with two dots 330ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 338ms
     ✓ --path records its commit on the run's record, like every other commit mode 472ms
     ✓ a recorded ledger commits only the rows the run appended 502ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 597ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 486ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 333ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 343ms
     ✓ under --mode=commit counts the squashed paths as something to commit 318ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2124ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 322ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 345ms
     ✓ real ledger append refuses supplied attribution without changing bytes 300ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 521ms
(node:42909) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (64 tests) 648ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 902ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 776ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 636ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 14444ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 493ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 493ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 324ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 308ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2200ms
     ✓ resolves a pending ledger intent after its invocation is stale 314ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 4956ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 774ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1053ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 842ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 256ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 276ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (29 tests) 153ms
(node:44947) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:44947) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 87ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 331ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 176ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 115ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 136ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 30ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 17ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 438ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 368ms

 Test Files  32 passed (32)
      Tests  3885 passed (3885)
   Start at  21:15:05
   Duration  228.14s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798456023095-47365-d487fb2c3e6d-s3ebmh/reports/vitest-77665.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798456023095-47365-d487fb2c3e6d-s3ebmh/reports/node-47612.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (119.827583ms)
✔ changed gate executes selected checks and propagates failures (1159.009125ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (210.480125ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (55.373959ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (41.528833ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (137.657166ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (77.153125ms)
✔ format skips a changed symlink instead of failing on it (474.477375ms)
✔ format still fails a changed regular file prettier would rewrite (539.024792ms)
✔ passes the limit args to the node --test stage (1236.545792ms)
✔ a changed workflow or prompt file runs the text ceiling test (72874.491834ms)
✔ a changed or deleted rules master runs the text ceiling test (60.415584ms)
✔ a deleted tracked prompt file runs the text ceiling test (41.592792ms)
✔ a missing ceiling test file fails the named stage when a text path changed (35.8975ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (41.608041ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (43.239542ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (24.218416ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (907.588833ms)
✔ prose stage passes on a clean changed covered .md file (697.602708ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (485.009584ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (565.887ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (2069.16675ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1179.863416ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1117.088292ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (6.255875ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 84385.442459

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798456023095-47365-d487fb2c3e6d-s3ebmh/reports/bats-4u90GI tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 566 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 418 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 219 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 290 ms
ok 5 refresh drops a file deleted in the index from the build # in 181 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 244 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 147 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 203 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 108 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 98 ms
ok 11 an absent doc is built from the starter # in 67 ms
ok 12 a doc with one marker stops the run and is not written # in 58 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 57 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 62 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 66 ms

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
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 81060890e8dd378c50f5ee1aa6c9c9abf1c2bfda
base: 81060890e8dd378c50f5ee1aa6c9c9abf1c2bfda
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: re-extracting 4 of 578 scanned files that changed since the last build.
  AST cache: 0/4 files served from cache (0%); 4 to extract
[graphify watch] community set changed since labeling (274 saved labels, 285 communities now; renamed 48 community(ies) by their hub). Run `graphify label` to refresh names with the LLM.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10049 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 285 community nodes, 1780 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10049 nodes, 27485 edges, 285 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27486 links total)
Loading existing graph...
Graph: 10049 nodes, 27485 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 285 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at da8201e1e.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2817 of 12284 lines (229 KB of 898 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
