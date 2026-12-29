
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/context.ts .bkit/core/engine/commands/workflow/review.integration.test.ts .bkit/core/engine/commands/workflow/steps.ts dist/commands/workflow/context.js dist/commands/workflow/steps.js

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1236-build-verify-narrower build-group-gate-11 is waiting for tests (up to 60s), 1st in line: in use by bkit tests run bkit:gate:changed 1197-task-groups-fail build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1197-task-groups-fail (pid 50780, since 01:33:59), last run took 0m1s; bkit tests run bkit:gate:changed 1369-step-15-automatic build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1369-step-15-automatic (pid 31168, since 01:01:04), last run took 40m41s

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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 167816ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1974ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3465ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1852ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4142ms
     ✓ continues only the explicitly recorded target through the public merge command 2829ms
     ✓ fetches the unseen feature head before classifying the base 1797ms
     ✓ fast forwards the feature before either base path is chosen 3893ms
     ✓ merges divergent feature tips without rebasing either side 2101ms
     ✓ continues the feature merge before starting a dev merge 3240ms
     ✓ publishes local code with a CI running head before bookkeeping 4036ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5097ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3324ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2085ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1563ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2699ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1778ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1984ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2524ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1768ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1929ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1200ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1384ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 729ms
     ✓ Path B once dev moved; --head checks a given commit 1071ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1051ms
     ✓ --merge-docs merges dev when docs/ is behind 1258ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1154ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1615ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1277ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1050ms
     ✓ --merge-docs skips an empty bkit:generate script 923ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 803ms
     ✓ --merge-docs never merges on dev itself 695ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1009ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1026ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 874ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 919ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 507ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1259ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1399ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1593ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1045ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1308ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1573ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1196ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1324ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 937ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 477ms
     ✓ exits 10 when the fetch fails 467ms
     ✓ refuses --merge-docs with --head, and an unknown --head 484ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1226ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1083ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1009ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 997ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1045ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1053ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 562ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 535ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2988ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 906ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 891ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1098ms
     ✓ a failed install stops ship (16) 892ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 971ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 954ms
     ✓ exits 10 when the fetch fails 761ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 543ms
     ✓ preserves unlanded file type changes in the shared landed comparison 547ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1195ms
     ✓ names only the file whose branch version never reached dev 1183ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1114ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1317ms
     ✓ a path under a directory named : that dev never touched is not reported landed 552ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 379ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 551ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2399ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2422ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2247ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2196ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4684ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4583ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 756ms
     ✓ local: names unpushed dev as the cause when the branch carries it 929ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 956ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2029ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1969ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1334ms
     ✓ uses tree entry equivalence for design and plan land cleanup 6340ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1786ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1691ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1489ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1420ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 965ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3324ms
     ✓ land removes the worktree when only the copied .env is untracked 2395ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2024ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2210ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3222ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2193ms
     ✓ landPr refuses a main-based PR without retrying 655ms
     ✓ landPr refuses when the PR base is unknown 621ms
     ✓ PR not open (closed): stops (17) at once, no retry 936ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 185493ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 489ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1684ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 364ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 707ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 354ms
     ✓ writes no limits for a workflow with no ask point 365ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 362ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 410ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 629ms
       ✓ a new run in the same chat gets its own session row 349ms
       ✓ names the host with no session field when the host sets no chat-id variable 326ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 595ms
       ✓ workflows start writes a session row with platform unknown when no host is found 596ms
       ✓ a run resumed in another host gets a second session row naming that host 1026ms
     ✓ opens the next run after a finished one, and after another workflow's run 363ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 412ms
     ✓ design / plan / build / debug book in the current worktree 420ms
     ✓ --lock-held checks the lock is ours 435ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 417ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 662ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 370ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 320ms
     ✓ an OPEN decision of an earlier run never resurfaces 374ms
     ✓ an OPEN decision mid-build prints its header fields 325ms
     ✓ openDecision carries the Gate header 330ms
     ✓ openDecision carries the Source changed header 376ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 326ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 684ms
     ✓ openDecision gate is null without the header 316ms
     ✓ openDecision gate ignores a Gate line below the header 333ms
     ✓ reads Test attempt from a tests pause 368ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 871ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 877ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 883ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 814ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 582ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 304ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1816ms
     ✓ --flush with nothing to record commits and pushes nothing 984ms
     ✓ --flush carries the named worktree's logs into the dev commit 1717ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2381ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2544ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2335ms
     ✓ closePr titles the PR by the record it carries 2295ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14740ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3590ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4250ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2576ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2313ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2226ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1930ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1960ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2737ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12969ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2013ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2024ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2765ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2096ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2020ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2269ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2330ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2356ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2128ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2383ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2196ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3272ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3540ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3295ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2134ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2201ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2984ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1761ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1842ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 564ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 423ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 591ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 548ms
       ✓ --ref, no push → route stop, no message 332ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 446ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1522ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1820ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1422ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1690ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1407ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1441ms
     ✓ --push on dev never carries a row whose references name another feature 1447ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1318ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2386ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1246ms
     ✓ --push commits in the named worktree, not the checkout it runs from 645ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4338ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 613ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1025ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 310ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 918ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 369ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 353ms
     ✓ a second run's record does not let this FID's close commit 427ms
     ✓ record is present after workflows close and before the push 901ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1589ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1688ms
       ✓ a run closed by workflow-failed keeps no parked copy 1656ms
       ✓ a run closed by workflow-done keeps no parked copy 1654ms
       ✓ a FAILED run gets no row 1715ms
       ✓ a DONE run gets no row 1696ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1623ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 419ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 393ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 747ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 601ms
     ✓ puts each --line after the summary, in flag order 566ms
     ✓ --summary prints the file and keeps a copy in --outbox 600ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 609ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 420ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1022ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 439ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 807ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 350ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1031ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 375ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 372ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 304ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 358ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 430ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (102 tests) 261148ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 2013ms
     ✓ install --claude does not write Serena or graphify examples 2582ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 1766ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1986ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1993ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1764ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 4409ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3366ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3000ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 5102ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4901ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4883ms
     ✓ malformed .mcp.json fails install instead of being overwritten 923ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4004ms
     ✓ an adopted copy of every template survives upgrade and check 5418ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4678ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 5077ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1832ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6135ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3055ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2037ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 2819ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 4519ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2873ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2848ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 5260ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5104ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3644ms
     ✓ a dry-run hook and CI token migration writes nothing 1823ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 4638ms
     ✓ a second check-name migration writes nothing 4433ms
     ✓ a dry-run check-name migration writes and moves nothing 1922ms
     ✓ a second Vale migration and a dry run write nothing 4615ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (2)
     ✓ check reports a missing OpenCode owner-answer policy and upgrade puts bkit's rows after the consumer's 4750ms
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3283ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2696ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2952ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2309ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2044ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2037ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1941ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1910ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2003ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1990ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2303ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2567ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2877ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2097ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 494ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 467ms
     ✓ passes -w when the consumer is a pnpm workspace root 465ms
     ✓ starts the package runner for the install and the re-exec 696ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 427ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3318ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 3562ms
     ✓ migrates legacy ownership without changing project text or core ownership 4568ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 3308ms
     ✓ previews project document migration without mutating the checkout 1978ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 3170ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2297ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2275ms
     ✓ install names the missing root lint-staged config under its own log prefix 1876ms
     ✓ check names the missing root lint-staged config under its own log prefix 1839ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1573ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1974ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2184ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2058ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 1852ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3787ms
     ✓ upgrade names each retired entry it removed 1838ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1810ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 3625ms
     ✓ upgrade over a contained settings file changes only the retired line 2056ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1686ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 2324ms
     ✓ five installed hosts (2)
       ✓ check over five installed hosts names each file holding a retired entry and exits 1 2157ms
       ✓ upgrade over five installed hosts removes and names each retired entry and a second check is clean 3903ms
     ✓ upgrade strips a retired hook command a registered hook-command row names, drops the emptied group and keeps the person's hook 834ms
   ✓ #1117 — upgrade retires stale Antigravity hook drivers and PreToolUse rules group (2)
     ✓ migrates pre-1114 antigravity hooks.json and retired readguard and rules drivers 2773ms
     ✓ upgrades legacy codex and opencode bkit-rules drivers idempotently and preserves customised drivers 5312ms
   ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver (1)
     ✓ #1006 — upgrade prunes retired shell rows and refreshes v6.2.0 Claude guardrails driver 2290ms
   ✓ #1143 — upgrade leaves a consumer's local ask rows in place (1)
     ✓ #1143 — upgrade keeps local ask rows byte for byte and writes no bkit.guard 2372ms
   ✓ upgrade refreshes bkit's ask rows in .grok/config.toml (1)
     ✓ upgrade replaces a stale Grok row, keeps the consumer's rows and names the rows of a file it cannot merge 5749ms
   ✓ #1079 — tracker adoption offer across connected and disconnected install/upgrade (2)
     ✓ connected install and upgrade offer the exact tracker adoption sentence 2493ms
     ✓ disconnected install and upgrade expose the self-contained guide without tracker setup calls 2340ms
   ✓ #1079 — area map migration and preservation across install and upgrade (4)
     ✓ install and upgrade converge old new both and fresh map shapes 8862ms
     ✓ area migration runs with no tracker and with adoption declined 5077ms
     ✓ customised local guides forms and project rules survive upgrade 2504ms
     ✓ resolved migration repeats with identical repository bytes 3736ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 121651ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1400ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2775ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2345ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2972ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4712ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2205ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1136ms
     ✓ uses tested on a local formal row with no source discriminator 2944ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 5357ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 3880ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5235ms
     ✓ diagnostic comparison runs each unchanged failed file once 1654ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1326ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 815ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1264ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1318ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2291ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1325ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4772ms
     ✓ does not attribute a later report generation to the original suite 2115ms
     ✓ compares distinct classes in one file with one runner invocation 2179ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4594ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1386ms
     ✓ keeps gate generations separate across resume and reused log retries 3181ms
     ✓ recognizes passing reports and custom logs by captured provenance 2406ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4917ms
     ✓ rejects source edits and unsafe generated output claims 8608ms
     ✓ invalidates passing observations when source or capture changes during comparison 5645ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 3154ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 842ms
     ✓ a failing file absent at the base commit is the branch's 452ms
     ✓ an undeclared bkit:test:file reads unknown 406ms
     ✓ a failed base install reads unknown and removes the worktree 476ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 694ms
     ✓ copies the worktreeCopy entries into the base checkout 707ms
     ✓ a base file run that writes no report reads unknown 628ms
     ✓ a passing CI run at the exact base sha settles none without a local run 444ms
     ✓ a CI run that cannot settle the base falls back to the local run 3467ms
     ✓ a pull_request-event CI run at the base sha does not settle none 622ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 574ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 538ms
     ✓ the base test run does not inherit the hooks-off git config 584ms
     ✓ adopt follows the run's runtimeWorktrees 1156ms
     ✓ preserves pinned plain base numbers and nested-report case order 2720ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 2582ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 6555ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 3336ms
     ✓ refuses to overwrite a symlink target at --out 2330ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 1383ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 2369ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (58 tests) 104460ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1466ms
     ✓ local fix retains unchanged evidence at its original revision 910ms
     ✓ changed earlier obligation forces full even when later reverted 1038ms
     ✓ validated challenge additions receive fresh coverage 1460ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 925ms
     ✓ missing stale nonancestor merged or partial evidence selects full 1934ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 853ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1272ms
     ✓ incomplete CONCERNS baseline is not reusable 835ms
     ✓ unresolved gaps survive multiple fix rounds 1064ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 2552ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 714ms
     ✓ interrupted expansion resumes full within existing allowance 1604ms
     ✓ only applicable completed full report clears pending expansion 4815ms
     ✓ uncertain handover restarts full without extra allowance 1679ms
   ✓ disabled candidate compatibility (4)
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 1972ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 1442ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 873ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 436ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 395ms
     ✓ explicit `bkit help` prints the same usage and exits 0 380ms
     ✓ `bkit check --claude` (stray module flag) errors 422ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 398ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 868ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 800ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 876ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1103ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1789ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 804ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 607ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 628ms
     ✓ plan installs dependencies like build and debug 680ms
     ✓ design stops on a failed install (5) 617ms
     ✓ plan stops on a failed install (5) 630ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 589ms
     ✓ tracks origin/feat/{fid} when only the remote has it 733ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 599ms
     ✓ reports a package manager that could not run (127) apart from a failed install 688ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1535ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1187ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1396ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1632ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1390ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1941ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1995ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1893ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2123ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2577ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2558ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 2193ms
     ✓ build: a submodule with an inner edit survives resume 2144ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1771ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1880ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1730ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1904ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1906ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 375ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 793ms
     ✓ finishes a CI round only with its own failed job count 364ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 392ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 407ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 414ms
   ✓ bkit steps finish (33)
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 377ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 387ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 650ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 379ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 446ms
     ✓ a step that is not a code step never runs bkit:generate 428ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 795ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 781ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 776ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 657ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 809ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 941ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 596ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 601ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 488ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 693ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 581ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 588ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 520ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 686ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 435ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 770ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 312ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 328ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 348ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 634ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 744ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 541ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 448ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 498ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 320ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 90125ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1420ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 352ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 429ms
     ✓ aborts a rebase only when one is in progress 487ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 454ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 413ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 474ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 537ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 368ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 513ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 349ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 837ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 814ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 809ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 497ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 493ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 438ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 469ms
     ✓ skips an error file in the log folder that is a directory 453ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 466ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 480ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 462ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 448ms
     ✓ a debug run in SOAK mode always needs a handover 355ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 657ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 689ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3562ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 663ms
       ✓ counts subagents of an earlier chat the run's session rows name 469ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1058ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 700ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1467ms
       ✓ records no context block, and still closes, outside a Claude Code session 577ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 682ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 899ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 512ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 452ms
     ✓ records ending held and publish false on the workflow-done row 450ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 369ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 453ms
     ✓ an unwritable stats path is logged and never fails the close 451ms
     ✓ appends the completeness row before the workflow-done row 514ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 468ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 572ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 801ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 482ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 481ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1044ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 390ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 446ms
     ✓ --number without --outbox is a usage error 421ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1753ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3263ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1648ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1306ms
     ✓ a close that landed releases the lock 1643ms
     ✓ removes the worktree before it releases the lock 1644ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 303ms
     ✓ refuses a code conflict and aborts the rebase on the spot 306ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 746ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 437ms
     ✓ produces byte-identical output to merge=union 891ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 455ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 466ms
     ✓ refuses a lockfile whose regenerate command fails 364ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 609ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 568ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 382ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 424ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 526ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 645ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 381ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 971ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1459ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 380ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 595ms
     ✓ --mode=abort pushes when the branch has no open PR 525ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 427ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 333ms
     ✓ --open-pr carries the MCP answer and skips gh 477ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 713ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 817ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2019ms
     ✓ skip-ci HEAD on the replay is refused 568ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1379ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 633ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1096ms
     ✓ a fetch that fails exits 10 506ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 636ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 685ms
     ✓ scan-diff attributes deletion to its old test ins… 643ms
     ✓ scan-diff consumes each moved assertion once and … 670ms
     ✓ scan-diff does not match identical assertions fro… 667ms
     ✓ scan-diff does not match the same leaf test name … 621ms
     ✓ scan-diff does not match a same-named test with d… 639ms
     ✓ scan-diff does not match a same-named test with c… 749ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 661ms
     ✓ --paths with no match exits 1 565ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 506ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 854ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 842ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 581ms
     ✓ scan-diff ignores a removed comment in a test file 612ms
     ✓ scan-diff ignores an assertion moved within the file 600ms
     ✓ scan-diff still reports a removed assertion 584ms
     ✓ scan-diff reports an assertion re-added only outside the test file 559ms
     ✓ scan-diff finds an added pytest mark skip 625ms
     ✓ scan-diff finds an added unittest skip 592ms
     ✓ scan-diff finds an added bare skip call 563ms
     ✓ scan-diff ignores a quoted skip in a documentation file 563ms
     ✓ scan-diff ignores a marker literal in a non-test source file 596ms
     ✓ scan-diff ignores an assertion whose expectation changed 620ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 576ms
     ✓ scan-diff reports a deleted test file 583ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 444ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 510ms
     ✓ reports undeclared and runs nothing with an empty script 537ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 604ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 729ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 459ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2798ms
     ✓ vitest — with no report path the test file is left as it was 1700ms
     ✓ a run naming files of two kinds is refused as a usage error 763ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 913ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1127ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 604ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 728ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30892ms
stdout | .bkit/core/engine/install/modules/index.integration.test.ts > installed disabled candidate lifecycle > disabled candidate lifecycle survives all five host renders
[bkit-install] Running core payload pass
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 262 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 627ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 353ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 385ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 639ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 929ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 426ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1675ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 611ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 318ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 416ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 409ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 385ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 356ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1334ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1551ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1111ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1250ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1232ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 670ms
     ✓ runs the full gate for replayed debug code 838ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1223ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1191ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1413ms
     ✓ a push that fails without a server answer is returned once, never retried 1003ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1368ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 933ms
     ✓ lands from a clone whose fetch refspec omits dev 1234ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1310ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 935ms
     ✓ a CI selection keeps the failed job names, capstone left out 527ms
     ✓ filters branch and PR discovery by configured workflow and exact head 543ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1215ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1124ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 955ms
     ✓ checks the named repository base and fails closed on missing evidence 438ms
     ✓ rejects MCP capstone jobs belonging to another run 433ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 546ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 427ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 621ms
     ✓ a failed re-trigger push names the cause in the log 395ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 816ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1480ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 704ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 536ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 576ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 570ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 327ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 700ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 870ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 884ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 632ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 399ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 382ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1753ms
   ✓ bkit runs context (21)
     ✓ debug: a failure test run is a failed run 365ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 429ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 317ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 534ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 350ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 346ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1755ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 417ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 342ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 337ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 412ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 408ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 396ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 402ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 413ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (303 tests) 78802ms
   ✓ closed workflow runs do not supply a slop base to the full gate 855ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 636ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3207ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1264ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 992ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 383ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 417ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 433ms
     ✓ a log under the outbox is named main-checkout relative in the record 469ms
     ✓ a log small enough is copied whole: not clamped, raw null 359ms
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 314ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1001ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 354ms
     ✓ numbers runs within the workflow's active run and per step 948ms
     ✓ tests run --file records the tested snapshot on its test-run row 392ms
     ✓ a FAIL test-run row records each failing case as file and name 420ms
     ✓ a PASS test-run row records no failed tests 1003ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 419ms
     ✓ preserves the formal result when local evidence capture is unavailable 1203ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 553ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 1303ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 540ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 337ms
     ✓ the nothing-to-run row records the tested snapshot 364ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 319ms
     ✓ an empty selection whose raw log cannot be written records no PASS 311ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1004ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 755ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1181ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 850ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 518ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 509ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 580ms
     ✓ a deleted file that no file mentions passes and the log says so 410ms
     ✓ a failed importer search runs the whole check 714ms
     ✓ --changed-since=feature-base starts at the feature's start commit 743ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 469ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 927ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 381ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 412ms
     ✓ a failing required push gate leaves the failed marker 369ms
     ✓ uncommitted code blocks the receipt until it is committed 694ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 416ms
     ✓ only the required push gate records a receipt 561ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 663ms
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 508ms
     ✓ a planned test that passes is a vacuous gap, exit 1 318ms
     ✓ a file that fails to load is a red of kind red-not-loaded 470ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 314ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 440ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 589ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 904ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 482ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 724ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 588ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1049ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 428ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 603ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 758ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 525ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 719ms
       ✓ tests red records no from when no earlier task naming the test has a baseline 335ms
       ✓ a resumed tests red skips a taken-over entry 499ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 659ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 952ms
     ✓ green: a passed-accepted test is already landed, not a gap 428ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 436ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 605ms
     ✓ green: --group audits only that group's tasks 429ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 580ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 641ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 677ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 622ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 687ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 394ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 699ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 488ms
     ✓ green: lists each gap kind, with the runner output 504ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 821ms
       ✓ green keeps an excepted existing test that fails as not-green 330ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 342ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 451ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 450ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 321ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1228ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 320ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 338ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 300ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 335ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 385ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 1012ms
   ✓ lockBaselines across build restarts (1)
     ✓ a legacy changedTests record with an answered CHANGED_TESTS decision stays unapproved: exit 11 and a takeover task 395ms
   ✓ touchedTests across build runs (9)
     ✓ an earlier run's planned test that dev changed before this run started is not touched 374ms
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 379ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 390ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 366ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 490ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests) 27439ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1066ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2978ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2924ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 634ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 4587ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 661ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4164ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 2274ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 2563ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 867ms
     ✓ a resumed build run moves nothing 1560ms
     ✓ a third run moves run 2's files into build-run-2 847ms
     ✓ a name clash in build-run-n fails the start and moves nothing 759ms
     ✓ context brief --next returns group 1 after the move 1474ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 25419ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 364ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 307ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 418ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 433ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 300ms
   ✓ importersOf (7)
     ✓ importersOf lists the unchanged files that import or reference a deleted file's path 317ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 851ms
     ✓ counts files committed since --base 500ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 663ms
     ✓ runs nothing and exits 0 when no file changed 581ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 569ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 872ms
     ✓ runs the --fallback gate even when no file changed, as it did before 716ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 471ms
     ✓ exits 4 when the gate could not run 651ms
     ✓ changed-since exits 81 with the holder read from the status file 658ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 691ms
     ✓ exits 1 when the gate exits 75 and writes no status file 677ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 643ms
     ✓ tests changed prints the waiting-for-room note while it waits 632ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1777ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 3034ms
     ✓ lists a file the subagent committed after the last step-done commit 719ms
     ✓ lists the same file when it is left uncommitted 635ms
     ✓ leaves out a file only the previous step's own commit touched 692ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 708ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1088ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 775ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 981ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 981ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (18 tests) 47594ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 3394ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 2657ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1942ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1860ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1677ms
   ✓ planned-test refusal and takeover (8)
     ✓ a fix that removes lines of an open task's planned test in its own group 1711ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1491ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 874ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 997ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 945ms
     ✓ a later run's tests step finishes when dev changed an earlier run's planned test before the run started 1543ms
     ✓ a later run's refusal of its own edit names the run-start lines to restore 1226ms
     ✓ the code step's refusal identifies the recorded red to restore 1009ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1964ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 5530ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 7641ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 3094ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 8031ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 45592ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 557ms
     ✓ names each net-new and worsened finding in the log and the JSON 333ms
     ✓ fails on a net score rise with no net count change 331ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 351ms
     ✓ treats a net score at or below 0.001 as float noise 339ms
     ✓ passes when the change only resolves findings 324ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 323ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 377ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 361ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 339ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 306ms
     ✓ exits 4 on a dropped net field instead of silently passing 359ms
     ✓ exits 4 on no summary instead of silently passing 338ms
     ✓ exits 4 on output that is not JSON instead of silently passing 332ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 597ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5639ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4424ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1036ms
     ✓ a genuinely new finding fails the gate 776ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 908ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 970ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 860ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1353ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 454ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 306ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 1 when the remote head is not an ancestor (a rewritten PR head) 318ms
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 491ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 567ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 410ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 332ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 608ms
     ✓ a top-level glob in the setting does not reach into folders 309ms
     ✓ exits 7 when a commit or its base cannot be read 309ms
     ✓ exits 0 when an audit template changes only below its bkit:end, and says why 322ms
     ✓ refuses an audit template that changes a line above its bkit:end, beside one changed only below its bkit:end 379ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 374ms
     ✓ refuses an audit template whose bkit:end line itself changes, beside one changed only below its bkit:end 349ms
     ✓ refuses an audit template that is new at the pushed commit, beside one changed only below its bkit:end 403ms
     ✓ refuses an audit template that is deleted at the pushed commit, beside one changed only below its bkit:end 371ms
     ✓ refuses an audit template renamed at the pushed commit, beside one changed only below its bkit:end 389ms
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 380ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 335ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 356ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 414ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 432ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 492ms
     ✓ --target=main refuses a change to an audit template's project section only 553ms
     ✓ --target=main accepts a plans-only range 353ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 541ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 437ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 423ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 363ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 487ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 457ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 367ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 401ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 377ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 469ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 422ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 510ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 400ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 372ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 324ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 713ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 716ms
1-minute load 12.71, limit 0.00, waited 1 s — not started
1-minute load 12.58, limit 0.00, waited 1 s — not started
1-minute load 12.58, limit 0.00, waited 1 s — not started
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 25486ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 7988ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4072ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2801ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1237ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1473ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 919ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2346ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1173ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1258ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 2208ms
[feat/test abba760] gate
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 35735ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2204ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2215ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 306ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2155ms
     ✓ does not fall back through a malformed later success receipt 1245ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 752ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 763ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 862ms
     ✓ a gate that has not finished leaves no failed receipt 648ms
     ✓ the restore step leaves another worktree's .failed file alone 572ms
     ✓ a pending attempt whose process is gone is not treated as running 2050ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1823ms
     ✓ a push gate the hold limit stopped exits 124, hands the held-too-long status file on and earns no proof 1515ms
     ✓ a push started with BKIT_PUSH_FAST=1 (4)
       ✓ takes the tests lock whole and skips the load wait, and its command sees neither switch 1211ms
       ✓ runs at normal speed and says so when the lock script is too old 1324ms
       ✓ changes nothing when the variable is '' 1263ms
       ✓ changes nothing when the variable is '0' 1276ms
     ✓ executes the full gate and carries its proof across bookkeeping and empty commits 1277ms
     ✓ a full-gate receipt carries an audit template's project-section increment to the minimum gate 1358ms
     ✓ requires proof even when the pushed increment changes no files 672ms
     ✓ ignores malformed receipts 827ms
     ✓ does not record a tracked tree 469ms
     ✓ does not record a untracked tree 430ms
     ✓ does not record a mutated tree 636ms
     ✓ does not record a committed tree 558ms
     ✓ records no proof for a failed gate or lighter gate 1013ms
     ✓ requires integration proof when integration is declared 1095ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1739ms
     ✓ a new branch with only bookkeeping after a receipted ancestor takes the minimum gate 797ms
     ✓ invalidates proof when the gate definition changes 674ms
     ✓ keeps whole-branch docs-only classification and rejects mixed argument modes 407ms
     ✓ passes opts.env only to the gate child process without mutating process.env 768ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 36007ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 385ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 310ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 319ms
     ✓ path containing a space is staged and committed 322ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 338ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 343ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 833ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 446ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 375ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 380ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 397ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 350ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 485ms
     ✓ commits a deleted literal file and a filename beginning with two dots 584ms
     ✓ commits a new dangling symlink as one file 317ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 346ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 300ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 534ms
     ✓ --path records its commit on the run's record, like every other commit mode 702ms
     ✓ a recorded ledger commits only the rows the run appended 694ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 785ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 668ms
     ✓ commitBookkeeping refuses when a recorded path changed 399ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 484ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 506ms
     ✓ under --mode=commit counts the squashed paths as something to commit 518ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 388ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 342ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 362ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 430ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3553ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 638ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 338ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 399ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 320ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 474ms
     ✓ real ledger append refuses supplied attribution without changing bytes 446ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 759ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 30880ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 4110ms
     ✓ a foreign commit made mid-run never reaches the remote 3821ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 4123ms
     ✓ push from a level local dev is a plain push 1574ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 4053ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 3310ms
     ✓ two records on dev: each push selects its own FID's commits 3795ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 1330ms
     ✓ close commit tree excludes foreign files 2241ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 2518ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 20845ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 313ms
     ✓ a call launched from a git hook writes no engine-call row 722ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 822ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 536ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 367ms
     ✓ completes missing subagent attribution before a real append 450ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 493ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2401ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 462ms
     ✓ resolves a pending ledger intent after its invocation is stale 452ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 326ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7462ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1136ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1477ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 318ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1154ms
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 15794ms
   ✓ best effort comment friction (4)
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 1302ms
   ✓ bounded nonfatal publication (10)
     ✓ reserves new comment opportunity within total delivery budget 498ms
   ✓ github client (8)
     ✓ github fetch marks a closed issue terminal and an open one not 331ms
   ✓ postCommentOnce (13)
     ✓ progressBinding ignores non-sha256 run.progress values containing newlines or mentions and falls back to the deterministic hash 564ms
     ✓ invalidates missing corrupt and unsupported progress cache 628ms
   ✓ label writes (5)
     ✓ writeLabels creates missing next:* label on linear before updating issue labels and state 323ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (125 tests) 11636ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 463ms
     ✓ keeps each context's own section banner and drops every other context's 1087ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 371ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 308ms
     ✓ diff from a group start covers only the group's commits 330ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 416ms
     ✓ --reset-log empties the step's clamp log before the record lands 603ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the local dev meeting point when the branch was cut from a local dev ahead of origin/dev 322ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 581ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 572ms
     ✓ context diff without --base leaves out an unpushed local dev commit 370ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 15242ms
   ✓ bkit fids parse --prompt-file (68)
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 804ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 7024ms
   ✓ bkit tasks currency (6)
     ✓ currency judges base...against (origin/dev), not base...HEAD 371ms
   ✓ bkit tasks takeover (28)
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 338ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 573ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 501ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 346ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 9569ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 586ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 369ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 942ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 360ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 15954ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 384ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1268ms
     ✓ refuses merged entry when current feature evidence cannot be read 354ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 541ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 392ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 11923ms
   ✓ bkit doctor — integration (8)
     ✓ requires a provider only for installed OpenCode agents: false 719ms
     ✓ requires a provider only for installed OpenCode agents: true 721ms
     ✓ exits 0 on a minimal consumer (no crash) 677ms
     ✓ prints [bkit-doctor] log prefix 705ms
     ✓ prints Payload roots line (WS5-T1) 699ms
     ✓ emits bkit-version-pin-stale advisory when installed version > on-disk version 742ms
     ✓ bkit doctor lists a stale adopted cloud bootstrap 773ms
     ✓ writes only the .bkit/advisories.md artifact (no other side effects) 760ms
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 525ms
     ✓ writes zero files (purely read-only — write-set assertion) 524ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 522ms
     ✓ reports opencode as absent when .opencode/ does not exist 502ms
   ✓ bkit doctor — [mcp-env] advisory surface (8)
     ✓ doctor subprocess surfaces mcp-env advisory in output when .env.example present without .env 749ms
   ✓ bkit status — multi-provider (Task 5 / #281) (2)
     ✓ shows both providers with (active) marker on the active one 501ms
     ✓ keeps singular provider: format when only one provider installed 518ms
   ✓ bkit doctor — multi-provider cred check (Task 5 / #281) (2)
     ✓ checks credentials for ALL installed providers 717ms
     ✓ marks the active provider with (active) label in doctor output 719ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7641ms
   ✓ workflow progress command wiring (12)
     ✓ progress reads fresh plan groups 341ms
     ✓ progress resumes from saved run 369ms
     ✓ progress loop attempts and grants 913ms
     ✓ workflow progress command wiring progress specialized completion producers 3587ms
     ✓ workflow progress command wiring progress gate only completions 562ms
     ✓ progress excludes noncompletions 1049ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (95 tests) 6811ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 559ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 930ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 307ms
     ✓ challenge gate without --base sizes only the branch's own lines 393ms
   ✓ bkit challenge merge — shared findings integration (17)
     ✓ challenge merge resets round-1 checked finding to needs-validation in round 2 when evidence.files were touched 323ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (137 tests) 6743ms
   ✓ bkit status route (19)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1314ms
   ✓ bkit status resume with an unticked takeover task (5)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1108ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (115 tests) 3915ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 375ms
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 9527ms
   ✓ bkit roadmap mirror (8)
     ✓ writes the row in the worktree, then commits and pushes the same row on dev 1608ms
     ✓ lands the same docs/roadmap.md bytes on dev as it writes on the branch, a second apart 1330ms
     ✓ appends the branch's row byte for byte on dev when dev lacks the feature's earlier rows 1350ms
     ✓ never touches the main checkout and never pushes its local dev commits 1385ms
     ✓ run from a checkout on dev writes the row once and mirrors nothing 447ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1399ms
     ✓ a refused dev push is logged, never fails the close 1274ms
     ✓ an unreachable remote is logged, never fails the close 452ms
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

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (142 tests) 6492ms
   ✓ runLines (5)
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 458ms
   ✓ vitest.setup.ts host session isolation (2)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars, and points the Claude and Codex chat folders at an empty temp folder 2523ms
     ✓ vitest.setup.ts strips BKIT_COMPACTION_ADVICE alongside host session vars 852ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 389ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 1686ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 3427ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 6170ms
   ✓ bkit review unit (27)
     ✓ review check validates flags, scrubs and caps why and evidence run, replays identical retry, and refuses invalid or over-budget checks 403ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 548ms
     ✓ review check supersedes a stale same-round rejected check instead of throwing EXIT_CONFLICT or replaying the stale sha 703ms
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 309ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 430ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 6390ms
   ✓ repo facts on a real repository (6)
     ✓ a host-made linked worktree holds the run 361ms
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 305ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1334ms
     ✓ runGit names ENOBUFS when output passes the limit 732ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 706ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1115ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 2483ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 406ms
     ✓ with a step name returns the commit of the row before that step's latest row 342ms
     ✓ falls back to the run start commit, and null with no run 393ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 379ms
     ✓ skips a build-takeover row written inside the step it measures 313ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 417ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (420 tests) 1026ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (60 tests) 1590ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 6353ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 364ms
     ✓ commits only a literal filename containing pathspec characters 1363ms
     ✓ all-months bookkeeping requires an explicit caller allowance 301ms
     ✓ subdirectory root checks HEAD ancestors relative to root 1270ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 2803ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 4387ms
   ✓ realGitAdapter — hook variables (1)
     ✓ reads the cwd repo when GIT_DIR points at another repo 389ms
   ✓ bkit comply — row labels (3)
     ✓ labels rows with the origin remote's owner/repo (resolveRepoSlug) and the repo's pinned bkit version 782ms
     ✓ falls back to unknown/repo without an origin remote, never to bkit.repoSlug 766ms
     ✓ without --phase grades, writes no rows and says so 690ms
 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 1467ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 563ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (26 tests) 1332ms
   ✓ plan review summary and unreviewed listing (12)
     ✓ plans summary normalizes external worktree, symlinked uncreated logDir, and subdirectory-relative --decision-file paths to repo-relative 336ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 3130ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (77 tests) 449ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2281ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 863ms
     ✓ validates adapted legacy and fallback context through the same receipt path 302ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (142 tests) 775ms
   ✓ buildSummary (41)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 402ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 207ms
 ✓ .bkit/core/engine/commands/comply.test.ts (46 tests) 2085ms
   ✓ gradeCompliance — the grade bkit workflows close runs before its report (7)
     ✓ with a squash sha, grades from the squash's parent so earlier feature commits count 467ms
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 428ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1535ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 662ms
   ✓ bkit challenge merge with the real ledger commands (2)
     ✓ steps finish rows from two rounds drive the round-2 merge to pause on a stuck trend 429ms
(node:79468) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (101 tests) 1145ms
stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > writes .bkit/advisories.md to the consumer cwd, creating .bkit/ if missing
[bkit-install] Wrote .bkit/advisories.md (1 item).

stdout | .bkit/core/engine/checks/after/index.test.ts > writeAdvisoriesArtifact > overwrites an existing artifact on each call
[bkit-install] Wrote .bkit/advisories.md (0 items).

 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (18 tests) 724ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 942ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 414ms
 ✓ .bkit/core/engine/checks/after/index.test.ts (57 tests) 342ms
 ✓ .bkit/core/engine/audits/workflows/local-gate-audit.test.ts (53 tests | 3 skipped) 96ms
 ✓ .bkit/core/engine/ledgers/status.test.ts (39 tests) 109ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1765ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1505ms
 ✓ .bkit/core/engine/checks/before/index.test.ts (26 tests) 499ms
 ✓ .bkit/core/engine/commands/install/doctor.test.ts (19 tests) 402ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 403ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 338ms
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
[bkit-upgrade] Template not found: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-upgrade-test-v3ex7t/nonexistent.md — skipping .claude/agents/bkit-foo.md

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

 ✓ .bkit/core/engine/commands/install/upgrade.test.ts (45 tests) 144ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 128ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 100ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 68ms
 ✓ .bkit/core/engine/checks/after/host-permissions.test.ts (28 tests) 99ms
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

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 69ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 80ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 72ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 48ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 29ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (11 tests) 28ms
 ✓ .bkit/core/engine/install/version-file.integration.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 21ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms

 Test Files  84 passed (84)
   Affected  84 of 280 test files (related to 5 files)
      Tests  6409 passed | 3 skipped (6412)
   Start at  01:39:53
   Duration  641.27s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798385985964-98542-5b06d2da49fa-zGl6FQ/reports/vitest-13196.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts .bkit/core/engine/audits/repo/agent-wording.test.ts .bkit/core/engine/audits/repo/dogfood-templates.test.ts .bkit/core/engine/audits/workflows/untrusted-fence.test.ts .bkit/core/engine/commands/workflow/progress.integration.test.ts .bkit/core/engine/commands/workflow/review-findings.test.ts .bkit/core/engine/commands/workflow/review.integration.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1236-build-verify-narrower

 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 1602ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 315ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 472ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 437ms
(node:2378) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:2378) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 163ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 34ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 7872ms
   ✓ workflow progress command wiring (12)
     ✓ progress reads fresh plan groups 350ms
     ✓ progress resumes from saved run 380ms
     ✓ progress loop attempts and grants 920ms
     ✓ workflow progress command wiring progress specialized completion producers 3760ms
     ✓ workflow progress command wiring progress gate only completions 593ms
     ✓ progress excludes noncompletions 1081ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 39957ms
   ✓ retry log › two processes appending at once never interleave lines 361ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 429ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8272ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 373ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8274ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 390ms
   ✓ feature worktree › plain git reset with nothing to lose runs 322ms
   ✓ feature worktree › git stash push with nothing to lose runs 336ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 498ms
   ✓ decisions apply --by=owner asks in a managed run on Claude 365ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 347ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 607ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 524ms
   ✓ lost work › a cd into a target the guard cannot resolve counts as at risk 350ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 482ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 3080ms
   ✓ lost work › a cd into a folder that does not exist also checks the checkout that would hold it 381ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 829ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 695ms
   ✓ lost work › a git command in a folder the command makes is judged by the checkout that holds it 380ms
   ✓ lost work › a cd to ~ or ~/x resolves with the home folder 333ms
   ✓ edit tiers › a cd that may not take effect keeps a ledger or live-file write a hard deny 320ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 421ms
   ✓ edit tiers › a project in a subfolder of a bigger repository keeps its own ledgers and live files 339ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 671ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 537ms
   ✓ edit tiers › a write chained by && after a cd is judged in the cd's folder 326ms
   ✓ edit tiers › from a worktree or a nested project the protected files stay protected 402ms
   ✓ edit tiers › a cwd that is a symlink to a subfolder keeps the checkout's top folder 306ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 392ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 1327ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 1015ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 973ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 395ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 671ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (58 tests) 118283ms
   ✓ disabled candidate evidence selection (6)
     ✓ first reviews and ordinary production repeats stay full 1818ms
     ✓ local fix retains unchanged evidence at its original revision 1217ms
     ✓ changed earlier obligation forces full even when later reverted 1138ms
     ✓ validated challenge additions receive fresh coverage 1947ms
     ✓ tick without matching active-run evidence cannot preserve eligibility 1318ms
     ✓ missing stale nonancestor merged or partial evidence selects full 2677ms
   ✓ disabled candidate coverage (5)
     ✓ complete revision-bound coverage union is observational only 997ms
     ✓ missing duplicate conflicting or wrong-revision coverage is refused 1569ms
     ✓ incomplete CONCERNS baseline is not reusable 1029ms
     ✓ unresolved gaps survive multiple fix rounds 1295ms
     ✓ candidate report cannot tick tasks or complete production holistic verify 2983ms
   ✓ disabled candidate mandatory expansion recovery (4)
     ✓ full obligation is durable before expansion begins 796ms
     ✓ interrupted expansion resumes full within existing allowance 1785ms
     ✓ only applicable completed full report clears pending expansion 10341ms
     ✓ uncertain handover restarts full without extra allowance 3166ms
   ✓ disabled candidate compatibility (4)
     ✓ selected logs preserve decisions and original evidence access 1536ms
     ✓ unchanged callers and documentation remain reachable for expansion 1766ms
     ✓ missing routing proof cannot enable holistic narrowing 1755ms
     ✓ headers gaps loosened handling and decision pauses remain compatible 3141ms
   ✓ disabled candidate challenge round 1 findings (group 3) (5)
     ✓ completed full report with commit=auto commits cleared handover and leaves working tree clean 1832ms
     ✓ restarted full review clears uncertain handover and survives build-decision commit 3501ms
     ✓ fenced headings in production reports and untrusted diffs do not trigger candidate guards 1967ms
     ✓ steps-finish tick is accepted while unbacked untick forces full 2705ms
     ✓ planRevision edits at reviewedRevision or same-revision repeats and stale empty-range diffs force full 2891ms
   ✓ disabled candidate challenge round 1 findings (group 5) (7)
     ✓ contradictory unresolved gaps between Review Coverage and Identified Gaps Log are rejected 1429ms
     ✓ candidate selection and handover persistence reject escaping or symlinked paths 1801ms
     ✓ steps finish refuses to read or overwrite escaping handover artifact paths 1854ms
     ✓ candidate selection rejects non-SHA revision flags before invoking git 797ms
     ✓ candidate context keeps untrusted data inside the fence and ends at END UNTRUSTED after handover persistence 2118ms
     ✓ quoted review coverage or handover headings inside code fences do not block production finish 2391ms
     ✓ completed full review clears an uncertain-provenance pending handover 1891ms
   ✓ disabled candidate challenge round 1 findings (group 6) (5)
     ✓ challenge addition requires folded Fix now answer on its own question block 3087ms
     ✓ persistCandidateFullReview preserves handover when artifact equals sourceReport, omits cwd, and rejects destination retargeting 736ms
     ✓ candidate coverage and handover sections handle CRLF and preserve subsequent headings when cleared 712ms
     ✓ pending full review persistence omits local cwd path from tracked reports 742ms
     ✓ production verification and task ticking refuse partial or empty review coverage blocks 3159ms
   ✓ disabled candidate challenge round 1 findings (group 8) (2)
     ✓ challenge task addition requires an active owner Fix now answer for that exact question and task 3429ms
     ✓ pending full review diagnostics scrub secrets and collapse newlines within bounded length 994ms
   ✓ disabled candidate challenge round 2 findings (group 9) (5)
     ✓ challenge addition accepts real owner decisions-apply rows with fixTask and rejects pre-counts or non-challenge answers 2451ms
     ✓ open takeover group finishes verify and gate without clearing unrelated pending full review 2289ms
     ✓ prefix headings, gap-count lines, and fenced untrusted markers do not break production reports or gap matching 1192ms
     ✓ uncertain handover full review binds active plan and run, checks unresolved gaps, and ignores non-positive link group 1925ms
     ✓ unclosed code fences or stray untrusted markers cannot hide candidate coverage or pending handovers 2297ms
   ✓ disabled candidate challenge round 2 findings (group 11) (5)
     ✓ candidate path containment rejects case-varied secret files, envrc, and harvest paths 1258ms
     ✓ uncertain handover preserves holistic or group scope and requires active-run plan and run match 2577ms
     ✓ production verification and task ticking refuse stale or non-SHA fresh revisions and empty plan in review coverage 2907ms
     ✓ selectCandidateReview rejects an intermediate tick followed by an unbacked untick in chronological order 2114ms
     ✓ steps finish enforces pending full review when invoked from a checkout subdirectory 1053ms
   ✓ bkit review CLI integration (10)
     ✓ review open prints open findings with status basis and writes artifact 537ms
     ✓ review open builds round-2 scope from round-1 commit plus stale-evidence files and falls back on unresolved base 1323ms
     ✓ round-2 scope leaves out a file only a dev merge changed 1046ms
     ✓ round-2 scope keeps a feature change to a file dev also changed 917ms
     ✓ round-2 scope keeps a file a merge commit resolved 976ms
     ✓ review check records finding-check row with scrubbed capped why and normalised evidence files 643ms
     ✓ review check replays identical retry with replayed true and refuses different result for checked finding 1477ms
     ✓ review check refuses unknown id, key mismatch, out-of-set result, rejection without evidence, and spent budget 4853ms
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3357ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2778ms

 Test Files  7 passed (7)
      Tests  286 passed (286)
   Start at  01:50:35
   Duration  118.90s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798385985964-98542-5b06d2da49fa-zGl6FQ/reports/vitest-91672.xml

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
> [bkit] TRUNCATED — kept 2332 of 9993 lines (181 KB of 702 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
