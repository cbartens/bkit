
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/context.js dist/commands/workflow/steps.js

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1236-build-verify-narrower build-group-gate-5 is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed 1358-record-owner-answers build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1358-record-owner-answers (pid 60475, since 17:35:42), last run took 0m3s; bkit tests run bkit:gate:changed 1197-task-groups-fail build-group-gate-4 — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 19202, since 18:10:47), last run took 17m37s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/context.js dist/commands/workflow/steps.js

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 253301ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2057ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 4187ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2207ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 5400ms
     ✓ continues only the explicitly recorded target through the public merge command 3918ms
     ✓ fetches the unseen feature head before classifying the base 2606ms
     ✓ fast forwards the feature before either base path is chosen 5045ms
     ✓ merges divergent feature tips without rebasing either side 3310ms
     ✓ continues the feature merge before starting a dev merge 4059ms
     ✓ publishes local code with a CI running head before bookkeeping 4972ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6747ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4595ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2948ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2131ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3948ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2343ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2829ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4364ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2402ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2894ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1666ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1841ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 953ms
     ✓ Path B once dev moved; --head checks a given commit 1461ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1347ms
     ✓ --merge-docs merges dev when docs/ is behind 1646ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1653ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2303ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2341ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1921ms
     ✓ --merge-docs skips an empty bkit:generate script 1640ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1542ms
     ✓ --merge-docs never merges on dev itself 1296ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1837ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1868ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1743ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1775ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 982ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2494ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2271ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3049ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2033ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2353ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2884ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2204ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2535ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1688ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 830ms
     ✓ exits 10 when the fetch fails 789ms
     ✓ refuses --merge-docs with --head, and an unknown --head 785ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 2059ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1995ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1692ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1842ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1850ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1902ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 1071ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 829ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4963ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1503ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1584ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1772ms
     ✓ a failed install stops ship (16) 1404ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1629ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1493ms
     ✓ exits 10 when the fetch fails 1287ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 874ms
     ✓ preserves unlanded file type changes in the shared landed comparison 833ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1915ms
     ✓ names only the file whose branch version never reached dev 2080ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 2030ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1956ms
     ✓ a path under a directory named : that dev never touched is not reported landed 674ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 490ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 838ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3316ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2896ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3127ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 3017ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 6450ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6307ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1023ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1170ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1554ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 3188ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 3725ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2243ms
     ✓ uses tree entry equivalence for design and plan land cleanup 11542ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 3486ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3426ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2854ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2596ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1188ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4056ms
     ✓ land removes the worktree when only the copied .env is untracked 2995ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2781ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3418ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3932ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2909ms
     ✓ landPr refuses a main-based PR without retrying 807ms
     ✓ landPr refuses when the PR base is unknown 812ms
     ✓ PR not open (closed): stops (17) at once, no retry 1221ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 272496ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 503ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1762ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 401ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 736ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 509ms
     ✓ writes no limits for a workflow with no ask point 475ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 397ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 528ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 733ms
       ✓ a new run in the same chat gets its own session row 382ms
       ✓ names the host with no session field when the host sets no chat-id variable 393ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 634ms
       ✓ workflows start writes a session row with platform unknown when no host is found 636ms
       ✓ a run resumed in another host gets a second session row naming that host 1013ms
     ✓ opens the next run after a finished one, and after another workflow's run 533ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 517ms
     ✓ design / plan / build / debug book in the current worktree 601ms
     ✓ --lock-held checks the lock is ours 463ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 531ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 944ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 556ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 540ms
     ✓ an OPEN decision of an earlier run never resurfaces 533ms
     ✓ an OPEN decision mid-build prints its header fields 598ms
     ✓ openDecision carries the Gate header 455ms
     ✓ openDecision carries the Source changed header 502ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 489ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 871ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 567ms
     ✓ openDecision gate is null without the header 456ms
     ✓ openDecision gate ignores a Gate line below the header 439ms
     ✓ reads Test attempt from a tests pause 450ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1105ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 1020ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1141ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1099ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 907ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 555ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 385ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2954ms
     ✓ --flush with nothing to record commits and pushes nothing 1234ms
     ✓ --flush carries the named worktree's logs into the dev commit 2082ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2475ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3360ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2788ms
     ✓ closePr titles the PR by the record it carries 3631ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16528ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5238ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 5698ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3700ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3430ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3186ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3432ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3683ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4928ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15061ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3474ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3391ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4767ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3532ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3530ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3982ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3889ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3806ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3360ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3934ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3498ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 5014ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5606ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5365ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3330ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2724ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4067ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2757ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2892ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 864ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 750ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1305ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1041ms
       ✓ --ref, no push → route stop, no message 654ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 694ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1845ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2145ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1900ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2680ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2662ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2945ms
     ✓ --push on dev never carries a row whose references name another feature 2735ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2691ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4935ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2510ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1322ms
     ✓ rejects --push with --flush, and --flush outside ship 303ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 7038ms
   ✓ bkit workflows promote (7)
     ✓ stamps the anchor from the runtime-resolved base commit 313ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 464ms
     ✓ names the branch, not the remote-tracking ref, in each URL 422ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1048ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 486ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 412ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 409ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1648ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 397ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1264ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 479ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 514ms
     ✓ a second run's record does not let this FID's close commit 615ms
     ✓ record is present after workflows close and before the push 1199ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2113ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2292ms
       ✓ a run closed by workflow-failed keeps no parked copy 2347ms
       ✓ a run closed by workflow-done keeps no parked copy 2704ms
       ✓ a FAILED run gets no row 2041ms
       ✓ a DONE run gets no row 2099ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1908ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 598ms
     ✓ --plan is appended when the file exists and skipped when it does not 352ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 529ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 466ms
     ✓ a grill file that was never appended is appended once, after a blank line 418ms
     ✓ a workflow with no grill file writes exactly the sections 357ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1477ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1117ms
     ✓ puts each --line after the summary, in flag order 1019ms
     ✓ --summary prints the file and keeps a copy in --outbox 919ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 902ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 399ms
     ✓ a resumed start with another session keeps the run's first link 716ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 521ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1900ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 737ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1761ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 571ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1829ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 487ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 353ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 563ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 460ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 488ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 555ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 129046ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 394ms
     ✓ requires content in an unfinished list section before recording the review 358ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 437ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 349ms
     ✓ accepts section suffixes and ignores commented completion sections 408ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 325ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 308ms
     ✓ repairs two unfinished siblings individually before recording the review 426ms
     ✓ re-asks for missing and empty reviewer reports without writing status 405ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 3919ms
     ✓ requires nonempty unfenced reviewer sections 560ms
     ✓ repairs one review in place and completes the original attempt once 372ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 355ms
     ✓ requires the recorded local test artifact when capture is derived 538ms
     ✓ requires local evidence for the Build producer named by its clamp log 1353ms
     ✓ finishes validated CI evidence rounds without local clamp records 628ms
     ✓ finishes a CI round only with its own failed job count 734ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 403ms
     ✓ done --group writes group on the row 313ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 588ms
     ✓ reports a failed commit with exit 8 without writing the row 482ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 392ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 346ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 572ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 495ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 323ms
     ✓ --ref exits 3 when the ref does not carry the status file 303ms
   ✓ bkit steps finish (33)
     ✓ steps finish refuses route=continue that decisions skip would refuse 384ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 538ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 530ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 546ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 340ms
       ✓ keeps derived text out of comment bodies and commit descriptions 396ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 312ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 431ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 549ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 704ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 503ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 514ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 817ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 551ms
     ✓ --post needs --number; without --post there is no tracker key 407ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 389ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 582ms
     ✓ writeStepRow refuses when a recorded path changed 666ms
     ✓ writeStepRow appends its commit sha to the record 572ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 575ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 321ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 621ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 573ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 805ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 352ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 976ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 722ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 605ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 301ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 845ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 363ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 360ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 463ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 466ms
     ✓ the tests step's finish passes its own group's and taken-over tests 682ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 326ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 301ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 327ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 364ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 367ms
     ✓ the refusal names the recorded baseline to restore 360ms
     ✓ refuses a later code step that changes a BLOCKED change again 444ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 424ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 809ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 330ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 345ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 409ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 393ms
     ✓ the same contradicted finish run again adds no second task or row 502ms
     ✓ exit 11 adds a takeover while the owning task is open 369ms
     ✓ a mixed refusal names both tests and words the problem for each kind 435ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 407ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 353ms
     ✓ preserves the baseline blob in a legacy additive change record 342ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 680ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 525ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 790ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 767ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 616ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 645ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 658ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 679ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 855ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 491ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 670ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 362ms
     ✓ does not count an artifact the run found committed when it started 468ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 468ms
     ✓ commits a bkit.workflows change that only rewords comments 477ms
     ✓ commits a package.json change outside bkit.workflows 473ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 736ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1252ms
     ✓ the gaps-remediate and holistic steps build the output too 1956ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 814ms
     ✓ an empty bkit:generate script counts as undeclared 555ms
     ✓ a step that is not a code step never runs bkit:generate 517ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1085ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1354ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1040ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 599ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1205ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1542ms
     ✓ --commit=none does not run bkit:generate 507ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 929ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1373ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1380ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1334ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 2068ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 3421ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 1355ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1049ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 986ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1492ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1288ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1416ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1432ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1626ms
     ✓ refuses steps done for build-plan-tests in the build workflow 325ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1144ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 2115ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 783ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 610ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 654ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 665ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1733ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1232ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1681ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1179ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 878ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1286ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 850ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 505ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 795ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 472ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 672ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 404ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 384ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 386ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (102 tests) 418244ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1576ms
     ✓ install --claude does not write Serena or graphify examples 2096ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1244ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1526ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1223ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1330ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 5109ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 5717ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 6507ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 7147ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 6650ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 7749ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1284ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5417ms
> [bkit] TRUNCATED HERE — 103 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 3094ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2652ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3443ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5534ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2787ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1400ms
     ✓ uses tested on a local formal row with no source discriminator 3548ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4912ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 7581ms
     ✓ diagnostic comparison runs each unchanged failed file once 2314ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1620ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 870ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1383ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1718ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2763ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1870ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 6240ms
     ✓ does not attribute a later report generation to the original suite 2853ms
     ✓ compares distinct classes in one file with one runner invocation 2455ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7824ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2754ms
     ✓ keeps gate generations separate across resume and reused log retries 5205ms
     ✓ recognizes passing reports and custom logs by captured provenance 2944ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1254ms
     ✓ a failing file absent at the base commit is the branch's 708ms
     ✓ no JUnit report reads unknown 321ms
     ✓ an undeclared bkit:test:file reads unknown 669ms
     ✓ a failed base install reads unknown and removes the worktree 713ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1047ms
     ✓ copies the worktreeCopy entries into the base checkout 1155ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 5815ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1206ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1085ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1167ms
     ✓ the base test run does not inherit the hooks-off git config 1179ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ refuses to append to symlinked status file targets during tests run 2765ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 5102ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1461ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1443ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1879ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 928ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 687ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 731ms
     ✓ plan installs dependencies like build and debug 676ms
     ✓ design stops on a failed install (5) 743ms
     ✓ plan stops on a failed install (5) 755ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 707ms
     ✓ tracks origin/feat/{fid} when only the remote has it 823ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 684ms
     ✓ reports a package manager that could not run (127) apart from a failed install 783ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1779ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1862ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1832ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1601ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1597ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2429ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2344ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2554ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2318ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2841ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2660ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 4963ms
     ✓ build: a submodule with an inner edit survives resume 4236ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 3147ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3437ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 3061ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3308ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3881ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 887ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 628ms
     ✓ refuses a code conflict and aborts the rebase on the spot 719ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 874ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 635ms
     ✓ produces byte-identical output to merge=union 1520ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1143ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 998ms
     ✓ refuses a lockfile whose regenerate command fails 824ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1503ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1397ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 812ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 979ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1167ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1553ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 930ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 751ms
       ✓ runs (0) with the landed path count once dev moved 1193ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 731ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1000ms
         ✓ compares with origin/dev when local dev is behind it 1252ms
         ✓ names the ref it skipped on when local dev and origin/dev match 710ms
         ✓ errors (2) when --against is given as well 624ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1354ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2053ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2738ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 666ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 850ms
     ✓ --mode=abort pushes when the branch has no open PR 877ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 683ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 614ms
     ✓ --open-pr carries the MCP answer and skips gh 860ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1604ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1891ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3443ms
     ✓ skip-ci HEAD on the replay is refused 1143ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3072ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1294ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1899ms
     ✓ a fetch that fails exits 10 1020ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1072ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1055ms
     ✓ scan-diff attributes deletion to its old test ins… 1026ms
     ✓ scan-diff consumes each moved assertion once and … 1121ms
     ✓ scan-diff does not match identical assertions fro… 1032ms
     ✓ scan-diff does not match the same leaf test name … 1172ms
     ✓ scan-diff does not match a same-named test with d… 1046ms
     ✓ scan-diff does not match a same-named test with c… 1055ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1094ms
     ✓ --paths with no match exits 1 926ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 693ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1225ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1444ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 985ms
     ✓ scan-diff ignores a removed comment in a test file 974ms
     ✓ scan-diff ignores an assertion moved within the file 899ms
     ✓ scan-diff still reports a removed assertion 1115ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1066ms
     ✓ scan-diff finds an added pytest mark skip 1175ms
     ✓ scan-diff finds an added unittest skip 1017ms
     ✓ scan-diff finds an added bare skip call 1061ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1065ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1109ms
     ✓ scan-diff ignores an assertion whose expectation changed 1119ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1114ms
     ✓ scan-diff reports a deleted test file 1079ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 858ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 832ms
     ✓ reports undeclared and runs nothing with an empty script 882ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1018ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1246ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 908ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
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

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 201359ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 4011ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 552ms
     ✓ merged ship failure preserves label order while replacing stale next labels 384ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1146ms
     ✓ writes no row when status.jsonl does not exist 647ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 657ms
     ✓ aborts a rebase only when one is in progress 1270ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1204ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1014ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1129ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1261ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 864ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1232ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 876ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2048ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 810ms
     ✓ --max-exceeded says a handover is due without any sentinel 742ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 514ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 561ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 702ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 319ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 310ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 353ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 489ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 537ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 521ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 491ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 466ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 390ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 489ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 451ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2316ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2402ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1054ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1033ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1076ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 983ms
     ✓ skips an error file in the log folder that is a directory 1086ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1182ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1129ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1154ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 418ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 436ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 453ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 390ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 330ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 376ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 354ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 483ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1153ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 422ms
     ✓ bkit workflows fail treats an empty --next-step as absent 399ms
     ✓ a debug run in SOAK mode always needs a handover 832ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1377ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1422ms
     ✓ workflows fail derives every closed-list cause and validates --cause 7799ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1370ms
       ✓ counts subagents of an earlier chat the run's session rows name 1125ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2192ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1222ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2101ms
       ✓ records no context block, and still closes, outside a Claude Code session 1058ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1052ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1989ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1194ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1158ms
     ✓ records ending held and publish false on the workflow-done row 1057ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1270ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1381ms
     ✓ an unwritable stats path is logged and never fails the close 1239ms
     ✓ appends the completeness row before the workflow-done row 1422ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1577ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1687ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2242ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1539ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1242ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2782ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 964ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1006ms
     ✓ --number without --outbox is a usage error 976ms
     ✓ --flush is ship only 387ms
   ✓ bkit workflows close --flush (ship) (13)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 7232ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3742ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2700ms
     ✓ a close that landed releases the lock 3573ms
     ✓ removes the worktree before it releases the lock 3903ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 2312ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 811ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 754ms
     ✓ explicit `bkit help` prints the same usage and exits 0 1046ms
     ✓ `bkit check --claude` (stray module flag) errors 2290ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 2786ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 5132ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 5263ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 9583ms
     ✓ vitest — with no report path the test file is left as it was 6292ms
     ✓ a run naming files of two kinds is refused as a usage error 2933ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1927ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1947ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 1094ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1257ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31649ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (41 tests) 184246ms
   ✓ disabled candidate evidence selection (6)
> [bkit] TRUNCATED HERE — 71 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .opencode/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .codex/agents/bkit-build-plan-verify.toml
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
> [bkit] TRUNCATED HERE — 151 lines omitted. Dropped content was NOT read.
[bkit-install] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .cursor/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
[bkit-install] core: docs/templates/bkit-audit-documentation.md
[bkit-install] core: docs/templates/bkit-audit-duplication.md
[bkit-install] core: docs/templates/bkit-audit-failures.md
[bkit-install] core: docs/templates/bkit-audit-flakes.md
[bkit-install] core: docs/templates/bkit-audit-gates.md
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 157 lines omitted. Dropped content was NOT read.
[bkit-install] write: .claude/agents/bkit-build-plan-verify.md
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
> [bkit] TRUNCATED HERE — 355 lines omitted. Dropped content was NOT read.
     ✓ recommends Try again when the last round made progress 729ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 640ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 319ms
     ✓ Try again is offered for every base verdict 1249ms
     ✓ base check prints how many failing tests are also red on base 317ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ a lone --fix-task needs no --by and keeps the recorded answer's by 313ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 1027ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 914ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 1342ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 721ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 673ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 751ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 623ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 545ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 844ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 745ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1081ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5298ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2029ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 388ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1447ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 382ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 410ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 327ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 341ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 352ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 313ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 362ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 622ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 360ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 326ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 344ms
     ✓ PASS is 0 failures with or without reports 536ms
     ✓ clears a previous attempt's reports before the gate runs 337ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 338ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 557ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1325ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 512ms
     ✓ numbers runs within the workflow's active run and per step 1493ms
     ✓ tests run --file records the tested snapshot on its test-run row 690ms
     ✓ a FAIL test-run row records each failing case as file and name 600ms
     ✓ a PASS test-run row records no failed tests 1507ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 623ms
     ✓ without --file no row is written and the output carries row null 414ms
     ✓ preserves the formal result when local evidence capture is unavailable 1859ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1693ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1269ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1898ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1396ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1052ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 928ms
     ✓ changed-since refuses a sha that names no commit 336ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 968ms
     ✓ a deleted file that no file mentions passes and the log says so 714ms
     ✓ a failed importer search runs the whole check 895ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1174ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 759ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 776ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 1033ms
     ✓ a failing required push gate leaves the failed marker 686ms
     ✓ uncommitted code blocks the receipt until it is committed 1364ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 742ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 529ms
     ✓ a planned test absent from a loaded report is a missing gap 618ms
     ✓ a file that fails to load is a red of kind red-not-loaded 820ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 467ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 460ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 705ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 405ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1013ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 451ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 461ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 2439ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 743ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1004ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1157ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1281ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1166ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1186ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 984ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1551ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1002ms
     ✓ green: lists each gap kind, with the runner output 840ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 2245ms
       ✓ green accepts an honoured exception for a never-written test file 396ms
       ✓ green keeps a missing test file with no exception as not-green 360ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 546ms
       ✓ green keeps an excepted existing test that fails as not-green 628ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 731ms
       ✓ green clears an exception-only task from a human commit 560ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 917ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1583ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 890ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 377ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 303ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 583ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 954ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 1028ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 718ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 849ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 552ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 491ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 686ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 553ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 575ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1414ms
     ✓ saves the failed job count without the capstone job 346ms
     ✓ a CI selection keeps the failed job names, capstone left out 688ms
     ✓ counts the capstone job when it is the only failed job 366ms
     ✓ saves no failed job count when no job failed 441ms
     ✓ filters branch and PR discovery by configured workflow and exact head 961ms
     ✓ freezes explicit workflow run attempt and all failed job pages 385ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 3396ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 2104ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 2031ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 2004ms
     ✓ checks the named repository base and fails closed on missing evidence 916ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 604ms
     ✓ rejects MCP green runs from another workflow at the same head 577ms
     ✓ rejects MCP capstone jobs belonging to another run 822ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 891ms
     ✓ --fetch refreshes origin/<branch> before gating 733ms
     ✓ exit 12 failed steps (10)
       ✓ both floor steps failing is regenerable 365ms
       ✓ any failed step off the list makes the whole result unregenerable 388ms
       ✓ a job that concluded 'failure' with no failed step is {job}/ and unregenerable 309ms
       ✓ a job that concluded 'timed_out' with no failed step is {job}/ and unregenerable 558ms
       ✓ bkit.testing.ciGenerated adds steps to the floor 643ms
     ✓ --repo scopes --pr resolution (2)
       ✓ reads the head from the named repo, not the checkout's own PR 324ms
     ✓ tells an API error (20) from no run (10) 475ms
     ✓ config (5)
       ✓ capstone and CI workflow resolve from package.json when not passed 435ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ bookkeeping-only commits on a green head pass without CI at the head 892ms
       ✓ a source change past the validated head refuses (17) and names the path 300ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 438ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1190ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 804ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1483ms
     ✓ a failed re-trigger push names the cause in the log 1161ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1606ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 3410ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1140ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 859ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1265ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1279ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 923ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1495ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 2026ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1671ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 1130ms
     ✓ re-trigger on dev only uses the record of its own FID 470ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 588ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --snapshot without --repo leaves its run list unscoped 513ms
     ✓ --squash-of gates the PR's squash commit; --capstone-only --record writes ship-merge-ci 367ms
     ✓ a refused capstone records FAIL with its reason 348ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 353ms
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 495ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 736ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 429ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 886ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 598ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 607ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 460ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 620ms
     ✓ debug: a failure test run is a failed run 708ms
     ✓ debug: a timed_out test run is a failed run 529ms
     ✓ debug: a startup_failure test run is a failed run 579ms
     ✓ debug: a test run still in progress or cancelled is not returned 406ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 633ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 513ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 960ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 726ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1113ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 864ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 734ms
     ✓ --file and --step go together 604ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 4062ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 994ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 818ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 834ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 1122ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1083ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1053ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1020ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 521ms
     ✓ fails with a fetch error when there is no origin to rebase onto 881ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 457ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 539ms
     ✓ tells a caller inside the removed worktree where to cd 676ms
     ✓ fails with its own exit code when git cannot remove a marked path 373ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1876ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 3401ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 699ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 451ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 909ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1293ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 2059ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 515ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 911ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 3302ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 1333ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2581ms
     ✓ runs an audit template's project-section change through bkit:gate:min 3418ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2417ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2624ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2249ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1285ms
     ✓ runs the full gate for replayed debug code 1793ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2492ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 2221ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 2395ms
     ✓ a push that fails without a server answer is returned once, never retried 1959ms
     ✓ a failed fetch is returned before anything is built 328ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2475ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1433ms
     ✓ lands from a clone whose fetch refspec omits dev 2273ms
     ✓ build throwing stops the landing and removes the throwaway checkout 648ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 583ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 608ms
     ✓ staging failure: exit 4 and no commit is created, no false success 439ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 630ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 328ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 608ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 428ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 1121ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 662ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 544ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 434ms
       ✓ real appended decision revisions reach only their run summary after resume 1874ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 115596ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 104687ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 954ms
     ✓ names each net-new and worsened finding in the log and the JSON 775ms
     ✓ fails on a net score rise with no net count change 623ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 748ms
     ✓ treats a net score at or below 0.001 as float noise 614ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 845ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 463ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 664ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 676ms
     ✓ exits 4 on a dropped net field instead of silently passing 835ms
     ✓ exits 4 on no summary instead of silently passing 794ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 8708ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2457ms
     ✓ a genuinely new finding fails the gate 1480ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 3251ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 3310ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 990ms
     ✓ explicit globs can select ignored prose and nested checkout files 550ms
     ✓ fails closed when the git index cannot be read 328ms
     ✓ fails closed when a selected prose source cannot be read 349ms
     ✓ fails when vale is not installed 366ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 427ms
     ✓ fails (exit 1) when vale reports alerts 358ms
     ✓ exits 6 on a vale runtime error 377ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 393ms
     ✓ falls back to vale sync when the main worktree has none 344ms
     ✓ fails when vale sync cannot restore the required styles 301ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 708ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 523ms
     ✓ is a usage error when the commit cannot be read 360ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 576ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 945ms
     ✓ exits 1 naming the files outside, whatever the commit message says 972ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1969ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 1124ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 731ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 68709ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 3963ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 4305ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 527ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 509ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 571ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 4143ms
     ✓ does not fall back through a malformed later success receipt 2271ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1511ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1619ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 2116ms
     ✓ a gate that has not finished leaves no failed receipt 1152ms
     ✓ the restore step leaves another worktree's .failed file alone 974ms
     ✓ a pending attempt whose process is gone is not treated as running 4061ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 4251ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1021ms
     ✓ does not record a committed tree 1090ms
     ✓ records no proof for a failed gate or lighter gate 1603ms
     ✓ requires integration proof when integration is declared 2294ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 3964ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 66289ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1780ms
     ✓ counts files committed since --base 1233ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1442ms
     ✓ runs nothing and exits 0 when no file changed 956ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 834ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1864ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 64027ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 2312ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 7106ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 6639ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 1591ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 10349ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 1347ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 10221ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 7556ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 5663ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 1741ms
     ✓ a resumed build run moves nothing 2813ms
     ✓ a third run moves run 2's files into build-run-2 1639ms
     ✓ a name clash in build-run-n fails the start and moves nothing 2226ms
     ✓ context brief --next returns group 1 after the move 2661ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 29359ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 1545ms
     ✓ keeps each context's own section banner and drops every other context's 2220ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped artifact ends at END UNTRUSTED, with the truncation footer inside the fence 457ms
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 376ms
     ✓ reads the attempt from status.jsonl, and refuses a run without one 302ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 569ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 1051ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 706ms
     ✓ --base narrows the range to the commits after a group's start sha 636ms
     ✓ diff from a group start covers only the group's commits 689ms
     ✓ an empty range writes a one-line note and zero numbers 796ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 1615ms
     ✓ --reset-log empties the step's clamp log before the record lands 1850ms
     ✓ partial: prints and writes the files not shown whole, and keeps the whole diff in the outbox 620ms
     ✓ whole: nothing omitted and no copy kept 608ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 508ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 693ms
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 473ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 614ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 1458ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 1440ms
     ✓ featureBase uses the origin/dev meeting point when there is no local dev 630ms
     ✓ context diff without --base leaves out an unpushed local dev commit 1123ms
   ✓ bkit context brief (25)
     ✓ the tests brief lists a taken-over test under its own section 356ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 35019ms
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 401ms
     ✓ continues after friction and diagnostic writes fail without recursion 320ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 543ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 3661ms
   ✓ routine publication policy (10)
     ✓ creates then appends routine sections under explicit invocation ownership 381ms
     ✓ deduplicates known reports using available receipts and bounded markers 411ms
     ✓ appends changed report versions without replacing prior text 436ms
     ✓ postCommentOnce posts a flip-back A -> B -> A comment with a fresh section id and engine-action row 346ms
     ✓ postCommentOnce still dedupes a retry of the latest comment body after A -> B -> A 459ms
     ✓ classifies attention and terminal reports from structured purpose 331ms
     ✓ rolls over after intervening comments external edits and deletion 358ms
     ✓ starts only new source after overflow or missing source 384ms
     ✓ uses exact new comment after a failed eligibility read 426ms
   ✓ bounded nonfatal publication (10)
     ✓ falls back to a new comment after failed or uncertain append 558ms
     ✓ contains exhausted append and create failures without fabricated success 381ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 380ms
     ✓ reserves new comment opportunity within total delivery budget 809ms
     ✓ attempts independent attention after routine uncertainty 345ms
   ✓ trackerTarget (3)
     ✓ an explicit --issue wins (# stripped); an issue-less FID gives no issue 572ms
   ✓ progress inspection (11)
     ✓ edits by verified comment id through each existing transport 490ms
     ✓ seals unavailable or unstable representation evidence 457ms
     ✓ uses accepted final preflight eligibility without provider atomicity 382ms
     ✓ rejects marker preserving external edits 464ms
     ✓ returns owned comment identity and stable representation evidence 450ms
     ✓ selects newest created comment across complete pages 408ms
   ✓ github client (8)
     ✓ fetches the issue and its comments as GitHub returns them 410ms
     ✓ github fetch marks a closed issue terminal and an open one not 758ms
   ✓ postCommentOnce (13)
     ✓ reuses original section time without changing duplicate identity 495ms
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 1466ms
     ✓ progressBinding accepts a valid 64-hex run.progress value 415ms
     ✓ caches exact engine source with available progress identity 386ms
     ✓ keeps original body identity separate from time and changed output 613ms
     ✓ reuses matching invocation state without adopting foreign ownership 497ms
     ✓ invalidates missing corrupt and unsupported progress cache 1648ms
     ✓ contains cache read and write failures as standalone degradation 590ms
     ✓ uses legacy receipts and contains receipt failures 436ms
     ✓ records an engine-action row and skips the same key + body on a re-run 512ms
     ✓ a recent identical comment counts as done (the final close comment) 327ms
     ✓ a failed post reports done false with the reason and never leaks a token 334ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 839ms
     ✓ github: reads names; POSTs the added labels as JSON, DELETEs each removed one 665ms
   ✓ board move (Projects v2) (3)
     ✓ looks up issue, board and Status option, adds the item, sets the option 408ms
   ✓ blockers (4)
     ✓ github: the blocked-by block in the body, each issue's state 405ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 46969ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 17417ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 7487ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4449ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1975ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2635ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 2337ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3471ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 2371ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1973ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 2834ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 40849ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 867ms
     ✓ writes no friction row for a declared routing exit 373ms
     ✓ skips a call made outside the run's worktree 608ms
     ✓ writes nothing when no run is active in the cwd 561ms
     ✓ a call launched from a git hook writes no engine-call row 1096ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1448ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 1020ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 846ms
     ✓ completes missing subagent attribution before a real append 1011ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 603ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 860ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 3443ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 1399ms
     ✓ resolves a pending ledger intent after its invocation is stale 1020ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 714ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 465ms
     ✓ prepares afresh when nothing landed and a foreign row followed 484ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 424ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 15289ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 2461ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 3050ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 548ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1957ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 31254ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ github reads "<github_issue>12</github_issue>" as issue 12 305ms
     ✓ linear reads "Linear issue: ABC-12" as ABC-12 318ms
     ✓ linear reads "issue ABC-12" as ABC-12 341ms
     ✓ linear reads "https://linear.app/acme/issue/ABC-12/some-title" as ABC-12 303ms
     ✓ linear: "#12" names no issue (source none) 311ms
     ✓ jira: "https://github.com/o/r/issues/12" names no issue (source none) 305ms
     ✓ github: "set color: #123456 for the header, see #677" reads as issue 677 367ms
     ✓ github: "header { background-color: #333; } and fix #677" reads as issue 677 385ms
     ✓ github: "fix #677 (UTF-8 output)" reads as issue 677 355ms
     ✓ github: a 3- or 6-digit #N outside a colour context stays an issue 339ms
     ✓ two bare mentions of different issues exit 8 and print them as ambiguous 339ms
     ✓ linear with key ABC configured: "Migrate hashing to SHA-256 for ABC-12" reads as ABC-12 376ms
     ✓ jira with key PROJ2 configured: "Migrate hashing to SHA-256 for PROJ2-7" reads as PROJ2-7 323ms
     ✓ jira with key PROJ2 configured: "Linear issue: nope, Jira issue: PROJ2-7, UTF-8" reads as PROJ2-7 363ms
     ✓ linear with a team configured: a bare key of another prefix names no issue 348ms
     ✓ linear with no key configured: a bare key names no issue, with a hint naming bkit.tracker.linear.team 454ms
     ✓ jira with no key configured: a bare key names no issue, with a hint naming bkit.tracker.jira.project 606ms
     ✓ linear with no key configured: a labelled key still counts 322ms
     ✓ jira with no key configured: a labelled key still counts 391ms
     ✓ github with origin O/r: "see https://github.com/other/repo/issues/9 and fix #677" reads as "677" 339ms
     ✓ github with origin O/r: "see https://github.com/Other/Repo/issues/9" reads as "" 346ms
     ✓ github with origin O/r: "see https://github.com/o/r/issues/9 and fix #677" reads as "9" 306ms
     ✓ github with origin O/r: "see other/repo#9 and fix #677" reads as "677" 309ms
     ✓ github with origin O/r: "see other/repo#9" reads as "" 400ms
     ✓ github with origin O/r: "see o/r#9 and fix #677" reads as "9" 313ms
     ✓ github with origin O/r: "see O/R#9" reads as "9" 376ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x and fix ABC-12" reads as "ABC-12" 336ms
     ✓ linear with team ABC: "see https://linear.app/acme/issue/OPS-4/x" reads as "" 326ms
     ✓ jira with {"site":"https://acme.atlassian.net/","project":"PROJ2"}: "see https://other.atlassian.net/browse/PROJ2-9 and fix PROJ2-7" reads as "PROJ2-7" 328ms
     ✓ jira with {"site":"https://acme.atlassian.net","project":"PROJ2"}: "see https://acme.atlassian.net/browse/OPS-9 and fix PROJ2-7" reads as "PROJ2-7" 316ms
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 1466ms
   ✓ bkit fids resolve (12)
     ✓ 2. the current feat/ branch, when it embeds the issue 307ms
     ✓ 3. a FID logged for the issue on origin/dev, even when the working tree lacks it 380ms
     ✓ 4. mints from the title file; a JSON file with a title key also works 421ms
     ✓ 4. a stopword-only title falls back to the prompt; non-ASCII titles fold 434ms
     ✓ a bare number beside words still mints from the words; tracker none mints from the workflow 465ms
   ✓ bkit fids design --description-file --prompt-file (6)
     ✓ a Parent design link can point to an unpromoted draft in logs 507ms
     ✓ a plan issue's Workstreams line lists the workstreams the plan covers 463ms
     ✓ no link: the feature's own design doc or highest unpromoted draft 541ms
     ✓ none: no link and no own design doc (exit 1, nulls); a named audit path must exist 470ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 23438ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 840ms
   ✓ bkit issues labels (25)
     ✓ failed on adds, failed off removes, and a no-op reports changed=false 302ms
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 371ms
     ✓ trackerState for {"tracker":{"default":"linear"}}: phase start "started", hand-off "In Review" 319ms
     ✓ trackerState for {"tracker":{"default":"linear","linear":{"review":"Code Review"}}}: phase start "started", hand-off "Code Review" 348ms
     ✓ trackerState for {"tracker":{"default":"jira"}}: phase start "In Progress", hand-off "In Review" 367ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"review":"Code Review"}}}: phase start "In Progress", hand-off "Code Review" 320ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"progress":"Doing","review":"QA"}}}: phase start "Doing", hand-off "QA" 361ms
     ✓ trackerState for {"tracker":{"default":"github"}}: phase start null, hand-off null 362ms
     ✓ trackerState for {}: phase start null, hand-off null 331ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 637ms
   ✓ bkit issues comment --post (7)
     ✓ skips tracker none and an issue-less FID 376ms
     ✓ posts the printed body; an identical recent comment is not posted twice 360ms
     ✓ renders audit comments from the report and preserves tracker adapters 938ms
     ✓ a failed post exits 0 with done false and the reason 368ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 456ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 307ms
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 336ms
     ✓ audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere 329ms
     ✓ checks the run proof before skipping an issue-less call 551ms
   ✓ bkit issues fetch (5)
     ✓ needs --session-dir or --outbox; skips tracker none and an issue-less run 341ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2585ms
     ✓ retains an authoritative replacement after a successful read and failed write 304ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 501ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 18308ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 704ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 607ms
     ✓ currency emits no hunk outside the matched set 619ms
     ✓ currency exits 0 with no hunks when no task matches 592ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 836ms
   ✓ bkit tasks takeover (28)
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 679ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 391ms
     ✓ a takeover reuses an open later task whose TEST FIRST already names the test 358ms
     ✓ a conflicting takeover allocation preserves the plan and status 449ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 392ms
     ✓ packs a feasible mixed-file refusal after reconsidering an earlier task 825ms
     ✓ an oversized refusal leaves the plan and status byte-identical 318ms
     ✓ addTakeoverTasks adds a new task when the open takeover task already has a red record 394ms
     ✓ addTakeoverTasks reuses the new task on a repeat call after a recorded takeover 434ms
     ✓ addTakeoverTasks writes only the missing row when a run stopped after the plan write 301ms
     ✓ addTakeoverTasks puts a second contradiction into the same pending group 362ms
     ✓ addTakeoverTasks writes a name holding backticks so the plan reads the same name back 307ms
     ✓ tasks takeover --pending prints the group until its tests are recorded 321ms
     ✓ addTakeoverTasks compares open later owners by plan order when an earlier group holds a higher-numbered task 483ms
     ✓ addTakeoverTasks deduplicates suite-path and bare-name entries for the same test 384ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 770ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 2350ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 1427ms
     ✓ addTakeoverTasks rejects placing a new takeover task into an earlier reused group ahead of its from owner 359ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 831ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 32814ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 496ms
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 514ms
     ✓ writes the linear marker shape, taking the tracker from package.json 323ms
     ✓ writes the jira marker shape, taking the tracker from package.json 334ms
     ✓ prMarker writes a FID-only marker with github wired and no issue 352ms
     ✓ refuses a PR from dev, main, or the base itself 578ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 406ms
     ✓ retries a failed create once, and exits 5 when it fails twice 512ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 360ms
     ✓ prs open still opens against any other base 398ms
     ✓ exits 6 when the created PR's base is not --base 341ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2727ms
     ✓ refuses merged entry when current feature evidence cannot be read 721ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 1203ms
   ✓ bkit prs probe (7)
     ✓ returns the open PR for the current branch, filtering by --base when given 352ms
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 314ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 364ms
     ✓ exits 4 when gh errors and 80 when it needs auth 394ms
     ✓ refuses a bad --state or --number 317ms
   ✓ bkit prs scan-body (10)
     ✓ flags [skip ci] in the landed commit body (exit 1) 330ms
     ✓ flags [no ci] in the landed commit body (exit 1) 423ms
     ✓ flags [skip actions] in the landed commit body (exit 1) 365ms
     ✓ flags [SKIP CI] in the landed commit body (exit 1) 368ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 392ms
   ✓ bkit prs merge ship retry (4)
     ✓ classifies a refused merge whose pinned head moved as revalidation 411ms
     ✓ returns an explicit terminal reason for other merge refusals 701ms
   ✓ bkit prs merge (11)
     ✓ squash-merges with an empty body and the title subject, then reads MERGED back 333ms
     ✓ appends the auto-route marker on an exact bkit:auto label only 505ms
     ✓ drops the force-build marker from the title subject 305ms
     ✓ takes an explicit --subject 357ms
     ✓ runs no merge when the PR is already MERGED 327ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 576ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 414ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ updates when a dev ruleset requires status checks 308ms
     ✓ updates when dev's branch protection requires status checks 305ms
     ✓ exits 80 without updating when gh cannot read dev's required checks 399ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 679ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 408ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 595ms
   ✓ bkit prs transport-row --kind=close --scan (5)
     ✓ scans a clean landed body and records the close-transport row 353ms
     ✓ records a skip token found in the body, then exits 1 335ms
     ✓ exits 8 on an unreadable commit, writing nothing 318ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 38638ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 1073ms
     ✓ requires a provider only for installed OpenCode agents: true 1399ms
     ✓ exits 0 on a minimal consumer (no crash) 1554ms
     ✓ prints [bkit-doctor] log prefix 1839ms
     ✓ prints Payload roots line (WS5-T1) 1758ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 1644ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 2297ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 3617ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 2154ms
     ✓ writes zero files (purely read-only — write-set assertion) 2922ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 1506ms
     ✓ reports opencode as absent when .opencode/ does not exist 2342ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ mcp-env-missing-dotenv surfaces through runPostInstallCheck when .env.example exists but .env absent 629ms
     ✓ github tracker: mcp-env-blank-key flags BKIT_GH_TOKEN and only that tracker's own token 507ms
     ✓ linear tracker: mcp-env-blank-key flags BKIT_GH_TOKEN and only that tracker's own token 499ms
     ✓ jira tracker: mcp-env-blank-key flags BKIT_GH_TOKEN and only that tracker's own token 387ms
     ✓ no mcp-env advisories when .bkit/.env has all keys populated and no .envrc 460ms
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 3660ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 1819ms
     ✓ keeps singular provider: format when only one provider installed 2169ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 1773ms
     ✓ marks the active provider with (active) label in doctor output 2489ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 16834ms
   ✓ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 976ms
     ✓ review open integrates round-2 clamp log, enforces maxChecksPerRound, validates positive ints, and avoids double [bkit-review] prefix 780ms
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 570ms
     ✓ review open retains round-1 unsettled HIGH finding in unsettledHigh when round 2 finishes PASS with no findings 303ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 639ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 439ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 1309ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 552ms
     ✓ review check refuses a round that has no step-done snapshot instead of falling back to round 1 483ms
     ✓ review open does not mark a round-1 rejected finding stale after round 2 finishes PASS without re-raising it 458ms
     ✓ review open uses only the latest step-done attempt per round so dropped findings from a reformat retry do not stay in unsettledHigh 348ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 2080ms
     ✓ review check enforces active worktree containment and rejects drive-letter evidence-file paths 695ms
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 925ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 1344ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 426ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 423ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 431ms
     ✓ review open for plan-review round 2 uses latestStepSnapshot and does not resurrect fixed round-1 findings 327ms
     ✓ review open for design-review handles findings with omitted location and exposes needsValidation items 427ms
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 618ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 751ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 445ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 18246ms
   ✓ bkit challenge merge (55)
     ✓ a second finding at the line of an open earlier task gets its own task 509ms
     ✓ keeps each goal for different MEDIUM titles at one line 361ms
     ✓ two LOW findings at one line get distinct deferral keys, and a location-only row still counts as written 449ms
     ✓ writes separate out-of-goal MEDIUM deferrals and replays new and legacy keys 407ms
     ✓ a finding whose round-1 task is ticked done but comes back in round 2 gets a new task 339ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 1170ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 2033ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 673ms
     ✓ challenge gate without --base sizes only the branch's own lines 841ms
   ✓ bkit challenge merge — shared findings integration (17)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 850ms
     ✓ challenge merge ignores superseded round-1 checks with unresolved sha when round 2 holds a fresh check 779ms
     ✓ challenge merge settles a stale same-round rejected check when superseded by a fresh HEAD check 433ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 23066ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 3321ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 2879ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 3357ms
     ✓ never touches the main checkout and never pushes its local dev commits 4266ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 1020ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 3010ms
     ✓ a refused dev push is logged, never fails the close 3040ms
     ✓ an unreachable remote is logged, never fails the close 1214ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 19827ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 1010ms
     ✓ commits only a literal filename containing pathspec characters 3915ms
     ✓ all-months bookkeeping requires an explicit caller allowance 1282ms
     ✓ subdirectory root checks HEAD ancestors relative to root 4449ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 680ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 8473ms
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (142 tests) 15244ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 628ms
     ✓ counts deleted lines into changed 1221ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 1084ms
     ✓ is null when first is not an ancestor of last, or either is missing 698ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 4952ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 1776ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 1462ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 21134ms
   ✓ workflow progress command wiring (12)
     ✓ progress ignores prior-run soak grants 531ms
     ✓ progress refuses contextless or mismatched numeric gates 345ms
     ✓ progress reads fresh plan groups 1225ms
     ✓ progress resumes from saved run 1556ms
     ✓ progress loop attempts and grants 2222ms
     ✓ workflow progress command wiring progress specialized completion producers 8793ms
     ✓ workflow progress command wiring progress accepts the ship base-check regression guard gate 333ms
     ✓ workflow progress command wiring progress gate only completions 1812ms
     ✓ progress normal debug attempts reset per run 386ms
     ✓ progress reuses active-run soak counter and active-run grant 348ms
     ✓ progress challenge budget follows round rather than report attempt 358ms
     ✓ progress excludes noncompletions 3216ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 3617ms
   ✓ source derivation (9)
     ✓ derives the expected step universe for every workflow 360ms
     ✓ derives a required call from each {BKIT} literal of every live step section 303ms
   ✓ check — hole classes (28)
     ✓ charges calls below a step's finish line to that step 467ms
 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 18061ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 3287ms
     ✓ status route reads debug status.jsonl from a registered linked worktree holding feat/{fid} outside .worktrees when run from main checkout 596ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ finds status.jsonl from --fid and --month 611ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause in a later pause appends a same-key recurrence 353ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 468ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 396ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 416ms
     ✓ still accepts a status file named through a linked alias of the checkout 372ms
     ✓ writes no absolute checkout path into the run's committed invocation event 484ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 688ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 975ms
     ✓ registers the no-plan conversion step 302ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 352ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 416ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1979ms
   ✓ bkit status route without strategy labels (8)
     ✓ status route floors raw PASS plan-review row with reviewFindings null or unchecked or stale possible CRITICAL below PASS 307ms
     ✓ status route preserves PASS when a stale rejected plan-review check is superseded by a fresh re-check 462ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 9884ms
   ✓ publication ownership lock (4)
     ✓ serializes publication for one target and invocation 614ms
     ✓ bounds acquisition and preserves unverifiable owners 643ms
     ✓ reclaims only a proven dead matching process identity 1227ms
     ✓ releases only its delivery token on every exit 615ms
   ✓ bkit locks acquire --kind=workflow — month bucket (5)
     ✓ ignores other features' buckets, even one sharing the issue digits 316ms
     ✓ refuses a feature split across two buckets and takes no lock 310ms
     ✓ --month is used as given 380ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ refuses while the holder's run stepped in the last 30 minutes 375ms
     ✓ a live holder prints route stop and a message naming the holder 311ms
     ✓ reclaims a finished (DONE or FAILED) run's old lock 416ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 358ms
   ✓ bkit locks release (7)
     ✓ removes its own lock, by token or by workflow and fid 318ms
     ✓ locks release removes the FID shared-checkout record 448ms
     ✓ locks release from a linked worktree removes the FID record under that worktree's git dir 593ms
     ✓ liveReason reads status.jsonl from a registered linked worktree outside .worktrees 359ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 15817ms
   ✓ repo facts on a real repository (6)
     ✓ repoRoot resolves the main checkout from inside a linked worktree 484ms
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 855ms
     ✓ a host-made linked worktree holds the run 1128ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 485ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 1060ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1638ms
     ✓ runGit names ENOBUFS when output passes the limit 3396ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 2639ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 471ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1139ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 315ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 338ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 9935ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
     ✓ flags a .claude/agents/ mirror edit in a real git diff 726ms
     ✓ does NOT flag a .bkit/core/workflows/ edit (canonical source, not a mirror) 909ms
     ✓ flags a .cursor/commands/ mirror edit 750ms
     ✓ returns empty violations when diff has no mirror files (ground truth: empty diff paths) 748ms
     ✓ realGitAdapter diffPaths returns POSIX paths starting with the dir prefix 637ms
   ✓ compliance grader — skip-ci-not-head boundary (2)
     ✓ flags ship phase when HEAD carries [skip ci] (ground truth: real git log) 761ms
     ✓ does NOT flag non-ship phases even with [skip ci] HEAD 542ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 782ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 1558ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 1327ms
     ✓ without --phase grades, writes no rows and says so 1191ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (60 tests) 4336ms
   ✓ bkit status resume (49)
     ✓ design: a completed step resumes at the next one 318ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 4383ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ appends one compliance row per rule and returns the violations 389ms
     ✓ stamps HEAD as run.parentSha and close-gate as by.step by default 476ms
     ✓ stamps the given run's parentSha and step, so the rows join the close's other rows 408ms
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 1039ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 940ms
     ✓ passes every rule on a clean head 395ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 443ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 7477ms
   ✓ bkit disk prune — step files (10)
     ✓ min runs only min steps; max runs both 464ms
   ✓ bkit disk prune — lock (9)
     ✓ replaces a lock whose process is gone, or that is an hour old, and releases it 411ms
   ✓ ensureDiskSpace (3)
     ✓ under the threshold runs the max steps, then says why it is still too low 342ms
   ✓ bkit disk prune — notes (5)
     ✓ a sweep reports its notes and keeps them for that checkout until the next sweep 387ms
     ✓ a worktree of the checkout sees the main checkout's notes 358ms
     ✓ bkit tips prints the notes first, as a list with what to ask 501ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (115 tests) 8823ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 898ms
   ✓ bkit counters grant (6)
     ✓ grant at an ask:false debug or ship point needs an owner answer after the pause 378ms
   ✓ bkit counters progress (18)
     ✓ judges codeChanged on source only, from the rounds' parent commits 623ms
     ✓ judges codeChanged between the compared same-scope rounds 480ms
     ✓ trendLine for a fall without a code change says no source code changed 315ms
   ✓ bkit counters progress without strategy fields (3)
     ✓ loopProgress reports stuck when the latest round makes no source change after an earlier closing round 535ms
     ✓ loopProgress rejects option-like and NUL-bearing parentSha values without invoking git 324ms
   ✓ bkit counters escalate and escalate grant (17)
     ✓ counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1 363ms
     ✓ counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant 535ms
     ✓ counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout 304ms
     ✓ counters escalate keeps --file relative without leaking checkout root across linked worktrees 654ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 5054ms
   ✓ selected CI context evidence (3)
     ✓ pins selected evidence variables and clears inherited pins without selection 463ms
     ✓ accepts only matching complete CI receipts with nonempty logs 1833ms
     ✓ validates adapted legacy and fallback context through the same receipt path 689ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 6228ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 1008ms
     ✓ with a step name returns the commit of the row before that step's latest row 733ms
     ✓ falls back to the run start commit, and null with no run 901ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 595ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 1050ms
     ✓ skips a build-takeover row written inside the step it measures 803ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 1134ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 3215ms
   ✓ plan review summary and unreviewed listing (12)
     ✓ pendingPlanReviews counts built plans without an owner decision-answer row across worktrees and ignores hand-ticked boxes and legacy logs 360ms
     ✓ pendingPlanReviews skips non-slug fid directories and safely quotes shell metacharacters in worktree command paths 471ms
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 996ms
     ✓ pendingPlanReviews prefers a worktree's newer unreviewed PLAN_REVIEW pause over an older pause in the main checkout 365ms
     ✓ bkit plans summary rejects out-of-repo or traversal --decision-file paths and normalizes uncreated-parent symlinked paths 634ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 3801ms
   ✓ tipsBase (4)
     ✓ returns the main checkout from a worktree, not the worktree 355ms
     ✓ returns the worktree's top level when the main repo is bare, never the bare repo's parent 509ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 826ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 1308ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 1659ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 1274ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 3643ms
   ✓ bkit guard retries (7)
     ✓ bkit guard retries › lists the retry lines since the given time 565ms
     ✓ bkit guard retries › appends one friction row per rule with the count of new retries 547ms
     ✓ bkit guard retries › a second roll-up over the same retries raises no count 712ms
     ✓ bkit guard retries › two roll-ups at once count each retry once 566ms
     ✓ bkit guard retries › a retry before --since is counted by a later run with an earlier --since 571ms
     ✓ bkit guard retries › a bad --since exits 2 and rolls nothing up 301ms
     ✓ bkit guard retries › never writes command text into .bkit/friction.jsonl 373ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 4339ms
   ✓ SETUP_TIPS — detection (85)
     ✓ cloud tip names the Claude GitHub App and BKIT_ANTHROPIC_API_KEY only for cloud.agent claude 682ms
     ✓ project-docs (10)
       ✓ project documentation tip follows canonical area map state 477ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (420 tests) 5565ms
   ✓ build gaps-fix source checks (4)
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 384ms
   ✓ plan and design shared findings prompts and workflows (7)
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 327ms
(node:39863) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (142 tests) 2308ms
   ✓ buildSummary (41)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 898ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 1618ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ an out-of-goal row passes the ledger check and triage keeps it Exempt 488ms
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 1123ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1751ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 550ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 637ms
     ✓ asks for --checkout when two checkouts share the name, then picks one 307ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 3708ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 3017ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 907ms
   ✓ bkit completeness check (6)
     ✓ renders the contract for the tracker of the repo holding the file 379ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 1650ms
   ✓ runPreflight (12)
     ✓ reads the installing version from the package root when run from dist/ (no false downgrade) 300ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 1877ms
   ✓ the unit starter applies both worker limits only when budgeted 482ms
   ✓ template bkit-ci.yml, filled in (3)
     ✓ passes actionlint 399ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 1099ms
   ✓ readChangelogVersionDelta (5)
     ✓ resolves CHANGELOG.md from the built dist/ layout 409ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 142ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 335ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 279ms
stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > upgrades a file with no consumer drift (update action)
[bkit-upgrade] upgrade: .claude/agents/bkit-foo.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > reports conflict when consumer drift detected (does NOT overwrite)
[bkit-upgrade] conflict: .claude/agents/bkit-foo.md — consumer drift detected, NOT overwriting

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > creates new files that do not yet exist on disk
[bkit-upgrade] upgrade: .claude/agents/bkit-new.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > dry-run does not write files but reports what would change
[bkit-upgrade] [dry-run] upgrade: .claude/agents/bkit-foo.md

stdout | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] upgrade: .claude/agents/bkit-update.md

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > multiple candidates: mixed update/conflict/skip
[bkit-upgrade] conflict: .claude/agents/bkit-conflict.md — consumer drift detected, NOT overwriting

stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T5 — runUpgrade diff engine > skips missing template files without throwing
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-lOyZx9/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 1315ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 659ms
stderr | .bkit/core/engine/commands/install/upgrade.test.ts > P4.T6 — --non-interactive upgrade auto-apply > non-interactive: returns conflicts list with relPath and content
[bkit-upgrade] conflict: .claude/agents/bkit-test.md — consumer drift detected, NOT overwriting
[bkit-upgrade] 1 conflict(s) detected. Manually merge or revert consumer changes:
  - .claude/agents/bkit-test.md

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 418ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 781ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (28 tests) 413ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 138ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 153ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 258ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 352ms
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

 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 178ms
 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 196ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 78ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 125ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 45ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 35ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 43ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 22ms

 Test Files  84 passed (84)
   Affected  84 of 280 test files (related to 5 files)
      Tests  6392 passed | 3 skipped (6395)
   Start at  18:12:18
   Duration  1222.94s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798359102699-29235-74d794f004d2-0mahTh/reports/vitest-89245.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/untrusted-fence.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 4162ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 554ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 962ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 341ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 1203ms
     ✓ normalizeEvidenceFile returns repo-relative paths from a repo subdirectory so checkStaleEvidence detects edits 620ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 1289ms
(node:68155) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:68155) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 294ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 18022ms
   ✓ workflow progress command wiring (12)
     ✓ progress refuses contextless or mismatched numeric gates 373ms
     ✓ progress reads fresh plan groups 955ms
     ✓ progress resumes from saved run 900ms
     ✓ progress loop attempts and grants 2249ms
     ✓ workflow progress command wiring progress specialized completion producers 8456ms
     ✓ workflow progress command wiring progress accepts the ship base-check regression guard gate 343ms
     ✓ workflow progress command wiring progress gate only completions 1239ms
     ✓ progress normal debug attempts reset per run 333ms
     ✓ progress excludes noncompletions 2376ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 59404ms
   ✓ context › a linked worktree whose FID holds a workflow lock is workflow context 473ms
   ✓ context › a live lock whose FID has no worktree makes the main checkout workflow context 375ms
   ✓ context › a live lock whose FID has a worktree leaves the main checkout a chat 712ms
   ✓ context › any manage active marker makes every checkout a managed run 439ms
   ✓ context › an unreadable manage active marker counts as a managed run 544ms
   ✓ context › a path segment that is not a canonical FID slug yields no FID 616ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 703ms
   ✓ context › a failed context lookup falls back to chat in a feature worktree 486ms
   ✓ retry log › a retry from a linked worktree appends one 0600 line under the git common dir 487ms
   ✓ retry log › an active manage run gets the line in its inbox.jsonl 430ms
   ✓ retry log › a failed write leaves the retry running 356ms
   ✓ retry log › an unusable hold-once store lets the call run and records store-error 370ms
   ✓ retry log › two processes appending at once never interleave lines 667ms
   ✓ retry log › a refusal and its retry change no tracked file 618ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 908ms
   ✓ lost work › reset --hard on a clean feature worktree is allowed 468ms
   ✓ lost work › reset --hard on a clean main checkout is refused once 486ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8593ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 814ms
   ✓ lost work › single-file restore of a modified path is a hard deny 559ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8473ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 482ms
   ✓ feature worktree › plain git reset with nothing to lose runs 536ms
   ✓ feature worktree › git restore with nothing to lose runs 450ms
   ✓ feature worktree › git clean with nothing to lose runs 485ms
   ✓ feature worktree › git stash push with nothing to lose runs 486ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 608ms
   ✓ decisions apply --by=owner asks in a managed run on Claude 584ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 538ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 934ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 851ms
   ✓ lost work › a cd into a target the guard cannot resolve counts as at risk 585ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 738ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 4517ms
   ✓ lost work › a cd into a folder that does not exist also checks the checkout that would hold it 544ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 1193ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 1235ms
   ✓ lost work › a git command in a folder the command makes is judged by the checkout that holds it 579ms
   ✓ lost work › a cd to ~ or ~/x resolves with the home folder 477ms
   ✓ edit tiers › a cd that may not take effect keeps a ledger or live-file write a hard deny 477ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 684ms
   ✓ edit tiers › a project in a subfolder of a bigger repository keeps its own ledgers and live files 612ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 1080ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 987ms
   ✓ edit tiers › a write chained by && after a cd is judged in the cd's folder 655ms
   ✓ edit tiers › from a worktree or a nested project the protected files stay protected 587ms
   ✓ edit tiers › a cwd that is a symlink to a subfolder keeps the checkout's top folder 518ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 703ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 2261ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 2008ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 2649ms
   ✓ context › decisions apply --by owner in the space form is refused with the standard form as the retry, in and out of a managed run 699ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 715ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 1358ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (41 tests) 162503ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 5540ms
     ✓ local fix retains unchanged evidence at its original revision 2955ms
     ✓ changed earlier obligation forces full even when later reverted 2599ms
     ✓ validated challenge additions receive fresh coverage 2397ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 2462ms
     ✓ missing stale nonancestor merged or partial evidence selects full 4860ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 1871ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 2815ms
     ✓ incomplete CONCERNS baseline is not reusable 1839ms
     ✓ unresolved gaps survive multiple fix rounds 2751ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 6508ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 1505ms
     ✓ interrupted expansion resumes full within existing allowance 3750ms
     ✓ only applicable completed full report clears pending expansion 14051ms
     ✓ uncertain handover restarts full without extra allowance 5043ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 2362ms
     ✓ unchanged callers and documentation remain reachable for expansion 2055ms
     ✓ missing routing proof cannot enable holistic narrowing 3523ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 6482ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 4274ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 8041ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 4041ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 7621ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 7044ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 3117ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 3839ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 3418ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 1647ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 4625ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 4334ms
     ✓ completed full review clears an uncertain-provenance pending handover 4321ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 1228ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 2899ms
     ✓ round-2 scope leaves out a file only a dev merge changed 2313ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 2287ms
     ✓ round-2 scope keeps a file a merge commit resolved 2223ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 1805ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 3749ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 6811ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 4640ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2848ms

 Test Files  7 passed (7)
      Tests  269 passed (269)
   Start at  18:32:44
   Duration  163.91s (tests 99%, import 1%, transform 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798359102699-29235-74d794f004d2-0mahTh/reports/vitest-56605.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/steps.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/context.js dist/commands/workflow/steps.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2634 of 10879 lines (206 KB of 776 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
