
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/summary.js docs/capabilities.md


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/summary.js docs/capabilities.md

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 186349ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1553ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3307ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1584ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3569ms
     ✓ continues only the explicitly recorded target through the public merge command 3231ms
     ✓ fetches the unseen feature head before classifying the base 2066ms
     ✓ fast forwards the feature before either base path is chosen 3596ms
     ✓ merges divergent feature tips without rebasing either side 2159ms
     ✓ continues the feature merge before starting a dev merge 3341ms
     ✓ publishes local code with a CI running head before bookkeeping 3780ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4954ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2960ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2006ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1472ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2460ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1427ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1610ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2541ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1630ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1547ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1089ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1200ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 611ms
     ✓ Path B once dev moved; --head checks a given commit 842ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 944ms
     ✓ --merge-docs merges dev when docs/ is behind 1107ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1023ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1406ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1522ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1589ms
     ✓ --merge-docs skips an empty bkit:generate script 1297ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1154ms
     ✓ --merge-docs never merges on dev itself 961ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1353ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1395ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1266ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1329ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 687ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1804ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1286ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1935ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1265ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1501ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1968ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1423ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1725ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1214ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 579ms
     ✓ exits 10 when the fetch fails 641ms
     ✓ refuses --merge-docs with --head, and an unknown --head 647ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1455ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1425ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1225ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1376ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1599ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1270ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 672ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 595ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3513ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1131ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1022ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1283ms
     ✓ a failed install stops ship (16) 1049ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1205ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1061ms
     ✓ exits 10 when the fetch fails 707ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 538ms
     ✓ preserves unlanded file type changes in the shared landed comparison 547ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1088ms
     ✓ names only the file whose branch version never reached dev 1221ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1506ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1480ms
     ✓ a path under a directory named : that dev never touched is not reported landed 755ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 389ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 607ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2523ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2617ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2756ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2530ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4821ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 5801ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 952ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1048ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1236ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2330ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2331ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1582ms
     ✓ uses tree entry equivalence for design and plan land cleanup 8185ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2552ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2282ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2157ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2057ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1269ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 3792ms
     ✓ land removes the worktree when only the copied .env is untracked 2960ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2275ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2532ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3844ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3149ms
     ✓ landPr refuses a main-based PR without retrying 756ms
     ✓ landPr refuses when the PR base is unknown 734ms
     ✓ PR not open (closed): stops (17) at once, no retry 993ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 211421ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 304ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1327ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 345ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 619ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 390ms
     ✓ writes no limits for a workflow with no ask point 359ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 422ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 337ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 558ms
       ✓ a new run in the same chat gets its own session row 335ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 505ms
       ✓ workflows start writes a session row with platform unknown when no host is found 517ms
       ✓ a run resumed in another host gets a second session row naming that host 752ms
     ✓ opens the next run after a finished one, and after another workflow's run 341ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 379ms
     ✓ design / plan / build / debug book in the current worktree 360ms
     ✓ --lock-held checks the lock is ours 351ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 336ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 536ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 367ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 360ms
     ✓ an OPEN decision of an earlier run never resurfaces 563ms
     ✓ an OPEN decision mid-build prints its header fields 345ms
     ✓ openDecision carries the Gate header 380ms
     ✓ openDecision carries the Source changed header 337ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 371ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 782ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 339ms
     ✓ openDecision gate is null without the header 411ms
     ✓ openDecision gate ignores a Gate line below the header 378ms
     ✓ reads Test attempt from a tests pause 313ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 836ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 771ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 824ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 808ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 548ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 328ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1935ms
     ✓ --flush with nothing to record commits and pushes nothing 1057ms
     ✓ --flush carries the named worktree's logs into the dev commit 1779ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2216ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2566ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2395ms
     ✓ closePr titles the PR by the record it carries 2199ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14455ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3335ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3804ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2358ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2091ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2415ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2715ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2661ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3629ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13899ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2550ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2578ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3658ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2796ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2334ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2725ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2765ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2837ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2121ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2361ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2735ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3761ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3720ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3977ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2478ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2252ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3577ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2267ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2321ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 674ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 513ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 731ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 672ms
       ✓ --ref, no push → route stop, no message 394ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 533ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1935ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2150ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1818ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2494ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2021ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1791ms
     ✓ --push on dev never carries a row whose references name another feature 2027ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1765ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3202ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1935ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1167ms
     ✓ rejects --push with --flush, and --flush outside ship 338ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5217ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 662ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 306ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1074ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 355ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1053ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 485ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 379ms
     ✓ a second run's record does not let this FID's close commit 509ms
     ✓ record is present after workflows close and before the push 1028ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2190ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2556ms
       ✓ a run closed by workflow-failed keeps no parked copy 2142ms
       ✓ a run closed by workflow-done keeps no parked copy 2095ms
       ✓ a FAILED run gets no row 2153ms
       ✓ a DONE run gets no row 2144ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2152ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 362ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 504ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 489ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 320ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 942ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 723ms
     ✓ puts each --line after the summary, in flag order 733ms
     ✓ --summary prints the file and keeps a copy in --outbox 754ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 799ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 422ms
     ✓ a resumed start with another session keeps the run's first link 549ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 366ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1526ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 570ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1128ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 465ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1345ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 409ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 530ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 440ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 476ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 567ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 248921ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2319ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 17465ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1206ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1028ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 847ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1299ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1296ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2176ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1036ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 801ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 560ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 850ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 714ms
     ✓ design installs dependencies like build and debug 746ms
     ✓ plan installs dependencies like build and debug 779ms
     ✓ design stops on a failed install (5) 708ms
     ✓ plan stops on a failed install (5) 692ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 680ms
     ✓ tracks origin/feat/{fid} when only the remote has it 992ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 691ms
     ✓ reports a package manager that could not run (127) apart from a failed install 758ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1752ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3212ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3371ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2381ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2412ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2564ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3187ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2335ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1821ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2551ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1886ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1891ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2703ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2854ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2454ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2481ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2423ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2288ms
     ✓ build: a leftover in a path with a space is set aside 2571ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2414ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2197ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2786ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2917ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2463ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2598ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2612ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1988ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2128ms
     ✓ build: restoring a file over a fully saved directory succeeds 1774ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1591ms
     ✓ build: saves an ignored submodule commit alone 3408ms
     ✓ build: saves an ignored submodule commit beside a source edit 3265ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 3708ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3033ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2849ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1497ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1520ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2056ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1621ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2205ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2039ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2015ms
     ✓ build: honors a stable excludes file with different case in the config 2012ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1528ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2120ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2292ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2577ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2013ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1823ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 3192ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1843ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2154ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2168ms
     ✓ build: a submodule with a changed commit survives resume 3801ms
     ✓ build: a submodule with an inner edit survives resume 3182ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2298ms
     ✓ build: a staged edit outside the record never rides into the carry commit 2507ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2342ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 2549ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3122ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 584ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2214ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2194ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2172ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2916ms
     ✓ commits leftovers when a copy entry points outside the checkout 2172ms
     ✓ never commits the entries setup copies in from the main checkout 2096ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2273ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1466ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1530ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1415ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1407ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1295ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1234ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1478ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1731ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2170ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 703ms
     ✓ leaves a clean worktree's history alone 1847ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2666ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 3552ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3177ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3384ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3880ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 3760ms
     ✓ does not mark a resumed worktree it did not create 1554ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1416ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 1538ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 772ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 620ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 541ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 834ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1380ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 2170ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1191ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 314460ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 933ms
     ✓ install --claude does not write Serena or graphify examples 1452ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 989ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 1084ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 872ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 859ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2947ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 4772ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 3215ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 5060ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4919ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 5032ms
     ✓ malformed .mcp.json fails install instead of being overwritten 933ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4186ms
     ✓ an adopted copy of every template survives upgrade and check 4360ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4372ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4569ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1670ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6401ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 4360ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2971ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3916ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5662ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3544ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3614ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6427ms
     ✓ branded script migration is idempotent and dry-run writes nothing 6529ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 4248ms
     ✓ a dry-run hook and CI token migration writes nothing 2219ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 5371ms
     ✓ a second check-name migration writes nothing 4772ms
     ✓ a dry-run check-name migration writes and moves nothing 2380ms
     ✓ a second Vale migration and a dry run write nothing 5232ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 3862ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3355ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 3909ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2930ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 2478ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2517ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2530ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2508ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2460ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2923ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3445ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 3768ms
> [bkit] TRUNCATED HERE — 65 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 503ms
     ✓ refuses a code conflict and aborts the rebase on the spot 537ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 527ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 486ms
     ✓ produces byte-identical output to merge=union 1384ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 685ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 697ms
     ✓ refuses a lockfile whose regenerate command fails 624ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 992ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 969ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 684ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 740ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 806ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1026ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 630ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 519ms
       ✓ runs (0) with the landed path count once dev moved 1050ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 573ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 798ms
         ✓ compares with origin/dev when local dev is behind it 1102ms
         ✓ names the ref it skipped on when local dev and origin/dev match 632ms
         ✓ errors (2) when --against is given as well 613ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1210ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1734ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2199ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 611ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 574ms
     ✓ --mode=abort pushes when the branch has no open PR 802ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 617ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 618ms
     ✓ --open-pr carries the MCP answer and skips gh 718ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1259ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1521ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2721ms
     ✓ skip-ci HEAD on the replay is refused 1052ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2426ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 818ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1333ms
     ✓ a fetch that fails exits 10 604ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 761ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 740ms
     ✓ scan-diff attributes deletion to its old test ins… 662ms
     ✓ scan-diff consumes each moved assertion once and … 705ms
     ✓ scan-diff does not match identical assertions fro… 680ms
     ✓ scan-diff does not match the same leaf test name … 745ms
     ✓ scan-diff does not match a same-named test with d… 715ms
     ✓ scan-diff does not match a same-named test with c… 771ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 834ms
     ✓ --paths with no match exits 1 637ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 530ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 861ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1039ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 661ms
     ✓ scan-diff ignores a removed comment in a test file 619ms
     ✓ scan-diff ignores an assertion moved within the file 644ms
     ✓ scan-diff still reports a removed assertion 674ms
     ✓ scan-diff reports an assertion re-added only outside the test file 625ms
     ✓ scan-diff finds an added pytest mark skip 680ms
     ✓ scan-diff finds an added unittest skip 654ms
     ✓ scan-diff finds an added bare skip call 661ms
     ✓ scan-diff ignores a quoted skip in a documentation file 686ms
     ✓ scan-diff ignores a marker literal in a non-test source file 642ms
     ✓ scan-diff ignores an assertion whose expectation changed 663ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 670ms
     ✓ scan-diff reports a deleted test file 731ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 510ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 634ms
     ✓ reports undeclared and runs nothing with an empty script 643ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 810ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 926ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 617ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 539ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 130937ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2650ms
     ✓ merged ship failure preserves label order while replacing stale next labels 315ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 804ms
     ✓ writes no row when status.jsonl does not exist 506ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 462ms
     ✓ aborts a rebase only when one is in progress 969ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 859ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 834ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 865ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1040ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 703ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1028ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 624ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1663ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 569ms
     ✓ --max-exceeded says a handover is due without any sentinel 413ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 404ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 420ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 450ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 369ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 331ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 352ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 385ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 353ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 466ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 424ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1942ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1935ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 914ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 899ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 851ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 954ms
     ✓ skips an error file in the log folder that is a directory 879ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 935ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 936ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 914ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 328ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 341ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 335ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 346ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 322ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 392ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 770ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 337ms
     ✓ a debug run in SOAK mode always needs a handover 602ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1101ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1221ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6454ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 802ms
       ✓ counts subagents of an earlier chat the run's session rows name 791ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1699ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 771ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1706ms
       ✓ records no context block, and still closes, outside a Claude Code session 674ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 629ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1002ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 681ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 699ms
     ✓ records ending held and publish false on the workflow-done row 628ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 564ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 633ms
     ✓ an unwritable stats path is logged and never fails the close 603ms
     ✓ appends the completeness row before the workflow-done row 720ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 676ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 692ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 987ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 679ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 653ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1411ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 587ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 631ms
     ✓ --number without --outbox is a usage error 639ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2611ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3939ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1996ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1616ms
     ✓ a close that landed releases the lock 2203ms
     ✓ removes the worktree before it releases the lock 2335ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 452ms
     ✓ finishes validated CI evidence rounds without local clamp records 521ms
     ✓ finishes a CI round only with its own failed job count 783ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 316ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --attempt=next advances with each row, so the next parentSha differs 532ms
     ✓ carries extra fields, parsed as JSON when they are JSON 343ms
     ✓ reports a failed commit with exit 8 without writing the row 634ms
     ✓ a failed commit leaves no row staged in the index 403ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 644ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 572ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 761ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 331ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 722ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 444ms
     ✓ --ref reads the status file as committed on that ref, not from disk 442ms
     ✓ --ref exits 3 when the ref does not carry the status file 505ms
     ✓ fails on a placeholder left in the artifact 428ms
     ✓ fails when the row's verdict differs from the artifact's 412ms
     ✓ fails when the row does not list the artifact, or carries another attempt 400ms
     ✓ fails on a missing artifact 360ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 318ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 490ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 716ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 309ms
     ✓ a true | false header field is true when any agent sets it true 406ms
     ✓ finishes debug-failure-remediate without a Strategy header 306ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 418ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 479ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 749ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1376ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 720ms
     ✓ --post needs --number; without --post there is no tracker key 489ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 319ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 592ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 420ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 997ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 3013ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2168ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5794ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 431ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 930ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ counts plus items under ## CRITICAL 309ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 781ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1556ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 6134ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 6977ms
     ✓ steps finish bounds generation and records timeout without committing 1245ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1107ms
     ✓ the gaps-remediate and holistic steps build the output too 1699ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 490ms
     ✓ a step that is not a code step never runs bkit:generate 552ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1728ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1516ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1541ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 741ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1166ms
     ✓ --commit=none does not run bkit:generate 302ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 836ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 620ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 832ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 707ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 721ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 865ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 795ms
     ✓ refuses steps done for build-plan-tests in the build workflow 322ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 845ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 387ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 541ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 551ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1285ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1598ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 913ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 564ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 880ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 654ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ allows build-test-proof steps finish when evidence packet holds untrusted PENDING or exhausted retry left verdict PENDING 363ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 51458ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 996ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 3096ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 3121ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 735ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1602ms
     ✓ a third run moves run 2's files into build-run-2 872ms
     ✓ a name clash in build-run-n fails the start and moves nothing 751ms
     ✓ context brief --next returns group 1 after the move 1387ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 3160ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2914ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3663ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5975ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 3012ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1330ms
     ✓ uses tested on a local formal row with no source discriminator 3275ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4519ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 6611ms
     ✓ diagnostic comparison runs each unchanged failed file once 2008ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1657ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 803ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1300ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1528ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2746ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1484ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 6096ms
     ✓ does not attribute a later report generation to the original suite 2496ms
     ✓ compares distinct classes in one file with one runner invocation 3265ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5806ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1715ms
     ✓ keeps gate generations separate across resume and reused log retries 3935ms
     ✓ recognizes passing reports and custom logs by captured provenance 2259ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1127ms
     ✓ a failing file absent at the base commit is the branch's 582ms
     ✓ an undeclared bkit:test:file reads unknown 568ms
     ✓ a failed base install reads unknown and removes the worktree 657ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 945ms
     ✓ copies the worktreeCopy entries into the base checkout 935ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 4953ms
     ✓ a pull_request-event CI run at the base sha does not settle none 946ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 915ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 968ms
     ✓ the base test run does not inherit the hooks-off git config 946ms
> [bkit] TRUNCATED HERE — 118 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 339ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 763ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 518ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 400ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 323ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1184ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 535ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 499ms
     ✓ explicit `bkit help` prints the same usage and exits 0 584ms
     ✓ `bkit check --claude` (stray module flag) errors 700ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 716ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1793ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1343ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 674ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3446ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1350ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 408ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1350ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 321ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 322ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 367ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 422ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 467ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 472ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 318ms
   ✓ bkit tests run --artifact (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 344ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1069ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 424ms
     ✓ numbers runs within the workflow's active run and per step 1121ms
     ✓ tests run --file records the tested snapshot on its test-run row 548ms
     ✓ a FAIL test-run row records each failing case as file and name 630ms
     ✓ a PASS test-run row records no failed tests 1256ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 508ms
     ✓ without --file no row is written and the output carries row null 332ms
     ✓ preserves the formal result when local evidence capture is unavailable 1417ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 869ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 748ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1108ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 727ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 475ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 463ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 511ms
     ✓ a deleted file that no file mentions passes and the log says so 382ms
     ✓ a failed importer search runs the whole check 468ms
     ✓ --changed-since=feature-base starts at the feature's start commit 546ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 394ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 315ms
     ✓ a failing required push gate leaves the failed marker 343ms
     ✓ uncommitted code blocks the receipt until it is committed 565ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 345ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 350ms
     ✓ a file that fails to load is a red of kind red-not-loaded 352ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 354ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 468ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 785ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 895ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 358ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 375ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 467ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 542ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 546ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 657ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 460ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 647ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 432ms
     ✓ green: lists each gap kind, with the runner output 387ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 707ms
       ✓ green keeps an excepted existing test that fails as not-green 308ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 317ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 466ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 445ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 316ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1128ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 362ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 392ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 332ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 318ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 421ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 89609ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 569ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 320ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 349ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2292ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 459ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 340ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 579ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 874ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1149ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 439ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1910ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 518ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 4090ms
     ✓ vitest — with no report path the test file is left as it was 2849ms
     ✓ a run naming files of two kinds is refused as a usage error 1147ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1235ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1480ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 820ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 811ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30950ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 56094ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1201ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1200ms
     ✓ a CI selection keeps the failed job names, capstone left out 617ms
     ✓ counts the capstone job when it is the only failed job 351ms
     ✓ filters branch and PR discovery by configured workflow and exact head 617ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1525ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1469ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1316ms
     ✓ checks the named repository base and fails closed on missing evidence 509ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 434ms
     ✓ rejects MCP green runs from another workflow at the same head 396ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 334ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 567ms
     ✓ a failed re-trigger push names the cause in the log 399ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 756ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1207ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 544ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 386ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 510ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 492ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 588ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 649ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 716ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 688ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 429ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 386ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1090ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 311ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 394ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 329ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 317ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 445ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 422ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 406ms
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
> [bkit] TRUNCATED HERE — 240 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 40178ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 530ms
     ✓ names each net-new and worsened finding in the log and the JSON 353ms
     ✓ fails on a net score rise with no net count change 373ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 354ms
     ✓ treats a net score at or below 0.001 as float noise 329ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 358ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 354ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 348ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 347ms
     ✓ exits 4 on a dropped net field instead of silently passing 349ms
     ✓ exits 4 on no summary instead of silently passing 326ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4333ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 862ms
     ✓ a genuinely new finding fails the gate 628ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 655ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 740ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 410ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 419ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 381ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 561ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 1797ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 343ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 438ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 1854ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 344ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 393ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 1652ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 336ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1075ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1242ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1014ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1149ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1000ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 496ms
     ✓ runs the full gate for replayed debug code 641ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1011ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 755ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 811ms
     ✓ a push that fails without a server answer is returned once, never retried 697ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1154ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 744ms
     ✓ lands from a clone whose fetch refspec omits dev 842ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 909ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 26091ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 332ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 394ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 345ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 1583ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 481ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 752ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 1784ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1378ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1410ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 4536ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 3680ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 995ms
   ✓ post-fix progress includes intermediate commits since the preceding step 3173ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 1899ms
   ✓ only tests pause early on stuck or worse progress 1609ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 560ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 26909ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 1603ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1625ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1608ms
     ✓ does not fall back through a malformed later success receipt 884ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 567ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 610ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 699ms
     ✓ a gate that has not finished leaves no failed receipt 496ms
     ✓ the restore step leaves another worktree's .failed file alone 437ms
     ✓ a pending attempt whose process is gone is not treated as running 1573ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1463ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 388ms
     ✓ does not record a committed tree 384ms
     ✓ records no proof for a failed gate or lighter gate 634ms
     ✓ requires integration proof when integration is declared 684ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1210ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 561ms
     ✓ counts files committed since --base 403ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 504ms
     ✓ runs nothing and exits 0 when no file changed 316ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 318ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 2608ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 1928ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 813ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 951ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 690ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 1865ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 753ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 766ms
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/roadmap.test.ts (45 tests) 7642ms
   ✓ bkit roadmap mirror (8)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 342ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1024ms
     ✓ a refused dev push is logged, never fails the close 1123ms
     ✓ an unreachable remote is logged, never fails the close 374ms
 ✓ .bkit/core/engine/commands/workflow/fids.test.ts (214 tests) 12563ms
   ✓ bkit fids parse --prompt-file (68)
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 422ms
     ✓ writes zero files (purely read-only — write-set assertion) 402ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 407ms
     ✓ reports opencode as absent when .opencode/ does not exist 473ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 461ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1143ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 441ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 10203ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 3078ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 3218ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 469ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 304ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1329ms
     ✓ runGit names ENOBUFS when output passes the limit 609ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 620ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 594ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 2832ms
 ✓ .bkit/core/engine/commands/workflow/locks.test.ts (28 tests) 3265ms
> [bkit] TRUNCATED HERE — 150 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 739ms
     ✓ finishes a CI round only with its own failed job count 368ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 393ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 370ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 438ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 436ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 409ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 538ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1607ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1426ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 4033ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 463ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 424ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 408ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 653ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1090ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 4087ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 5371ms
     ✓ steps finish bounds generation and records timeout without committing 1196ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1021ms
     ✓ the gaps-remediate and holistic steps build the output too 1344ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 340ms
     ✓ a step that is not a code step never runs bkit:generate 459ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1116ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1031ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1089ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 426ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 559ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 971ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 636ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 654ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 542ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 836ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 612ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 647ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 612ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 623ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 550ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1075ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 388ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 422ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 445ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 731ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 980ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 720ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 481ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 694ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 429ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 344ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 329ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 341ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 383ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 327ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 367ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 459ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 394ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 446ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 353ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 330ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 334ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 374ms
     ✓ .husky/pre-push: a gate fails → no disk prune 378ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 375ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 355ms
     ✓ a stale register stops the push before any gate runs 324ms
     ✓ bkit check fails → the push stops before any gate runs 313ms
     ✓ the dependency audit runs before any gate, when its script is present 380ms
     ✓ no dependency-audit script → skipped, the gates still run 312ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 413ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 382ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 423ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 374ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 469ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 437ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 472ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 437ms
   ✓ graphify register pre-push gate (18)
     ✓ branch with no open PR → no check, push goes on 408ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 452ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 482ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 512ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 768ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 303ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 306ms
     ✓ untrusted .envrc still prints the direnv allow line 327ms
     ✓ no .envrc → no direnv call 513ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1261ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1167ms
     ✓ base fetch fails → warns, gates run 1534ms
     ✓ dev push → no PR lookup 1163ms
     ✓ min push of a conflicting PR → blocked 1639ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 561ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 419ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1306ms
     ✓ --flush with nothing to record commits and pushes nothing 638ms
     ✓ --flush carries the named worktree's logs into the dev commit 1202ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1664ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2053ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1771ms
     ✓ closePr titles the PR by the record it carries 1672ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13528ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2728ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2766ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1551ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1486ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1460ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1524ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1675ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2518ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12401ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1843ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1486ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1251ms
     ✓ --push commits in the named worktree, not the checkout it runs from 606ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3277ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 526ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 811ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 780ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1385ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1450ms
       ✓ a run closed by workflow-failed keeps no parked copy 1439ms
       ✓ a run closed by workflow-done keeps no parked copy 1408ms
       ✓ a FAILED run gets no row 1415ms
       ✓ a DONE run gets no row 1406ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1298ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 336ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 959ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 382ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 824ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 332ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1007ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 328ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 353ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 300ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 337ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 406ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 3479ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 3704ms
     ✓ malformed .mcp.json fails install instead of being overwritten 595ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 3331ms
> [bkit] TRUNCATED HERE — 105 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 329ms
     ✓ refuses a code conflict and aborts the rebase on the spot 355ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 577ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 387ms
     ✓ produces byte-identical output to merge=union 938ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 526ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 708ms
     ✓ refuses a lockfile whose regenerate command fails 380ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 622ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 605ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 420ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 429ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 479ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 629ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 358ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 306ms
       ✓ runs (0) with the landed path count once dev moved 600ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 315ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 379ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 992ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1453ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 394ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 595ms
     ✓ --mode=abort pushes when the branch has no open PR 490ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 399ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 339ms
     ✓ --open-pr carries the MCP answer and skips gh 459ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 744ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 825ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1953ms
     ✓ skip-ci HEAD on the replay is refused 550ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1367ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 538ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 920ms
     ✓ a fetch that fails exits 10 381ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 491ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 495ms
     ✓ scan-diff attributes deletion to its old test ins… 806ms
     ✓ scan-diff consumes each moved assertion once and … 751ms
     ✓ scan-diff does not match identical assertions fro… 814ms
     ✓ scan-diff does not match the same leaf test name … 726ms
     ✓ scan-diff does not match a same-named test with d… 870ms
     ✓ scan-diff does not match a same-named test with c… 697ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 727ms
     ✓ --paths with no match exits 1 659ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 533ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 942ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 993ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 608ms
     ✓ scan-diff ignores a removed comment in a test file 543ms
     ✓ scan-diff ignores an assertion moved within the file 604ms
     ✓ scan-diff still reports a removed assertion 580ms
     ✓ scan-diff reports an assertion re-added only outside the test file 540ms
     ✓ scan-diff finds an added pytest mark skip 506ms
     ✓ scan-diff finds an added unittest skip 469ms
     ✓ scan-diff finds an added bare skip call 436ms
     ✓ scan-diff ignores a quoted skip in a documentation file 485ms
     ✓ scan-diff ignores a marker literal in a non-test source file 468ms
     ✓ scan-diff ignores an assertion whose expectation changed 464ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 419ms
     ✓ scan-diff reports a deleted test file 467ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 363ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 440ms
     ✓ reports undeclared and runs nothing with an empty script 390ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 519ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 644ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 436ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 533ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2445ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 911ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 752ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 330ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 307ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 302ms
     ✓ a log under the outbox is named main-checkout relative in the record 303ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 698ms
     ✓ numbers runs within the workflow's active run and per step 709ms
     ✓ a FAIL test-run row records each failing case as file and name 312ms
     ✓ a PASS test-run row records no failed tests 748ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 302ms
     ✓ preserves the formal result when local evidence capture is unavailable 921ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 760ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 648ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1413ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1139ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 741ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 807ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 717ms
     ✓ a deleted file that no file mentions passes and the log says so 551ms
     ✓ a failed importer search runs the whole check 755ms
     ✓ --changed-since=feature-base starts at the feature's start commit 857ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 654ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 516ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 496ms
     ✓ a failing required push gate leaves the failed marker 413ms
     ✓ uncommitted code blocks the receipt until it is committed 816ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 521ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 353ms
     ✓ a file that fails to load is a red of kind red-not-loaded 353ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 322ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 460ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 689ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 699ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 367ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 351ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 473ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 520ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 522ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 758ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 348ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 576ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 369ms
     ✓ green: lists each gap kind, with the runner output 395ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 744ms
       ✓ green keeps an excepted existing test that fails as not-green 307ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 335ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 335ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 322ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 97384ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1450ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 358ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 459ms
     ✓ aborts a rebase only when one is in progress 550ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 496ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 420ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 494ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 584ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 387ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 510ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 350ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 934ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 314ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1045ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 979ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 510ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 466ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 473ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 481ms
     ✓ skips an error file in the log folder that is a directory 446ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 462ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 457ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 476ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 421ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 580ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 685ms
     ✓ workflows fail derives every closed-list cause and validates --cause 4001ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 470ms
       ✓ counts subagents of an earlier chat the run's session rows name 469ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 945ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 492ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1145ms
       ✓ records no context block, and still closes, outside a Claude Code session 488ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 465ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 743ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 519ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 512ms
     ✓ records ending held and publish false on the workflow-done row 452ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 663ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 838ms
     ✓ an unwritable stats path is logged and never fails the close 719ms
     ✓ appends the completeness row before the workflow-done row 839ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 765ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 895ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1354ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 769ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 565ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1260ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 405ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 451ms
     ✓ --number without --outbox is a usage error 406ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1727ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3731ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1820ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1329ms
     ✓ a close that landed releases the lock 1473ms
     ✓ removes the worktree before it releases the lock 1676ms
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 3018ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3550ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1633ms
     ✓ a failed deferral keeps every item listed for the retry 3157ms
     ✓ the local landing deferral command runs as documented 2877ms
     ✓ CLI decision provenance survives persistence and resume 3424ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (52 tests) 32006ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 325ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8242ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 317ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8225ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 312ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 373ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 729ms
     ✓ counts files committed since --base 439ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 515ms
     ✓ runs nothing and exits 0 when no file changed 319ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 344ms
> [bkit] TRUNCATED HERE — 831 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1388ms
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

 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (94 tests) 3887ms
   ✓ pause settlement and live source change (9)
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 386ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 321ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 778ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 541ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 829ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1234ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (71 tests) 1060ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 327ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1128ms
(node:58204) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 432ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 37454ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 652ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 306ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 301ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 303ms
     ✓ exits 4 on no summary instead of silently passing 309ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 526ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 4567ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3658ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1013ms
     ✓ a genuinely new finding fails the gate 783ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 715ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 681ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 679ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1277ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 452ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 437ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 433ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 435ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 322ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 339ms
     ✓ --target=main refuses a change to an audit template's project section only 414ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 427ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 342ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 390ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 374ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 306ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 320ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 365ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 324ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 414ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 309ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 566ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 604ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 407ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (151 tests) 663ms
   ✓ buildSummary (46)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 373ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1410ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1224ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 324ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 186ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 172ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (33 tests) 222ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 491ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 409ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 125ms
(node:65220) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65220) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 105ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 26ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 20ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 17148ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 616ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 607ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 364ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 319ms
     ✓ completes missing subagent attribution before a real append 340ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 385ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2308ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 387ms
     ✓ resolves a pending ledger intent after its invocation is stale 384ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6501ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1014ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1047ms
   ✓ bounded correction on real ledgers (2)
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 663ms

 Test Files  35 passed (35)
      Tests  4188 passed (4188)
   Start at  20:34:45
   Duration  285.86s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798453363328-10245-f676387e322e-QOpNZY/reports/vitest-93764.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798453363328-10245-f676387e322e-QOpNZY/reports/node-13860.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (99.551208ms)
✔ changed gate executes selected checks and propagates failures (1434.628375ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (361.341958ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (98.038583ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (66.252667ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (224.813666ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (125.748167ms)
✔ format skips a changed symlink instead of failing on it (795.517208ms)
✔ format still fails a changed regular file prettier would rewrite (906.674708ms)
✔ passes the limit args to the node --test stage (1347.356917ms)
✔ a changed workflow or prompt file runs the text ceiling test (92461.012042ms)
✔ a changed or deleted rules master runs the text ceiling test (91.330667ms)
✔ a deleted tracked prompt file runs the text ceiling test (67.630959ms)
✔ a missing ceiling test file fails the named stage when a text path changed (57.363875ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (68.42175ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (68.639292ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (34.230959ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1257.896625ms)
✔ prose stage passes on a clean changed covered .md file (943.6085ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (701.452708ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (829.543458ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (3110.603208ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (1581.015416ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (1347.382ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (7.596584ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 108242.424541

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798453363328-10245-f676387e322e-QOpNZY/reports/bats-jEQA3Z tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 532 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 526 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 276 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 322 ms
ok 5 refresh drops a file deleted in the index from the build # in 224 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 294 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 172 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 336 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 145 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 119 ms
ok 11 an absent doc is built from the starter # in 88 ms
ok 12 a doc with one marker stops the run and is not written # in 90 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 89 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 88 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 90 ms

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/workflows/ask-point-authority.test.ts .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts DETAILS.md dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/summary.js docs/capabilities.md
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] prose: bkit ci prose --glob=DETAILS.md --glob=docs/capabilities.md
✔ 0 errors, 0 warnings and 0 suggestions in 2 files.
passed: true
skipped: null
files: 2

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> tsc -p tsconfig.test.json


[bkit:gate:changed] slop: pnpm bkit:slop:delta

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> bkit ci slop

[bkit-ci] base a566e153228e980cd3bb900d7fca39fb8d6dd9b1 (a566e153228e980cd3bb900d7fca39fb8d6dd9b1) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: a566e153228e980cd3bb900d7fca39fb8d6dd9b1
base: a566e153228e980cd3bb900d7fca39fb8d6dd9b1
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: none of the 578 scanned files differ from the last build.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10072 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 301 community nodes, 1630 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10072 nodes, 27577 edges, 301 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27578 links total)
Loading existing graph...
Graph: 10072 nodes, 27577 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 301 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 6b2afd6ad.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 3006 of 12862 lines (247 KB of 949 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
