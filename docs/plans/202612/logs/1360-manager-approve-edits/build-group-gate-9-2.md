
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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 146015ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1467ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2617ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1397ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3079ms
     ✓ continues only the explicitly recorded target through the public merge command 2869ms
     ✓ fetches the unseen feature head before classifying the base 1453ms
     ✓ fast forwards the feature before either base path is chosen 3126ms
     ✓ merges divergent feature tips without rebasing either side 1940ms
     ✓ continues the feature merge before starting a dev merge 2996ms
     ✓ publishes local code with a CI running head before bookkeeping 3233ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4214ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3091ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2186ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1531ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2787ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1479ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1938ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2734ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1575ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1301ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 814ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 867ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 452ms
     ✓ Path B once dev moved; --head checks a given commit 706ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 719ms
     ✓ --merge-docs merges dev when docs/ is behind 832ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 788ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1164ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1022ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 885ms
     ✓ --merge-docs skips an empty bkit:generate script 973ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 889ms
     ✓ --merge-docs never merges on dev itself 834ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1153ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 969ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 892ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 900ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 525ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1162ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1192ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1300ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 870ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1148ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1351ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1018ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1379ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 886ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 477ms
     ✓ exits 10 when the fetch fails 446ms
     ✓ refuses --merge-docs with --head, and an unknown --head 443ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1124ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1105ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1014ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 981ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1153ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1068ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 525ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 473ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 3033ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 932ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 856ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1035ms
     ✓ a failed install stops ship (16) 913ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1029ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 927ms
     ✓ exits 10 when the fetch fails 687ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 503ms
     ✓ preserves unlanded file type changes in the shared landed comparison 496ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1142ms
     ✓ names only the file whose branch version never reached dev 1075ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 866ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1074ms
     ✓ a path under a directory named : that dev never touched is not reported landed 433ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 431ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1906ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1803ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1836ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1759ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3584ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4193ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 706ms
     ✓ local: names unpushed dev as the cause when the branch carries it 745ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 854ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1531ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1645ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1233ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5162ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1602ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 2166ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1594ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1345ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 887ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2638ms
     ✓ land removes the worktree when only the copied .env is untracked 1925ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1607ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1710ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2671ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1872ms
     ✓ landPr refuses a main-based PR without retrying 540ms
     ✓ landPr refuses when the PR base is unknown 534ms
     ✓ PR not open (closed): stops (17) at once, no retry 729ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 163912ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 344ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1187ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 509ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 601ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 503ms
       ✓ workflows start writes a session row with platform unknown when no host is found 487ms
       ✓ a run resumed in another host gets a second session row naming that host 723ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 301ms
     ✓ --lock-held checks the lock is ours 318ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 520ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 327ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 308ms
     ✓ an OPEN decision of an earlier run never resurfaces 399ms
     ✓ an OPEN decision mid-build prints its header fields 347ms
     ✓ openDecision carries the Source changed header 365ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 369ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 588ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 660ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 678ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 684ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 679ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 530ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1709ms
     ✓ --flush with nothing to record commits and pushes nothing 856ms
     ✓ --flush carries the named worktree's logs into the dev commit 1610ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1936ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2341ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1966ms
     ✓ closePr titles the PR by the record it carries 2207ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14702ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3070ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2963ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1833ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1684ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1718ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1955ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2295ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2683ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12828ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1981ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1990ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2851ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1997ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2188ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2294ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2348ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2321ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1881ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1884ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1721ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2676ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2758ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2690ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1772ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1656ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2487ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1748ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1643ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 498ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 355ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 516ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 475ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 400ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1249ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1479ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1069ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1296ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1143ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1273ms
     ✓ --push on dev never carries a row whose references name another feature 1649ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1473ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2532ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1374ms
     ✓ --push commits in the named worktree, not the checkout it runs from 658ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3282ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 460ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 771ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 701ms
     ✓ a second run's record does not let this FID's close commit 326ms
     ✓ record is present after workflows close and before the push 755ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1467ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1369ms
       ✓ a run closed by workflow-failed keeps no parked copy 1316ms
       ✓ a run closed by workflow-done keeps no parked copy 1354ms
       ✓ a FAILED run gets no row 1398ms
       ✓ a DONE run gets no row 1363ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1286ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 340ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 316ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 642ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 476ms
     ✓ puts each --line after the summary, in flag order 464ms
     ✓ --summary prints the file and keeps a copy in --outbox 473ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 476ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 340ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 856ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 378ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 745ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 330ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1108ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 372ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 390ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 388ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 511ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 186070ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1984ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 14887ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1109ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 812ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 866ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1146ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1128ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2016ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 890ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 690ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 416ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 653ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 666ms
     ✓ design installs dependencies like build and debug 751ms
     ✓ plan installs dependencies like build and debug 747ms
     ✓ design stops on a failed install (5) 795ms
     ✓ plan stops on a failed install (5) 782ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 722ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1033ms
     ✓ fails without minting when origin cannot be reached 311ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 706ms
     ✓ reports a package manager that could not run (127) apart from a failed install 786ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2000ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3561ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3850ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2326ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 1978ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 1966ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 2551ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 1767ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1306ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1727ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1673ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1367ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 1975ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 1941ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 1642ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 1830ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 1765ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 1858ms
     ✓ build: a leftover in a path with a space is set aside 2121ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 1737ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1740ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2235ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2135ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1986ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2303ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2196ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1751ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1804ms
     ✓ build: restoring a file over a fully saved directory succeeds 1794ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1521ms
     ✓ build: saves an ignored submodule commit alone 2301ms
     ✓ build: saves an ignored submodule commit beside a source edit 2345ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2762ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1954ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 2002ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1153ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1177ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1355ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1259ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1781ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1506ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1510ms
     ✓ build: honors a stable excludes file with different case in the config 1438ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1101ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1561ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1447ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1363ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1250ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1356ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2700ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1479ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1603ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1451ms
     ✓ build: a submodule with a changed commit survives resume 2531ms
     ✓ build: a submodule with an inner edit survives resume 2159ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1850ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1803ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1744ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1820ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1867ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 351ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1496ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1461ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1420ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1751ms
     ✓ commits leftovers when a copy entry points outside the checkout 1511ms
     ✓ never commits the entries setup copies in from the main checkout 1461ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1549ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 857ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 807ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 864ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 889ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1047ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1020ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1204ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1482ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1775ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 563ms
     ✓ leaves a clean worktree's history alone 1334ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1544ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1922ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1816ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1834ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2069ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1773ms
     ✓ does not mark a resumed worktree it did not create 810ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 784ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 700ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 303ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 438ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 712ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1094ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 636ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 218188ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 979ms
     ✓ install --claude does not write Serena or graphify examples 1157ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 806ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 776ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 842ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 764ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2526ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 3298ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2601ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4532ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4273ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4330ms
     ✓ malformed .mcp.json fails install instead of being overwritten 826ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4366ms
     ✓ an adopted copy of every template survives upgrade and check 4827ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4781ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4415ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1267ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 4840ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 2736ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2216ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3251ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 4136ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 2528ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 2575ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 4879ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5128ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3440ms
     ✓ a dry-run hook and CI token migration writes nothing 1996ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 4606ms
     ✓ a second check-name migration writes nothing 4261ms
     ✓ a dry-run check-name migration writes and moves nothing 1573ms
     ✓ a second Vale migration and a dry run write nothing 3726ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2651ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2348ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2709ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 1971ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1796ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 1773ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 1787ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 1749ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1760ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1773ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2005ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2128ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2649ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1925ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 381ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 403ms
     ✓ passes -w when the consumer is a pnpm workspace root 439ms
     ✓ starts the package runner for the install and the re-exec 647ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 386ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 3028ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 3099ms
     ✓ migrates legacy ownership without changing project text or core ownership 3761ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2806ms
     ✓ previews project document migration without mutating the checkout 1545ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2563ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 1882ms
     ✓ upgrade names the missing root lint-staged config with the copy command 1870ms
     ✓ install names the missing root lint-staged config under its own log prefix 1717ms
     ✓ check names the missing root lint-staged config under its own log prefix 1701ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1469ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 1907ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 1856ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2049ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2096ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 3927ms
     ✓ upgrade names each retired entry it removed 1764ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1673ms
> [bkit] TRUNCATED HERE — 102 lines omitted. Dropped content was NOT read.
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 748ms
     ✓ finishes a CI round only with its own failed job count 370ms
   ✓ bkit steps done (24)
     ✓ reports a failed commit with exit 8 without writing the row 385ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 431ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 524ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 375ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 398ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 695ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 405ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 601ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 1765ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1155ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 3431ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 584ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 490ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 526ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 746ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1198ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 4752ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 6193ms
     ✓ steps finish bounds generation and records timeout without committing 1199ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 939ms
     ✓ the gaps-remediate and holistic steps build the output too 1377ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 406ms
     ✓ a step that is not a code step never runs bkit:generate 398ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1212ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1208ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1202ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 446ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 584ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1046ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 587ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 582ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 483ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 669ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 551ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 579ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 549ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 525ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 498ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 982ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 377ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 384ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 370ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 675ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 864ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 604ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 443ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 619ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 463ms
   ✓ steps finish build-challenge shared findings (10)
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 371ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 306ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2394ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2073ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 2667ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4692ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2064ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1088ms
     ✓ uses tested on a local formal row with no source discriminator 2656ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4003ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5579ms
     ✓ diagnostic comparison runs each unchanged failed file once 1569ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1252ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 681ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1204ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1408ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2271ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1247ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 4344ms
     ✓ does not attribute a later report generation to the original suite 1977ms
     ✓ compares distinct classes in one file with one runner invocation 1961ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 4466ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1213ms
     ✓ keeps gate generations separate across resume and reused log retries 2579ms
     ✓ recognizes passing reports and custom logs by captured provenance 1537ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 600ms
     ✓ a failing file absent at the base commit is the branch's 322ms
     ✓ a failed base install reads unknown and removes the worktree 313ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 473ms
     ✓ copies the worktreeCopy entries into the base checkout 523ms
     ✓ a base file run that writes no report reads unknown 501ms
     ✓ a CI run that cannot settle the base falls back to the local run 2812ms
     ✓ a pull_request-event CI run at the base sha does not settle none 525ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 499ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 518ms
     ✓ the base test run does not inherit the hooks-off git config 525ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 326ms
     ✓ refuses a code conflict and aborts the rebase on the spot 352ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 552ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 329ms
     ✓ produces byte-identical output to merge=union 772ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 524ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 496ms
     ✓ refuses a lockfile whose regenerate command fails 408ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 646ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 628ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 389ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 415ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 474ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 621ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 349ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 916ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1304ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 370ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 584ms
     ✓ --mode=abort pushes when the branch has no open PR 456ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 355ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 313ms
     ✓ --open-pr carries the MCP answer and skips gh 414ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 635ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 708ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1565ms
     ✓ skip-ci HEAD on the replay is refused 474ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1240ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 493ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 816ms
     ✓ a fetch that fails exits 10 351ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 475ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 362ms
     ✓ scan-diff attributes deletion to its old test ins… 386ms
     ✓ scan-diff consumes each moved assertion once and … 375ms
     ✓ scan-diff does not match identical assertions fro… 374ms
     ✓ scan-diff does not match the same leaf test name … 376ms
     ✓ scan-diff does not match a same-named test with d… 389ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 544ms
     ✓ scan-diff ignores a removed comment in a test file 422ms
     ✓ scan-diff ignores an assertion moved within the file 393ms
     ✓ scan-diff still reports a removed assertion 429ms
     ✓ scan-diff reports an assertion re-added only outside the test file 430ms
     ✓ scan-diff finds an added pytest mark skip 550ms
     ✓ scan-diff finds an added unittest skip 444ms
     ✓ scan-diff finds an added bare skip call 466ms
     ✓ scan-diff ignores a quoted skip in a documentation file 464ms
     ✓ scan-diff ignores a marker literal in a non-test source file 412ms
     ✓ scan-diff ignores an assertion whose expectation changed 426ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 481ms
     ✓ scan-diff reports a deleted test file 519ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 342ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 304ms
     ✓ reports undeclared and runs nothing with an empty script 345ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 483ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 506ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 350ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 811ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 384ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 378ms
     ✓ explicit `bkit help` prints the same usage and exits 0 390ms
     ✓ `bkit check --claude` (stray module flag) errors 375ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 377ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 865ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 906ms
> [bkit] TRUNCATED HERE — 36 lines omitted. Dropped content was NOT read.
     ✓ built package reinstall preserves host tracker and guide choices 1196ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 85319ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1416ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 360ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 421ms
     ✓ aborts a rebase only when one is in progress 464ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 436ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 370ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 406ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 468ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 337ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 452ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 817ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 961ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 951ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 492ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 487ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 439ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 480ms
     ✓ skips an error file in the log folder that is a directory 501ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 475ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 481ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 494ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 450ms
     ✓ a debug run in SOAK mode always needs a handover 343ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 719ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 768ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3326ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 416ms
       ✓ counts subagents of an earlier chat the run's session rows name 409ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 799ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 408ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 941ms
       ✓ records no context block, and still closes, outside a Claude Code session 399ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 384ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 753ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 524ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 439ms
     ✓ records ending held and publish false on the workflow-done row 419ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 326ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 387ms
     ✓ an unwritable stats path is logged and never fails the close 392ms
     ✓ appends the completeness row before the workflow-done row 543ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 500ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 494ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 697ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 437ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 414ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 832ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 313ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 361ms
     ✓ --number without --outbox is a usage error 332ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1484ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 3069ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1923ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1252ms
     ✓ a close that landed releases the lock 1547ms
     ✓ removes the worktree before it releases the lock 1531ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 193 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2029ms
     ✓ vitest — with no report path the test file is left as it was 1536ms
     ✓ a run naming files of two kinds is refused as a usage error 643ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 870ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1154ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 724ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 800ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30876ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (132 tests) 75621ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 569ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 312ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 306ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 641ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 944ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 374ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1320ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 468ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 41029ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 502ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 304ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 305ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 on a dropped net field instead of silently passing 488ms
     ✓ exits 4 on no summary instead of silently passing 309ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4194ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 977ms
     ✓ a genuinely new finding fails the gate 793ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 773ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 789ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 520ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 457ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 325ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 485ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 784ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3026ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1091ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 931ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 402ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 351ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 341ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ a log small enough is copied whole: not clamped, raw null 301ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 824ms
     ✓ numbers runs within the workflow's active run and per step 796ms
     ✓ tests run --file records the tested snapshot on its test-run row 333ms
     ✓ a FAIL test-run row records each failing case as file and name 325ms
     ✓ a PASS test-run row records no failed tests 794ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 317ms
     ✓ preserves the formal result when local evidence capture is unavailable 940ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 825ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 692ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1044ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 725ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 491ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 486ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 482ms
     ✓ a deleted file that no file mentions passes and the log says so 352ms
     ✓ a failed importer search runs the whole check 496ms
     ✓ --changed-since=feature-base starts at the feature's start commit 529ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 431ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 447ms
     ✓ a file that fails to load is a red of kind red-not-loaded 421ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 396ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 566ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 833ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 937ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 445ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 447ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 555ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 572ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 607ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 661ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 390ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 703ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 454ms
     ✓ green: lists each gap kind, with the runner output 464ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 822ms
       ✓ green keeps an excepted existing test that fails as not-green 318ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 318ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 457ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 431ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 310ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1151ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 318ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 885ms
     ✓ a CI selection keeps the failed job names, capstone left out 454ms
     ✓ filters branch and PR discovery by configured workflow and exact head 511ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1189ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1076ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 973ms
     ✓ checks the named repository base and fails closed on missing evidence 444ms
     ✓ rejects MCP capstone jobs belonging to another run 395ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 410ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 365ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 503ms
     ✓ a failed re-trigger push names the cause in the log 328ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 699ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1244ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 545ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 368ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 465ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 465ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 583ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 609ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 838ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 766ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 425ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 305ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1511ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 311ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 436ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 349ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 549ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 344ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 363ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1797ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 427ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 321ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 342ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 420ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 464ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 400ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 419ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1223ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1370ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1132ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1041ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1182ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 629ms
     ✓ runs the full gate for replayed debug code 877ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1278ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 992ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1056ms
     ✓ a push that fails without a server answer is returned once, never retried 847ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1279ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 938ms
     ✓ lands from a clone whose fetch refspec omits dev 1045ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1141ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ keeps engine journaling enabled for normal bkit calls outside the landing gate 2588ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 39591ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1005ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 2946ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 2842ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 1019ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1563ms
     ✓ a third run moves run 2's files into build-run-2 803ms
     ✓ a name clash in build-run-n fails the start and moves nothing 748ms
     ✓ context brief --next returns group 1 after the move 1391ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 312ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 453ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 343ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 373ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 344ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ apply --by=manager refuses ladder:, goal:, and non-owner docs/decisions.jsonl keys as --evidence 422ms
     ✓ apply --by=manager attaches --words and --evidence only to sensitive-file Fix now items and refuses them on non-sensitive pauses 326ms
     ✓ apply --by=manager refuses Sensitive files-titled Fix code not gates, exception-refused, or Fixable: false items and CHALLENGE overflow architectural findings mentioning protected files 340ms
     ✓ apply and record --by=manager refuse colon-, equals-, comma-, brace-, and slash-delimited .env and secrets paths 1114ms
     ✓ apply and record --by=manager refuse unnormalized separators and compact colon, equals, or brace prefixes on CI workflow, env, and secrets paths 1650ms
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 33892ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 402ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 580ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 505ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2562ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 662ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1014ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2576ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1863ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1717ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5473ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4660ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1271ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4255ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2247ms
   ✓ only tests pause early on stuck or worse progress 1955ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 685ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 32200ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2127ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 1993ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 1939ms
     ✓ does not fall back through a malformed later success receipt 1092ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 664ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 781ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 797ms
     ✓ a gate that has not finished leaves no failed receipt 545ms
     ✓ the restore step leaves another worktree's .failed file alone 497ms
     ✓ a pending attempt whose process is gone is not treated as running 1886ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1751ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 457ms
     ✓ does not record a committed tree 425ms
     ✓ records no proof for a failed gate or lighter gate 756ms
     ✓ requires integration proof when integration is declared 935ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1547ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3676ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2598ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 952ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1212ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 759ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2256ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1147ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1445ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 796ms
     ✓ counts files committed since --base 488ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 652ms
     ✓ runs nothing and exits 0 when no file changed 376ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 377ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 16231ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 2114ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 380ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 604ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 437ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2276ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 435ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 301ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 479ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2102ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 435ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 406ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1405ms
     ✓ a refused dev push is logged, never fails the close 1548ms
     ✓ an unreachable remote is logged, never fails the close 526ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 12601ms
   ✓ bkit doctor — integration (8)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 507ms
     ✓ writes zero files (purely read-only — write-set assertion) 504ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 599ms
     ✓ reports opencode as absent when .opencode/ does not exist 528ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 1028ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 12497ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4111ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 3799ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 548ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 360ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1146ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 361ms
 ✓ .bkit/core/engine/commands/lib.test.ts (87 tests) 6643ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 300ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1335ms
     ✓ runGit names ENOBUFS when output passes the limit 772ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 761ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1086ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 6783ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 183 lines omitted. Dropped content was NOT read.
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
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1056ms
     ✓ finishes validated CI evidence rounds without local clamp records 360ms
     ✓ finishes a CI round only with its own failed job count 514ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 307ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 389ms
     ✓ reports a failed commit with exit 8 without writing the row 493ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 371ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 354ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 524ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 564ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 306ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 448ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ keeps derived paths out of authored readers while recording and linking them 354ms
       ✓ keeps derived text out of comment bodies and commit descriptions 388ms
     ✓ finishes debug-failure-remediate without a Strategy header 321ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 331ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 407ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 502ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 817ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 463ms
     ✓ --post needs --number; without --post there is no tracker key 352ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 822ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2382ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1703ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 4877ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 344ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 677ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 703ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 305ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 691ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1556ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 5780ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 7162ms
     ✓ steps finish bounds generation and records timeout without committing 1251ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1146ms
     ✓ the gaps-remediate and holistic steps build the output too 1685ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 495ms
     ✓ a step that is not a code step never runs bkit:generate 499ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1472ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1517ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1495ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 323ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 714ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1153ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 750ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 809ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 653ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 885ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 771ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 776ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 735ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 750ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 721ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1342ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 355ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 550ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 566ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 953ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1310ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 888ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 662ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 931ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 622ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 384ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 344ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 431ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 443ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 363ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 396ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 476ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 426ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 469ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 352ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 340ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 356ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 407ms
     ✓ .husky/pre-push: a gate fails → no disk prune 412ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 424ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 392ms
     ✓ a stale register stops the push before any gate runs 378ms
     ✓ bkit check fails → the push stops before any gate runs 357ms
     ✓ the dependency audit runs before any gate, when its script is present 439ms
     ✓ no dependency-audit script → skipped, the gates still run 387ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 612ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 504ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 551ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 461ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 593ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 519ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 600ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 522ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 358ms
     ✓ branch with no open PR → no check, push goes on 454ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 453ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 545ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 607ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 827ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 324ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 427ms
     ✓ untrusted .envrc still prints the direnv allow line 318ms
     ✓ no .envrc → no direnv call 558ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1341ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1398ms
     ✓ base fetch fails → warns, gates run 1861ms
     ✓ dev push → no PR lookup 1412ms
     ✓ min push of a conflicting PR → blocked 1889ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 691ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 556ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1671ms
     ✓ --flush with nothing to record commits and pushes nothing 909ms
     ✓ --flush carries the named worktree's logs into the dev commit 1605ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1810ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2158ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2016ms
     ✓ closePr titles the PR by the record it carries 2024ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14776ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3344ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3566ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2232ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1972ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2257ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2077ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2260ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3211ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13521ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2185ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2149ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1520ms
     ✓ --push commits in the named worktree, not the checkout it runs from 801ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4353ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 639ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 302ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1177ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 376ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1939ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1968ms
       ✓ a run closed by workflow-failed keeps no parked copy 1982ms
       ✓ a run closed by workflow-done keeps no parked copy 1977ms
       ✓ a FAILED run gets no row 2012ms
       ✓ a DONE run gets no row 1990ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1975ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 549ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1293ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 555ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1110ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 477ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1371ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 479ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 513ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 400ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 499ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 602ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (308 tests) 79655ms
   ✓ closed workflow runs do not supply a slop base to the full gate 906ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 678ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3678ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1399ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1186ms
   ✓ bkit tests run (14)
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 311ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 436ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 424ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 402ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 318ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 889ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 346ms
     ✓ numbers runs within the workflow's active run and per step 966ms
     ✓ tests run --file records the tested snapshot on its test-run row 396ms
     ✓ a FAIL test-run row records each failing case as file and name 385ms
     ✓ a PASS test-run row records no failed tests 970ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 379ms
     ✓ preserves the formal result when local evidence capture is unavailable 1155ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1030ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 857ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1305ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 840ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 537ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 537ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 618ms
     ✓ a deleted file that no file mentions passes and the log says so 449ms
     ✓ a failed importer search runs the whole check 631ms
     ✓ --changed-since=feature-base starts at the feature's start commit 742ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 493ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 399ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 407ms
     ✓ a failing required push gate leaves the failed marker 361ms
     ✓ uncommitted code blocks the receipt until it is committed 663ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 419ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 414ms
     ✓ a file that fails to load is a red of kind red-not-loaded 382ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 415ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 576ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 396ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 955ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 992ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 496ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 442ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 624ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 647ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 587ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 684ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 438ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 716ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 477ms
     ✓ green: lists each gap kind, with the runner output 474ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 801ms
       ✓ green keeps an excepted existing test that fails as not-green 375ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 362ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 472ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 518ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 332ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 309ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1247ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 355ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 308ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 318ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 357ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 373ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 377ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 352ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 511ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 328ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (297 tests) 66184ms
   ✓ bkit decisions skip (9)
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ decisions route recovers missing verification commits without an allowance or tick 869ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 427ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 367ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 386ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 414ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4518ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4385ms
     ✓ malformed .mcp.json fails install instead of being overwritten 804ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4457ms
> [bkit] TRUNCATED HERE — 106 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 370ms
     ✓ refuses a code conflict and aborts the rebase on the spot 402ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 548ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 385ms
     ✓ produces byte-identical output to merge=union 924ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 616ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 699ms
     ✓ refuses a lockfile whose regenerate command fails 481ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 820ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 843ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 529ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 590ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 640ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 932ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 488ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 474ms
       ✓ runs (0) with the landed path count once dev moved 832ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 457ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 664ms
         ✓ compares with origin/dev when local dev is behind it 931ms
         ✓ names the ref it skipped on when local dev and origin/dev match 480ms
         ✓ errors (2) when --against is given as well 455ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1080ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1402ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1962ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 484ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 533ms
     ✓ --mode=abort pushes when the branch has no open PR 657ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 528ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 464ms
     ✓ --open-pr carries the MCP answer and skips gh 688ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1050ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1227ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2182ms
     ✓ skip-ci HEAD on the replay is refused 705ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1875ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 688ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1131ms
     ✓ a fetch that fails exits 10 495ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 578ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 579ms
     ✓ scan-diff attributes deletion to its old test ins… 609ms
     ✓ scan-diff consumes each moved assertion once and … 680ms
     ✓ scan-diff does not match identical assertions fro… 655ms
     ✓ scan-diff does not match the same leaf test name … 581ms
     ✓ scan-diff does not match a same-named test with d… 627ms
     ✓ scan-diff does not match a same-named test with c… 600ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 601ms
     ✓ --paths with no match exits 1 503ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 413ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 742ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 792ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 575ms
     ✓ scan-diff ignores a removed comment in a test file 571ms
     ✓ scan-diff ignores an assertion moved within the file 574ms
     ✓ scan-diff still reports a removed assertion 631ms
     ✓ scan-diff reports an assertion re-added only outside the test file 563ms
     ✓ scan-diff finds an added pytest mark skip 617ms
     ✓ scan-diff finds an added unittest skip 546ms
     ✓ scan-diff finds an added bare skip call 633ms
     ✓ scan-diff ignores a quoted skip in a documentation file 595ms
     ✓ scan-diff ignores a marker literal in a non-test source file 621ms
     ✓ scan-diff ignores an assertion whose expectation changed 614ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 568ms
     ✓ scan-diff reports a deleted test file 605ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 486ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 507ms
     ✓ reports undeclared and runs nothing with an empty script 451ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 655ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 726ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 540ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 535ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 303ms
     ✓ stops the step when the command crashed or was misused 519ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 3148ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3523ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1728ms
     ✓ a failed deferral keeps every item listed for the retry 3220ms
     ✓ the local landing deferral command runs as documented 2944ms
     ✓ CLI decision provenance survives persistence and resume 4267ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (52 tests) 33979ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 381ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8270ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 321ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8250ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 327ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 417ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 39942ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 530ms
     ✓ names each net-new and worsened finding in the log and the JSON 321ms
     ✓ fails on a net score rise with no net count change 321ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 311ms
     ✓ passes when the change only resolves findings 310ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 344ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 334ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 315ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 303ms
     ✓ exits 4 on a dropped net field instead of silently passing 321ms
     ✓ exits 4 on no summary instead of silently passing 315ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3721ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 806ms
     ✓ a genuinely new finding fails the gate 640ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 670ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 659ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 455ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 455ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 374ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 517ms
> [bkit] TRUNCATED HERE — 850 lines omitted. Dropped content was NOT read.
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1686ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1450ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 24428ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 350ms
   ✓ snapshotTree / changedBetween (6)
     ✓ snapshotting leaves the index and working tree as they were 352ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 387ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 448ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 310ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1095ms
     ✓ counts files committed since --base 510ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 721ms
     ✓ runs nothing and exits 0 when no file changed 411ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 408ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 710ms
     ✓ runs the --fallback gate even when no file changed, as it did before 662ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 429ms
     ✓ exits 4 when the gate could not run 623ms
     ✓ changed-since exits 81 with the holder read from the status file 611ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 716ms
     ✓ exits 1 when the gate exits 75 and writes no status file 698ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 629ms
     ✓ tests changed prints the waiting-for-room note while it waits 663ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1781ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2591ms
     ✓ lists a file the subagent committed after the last step-done commit 651ms
     ✓ lists the same file when it is left uncommitted 620ms
     ✓ leaves out a file only the previous step's own commit touched 670ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 623ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 986ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 792ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 910ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 985ms
(node:68587) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 20801ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 596ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 748ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 429ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 352ms
     ✓ completes missing subagent attribution before a real append 361ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 451ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2404ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 488ms
     ✓ resolves a pending ledger intent after its invocation is stale 521ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 364ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 338ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7499ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1202ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1552ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 393ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1193ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1191ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1539ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1323ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 379ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (64 tests) 980ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 544ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (29 tests) 230ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 462ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 202ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 313ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 739ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 627ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 36ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 168ms
(node:79094) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:79094) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 136ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 23ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 34421ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 333ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 313ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 321ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 310ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 719ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 455ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 362ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 364ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 348ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 318ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 457ms
     ✓ commits a deleted literal file and a filename beginning with two dots 497ms
     ✓ commits a new dangling symlink as one file 398ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 356ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 311ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 555ms
     ✓ --path records its commit on the run's record, like every other commit mode 814ms
     ✓ a recorded ledger commits only the rows the run appended 653ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 767ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 624ms
     ✓ commitBookkeeping refuses when a recorded path changed 357ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 512ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 464ms
     ✓ under --mode=commit counts the squashed paths as something to commit 481ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 311ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 425ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3226ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 458ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 350ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 371ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 367ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 542ms
     ✓ real ledger append refuses supplied attribution without changing bytes 644ms
     ✓ an agent revision of an owner decision key is refused before any write 410ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 326ms
       ✓ real appended decision revisions reach only their run summary after resume 656ms

 Test Files  32 passed (32)
      Tests  3893 passed (3893)
   Start at  00:08:30
   Duration  328.54s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798466327149-64397-26f523298324-fb3mXh/reports/vitest-54549.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798466327149-64397-26f523298324-fb3mXh/reports/node-67544.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (135.579083ms)
✔ changed gate executes selected checks and propagates failures (1829.370583ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (427.215042ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (114.880875ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (81.490959ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (271.747167ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (200.499042ms)
✔ format skips a changed symlink instead of failing on it (1020.355542ms)
✔ format still fails a changed regular file prettier would rewrite (1144.529084ms)
✔ passes the limit args to the node --test stage (1589.078375ms)
✔ a changed workflow or prompt file runs the text ceiling test (133393.778125ms)
✔ a changed or deleted rules master runs the text ceiling test (121.434542ms)
✔ a deleted tracked prompt file runs the text ceiling test (90.468834ms)
✔ a missing ceiling test file fails the named stage when a text path changed (72.685375ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (88.1215ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (112.531583ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (54.058958ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1766.968375ms)
✔ prose stage passes on a clean changed covered .md file (1484.968625ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1092.365667ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1285.645208ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4274.011291ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2114.177916ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2342.878458ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.416083ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 155357.385125

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798466327149-64397-26f523298324-fb3mXh/reports/bats-wYFoJn tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 828 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 920 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 450 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 451 ms
ok 5 refresh drops a file deleted in the index from the build # in 345 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 496 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 273 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 394 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 231 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 246 ms
ok 11 an absent doc is built from the starter # in 155 ms
ok 12 a doc with one marker stops the run and is not written # in 167 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 174 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 142 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 139 ms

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
[graphify watch] Incremental: re-extracting 1 of 578 scanned files that changed since the last build.
  AST cache: 0/1 files served from cache (0%); 1 to extract
[graphify watch] community set changed since labeling (285 saved labels, 289 communities now; renamed 15 community(ies) by their hub). Run `graphify label` to refresh names with the LLM.
[graphify] backed up curated graph (4 files) -> 2026-12-29/
Graph has 10049 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 289 community nodes, 1798 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10049 nodes, 27489 edges, 289 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27490 links total)
Loading existing graph...
Graph: 10049 nodes, 27489 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-29/
Done - 289 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 108f179ec.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 2946 of 12771 lines (240 KB of 941 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
