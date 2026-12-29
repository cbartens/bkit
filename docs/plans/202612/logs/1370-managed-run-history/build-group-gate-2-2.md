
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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 149208ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1404ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2417ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1298ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2956ms
     ✓ continues only the explicitly recorded target through the public merge command 1935ms
     ✓ fetches the unseen feature head before classifying the base 1303ms
     ✓ fast forwards the feature before either base path is chosen 2873ms
     ✓ merges divergent feature tips without rebasing either side 1671ms
     ✓ continues the feature merge before starting a dev merge 2737ms
     ✓ publishes local code with a CI running head before bookkeeping 3486ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 3899ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2806ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2265ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1503ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2467ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1375ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1590ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2320ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1418ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1580ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1009ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1136ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 606ms
     ✓ Path B once dev moved; --head checks a given commit 868ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 836ms
     ✓ --merge-docs merges dev when docs/ is behind 1109ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 997ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1537ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1456ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1242ms
     ✓ --merge-docs skips an empty bkit:generate script 1131ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 927ms
     ✓ --merge-docs never merges on dev itself 855ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1246ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1249ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1173ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1188ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 627ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1505ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1467ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1871ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1240ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1461ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1788ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1444ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1584ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1113ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 602ms
     ✓ exits 10 when the fetch fails 634ms
     ✓ refuses --merge-docs with --head, and an unknown --head 584ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1415ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1257ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1165ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1170ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1244ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1183ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 616ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 544ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2851ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 847ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 853ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 971ms
     ✓ a failed install stops ship (16) 753ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 789ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 771ms
     ✓ exits 10 when the fetch fails 510ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 380ms
     ✓ preserves unlanded file type changes in the shared landed comparison 378ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 808ms
     ✓ names only the file whose branch version never reached dev 818ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 860ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1003ms
     ✓ a path under a directory named : that dev never touched is not reported landed 394ms
   ✓ branches land (29)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 393ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1731ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1646ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1824ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1782ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3576ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4818ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 977ms
     ✓ local: names unpushed dev as the cause when the branch carries it 921ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 936ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1893ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1943ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1257ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5597ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1531ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 1631ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1496ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1202ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 739ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2049ms
     ✓ land removes the worktree when only the copied .env is untracked 1864ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1560ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1607ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2685ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1958ms
     ✓ landPr refuses a main-based PR without retrying 568ms
     ✓ landPr refuses when the PR base is unknown 604ms
     ✓ PR not open (closed): stops (17) at once, no retry 783ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 168125ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 319ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1183ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 497ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 519ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 552ms
       ✓ workflows start writes a session row with platform unknown when no host is found 509ms
       ✓ a run resumed in another host gets a second session row naming that host 691ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 348ms
     ✓ design / plan / build / debug book in the current worktree 302ms
     ✓ --lock-held checks the lock is ours 330ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 452ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 440ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 603ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 595ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 665ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 654ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 474ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1487ms
     ✓ --flush with nothing to record commits and pushes nothing 785ms
     ✓ --flush carries the named worktree's logs into the dev commit 1542ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2300ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1958ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1938ms
     ✓ closePr titles the PR by the record it carries 1813ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14557ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3217ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3587ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2210ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2191ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2258ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2144ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2414ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3383ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13504ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2569ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2379ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3276ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2235ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1936ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2238ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2053ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1898ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1544ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1781ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1668ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2445ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2632ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2713ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1639ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1808ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2800ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1972ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2067ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 588ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 441ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 603ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 594ms
       ✓ --ref, no push → route stop, no message 325ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 470ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1554ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1634ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1348ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1585ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1304ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1190ms
     ✓ --push on dev never carries a row whose references name another feature 1188ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1190ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2434ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1031ms
     ✓ --push commits in the named worktree, not the checkout it runs from 542ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2955ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 462ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 751ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 647ms
     ✓ record is present after workflows close and before the push 648ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1521ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1514ms
       ✓ a run closed by workflow-failed keeps no parked copy 1477ms
       ✓ a run closed by workflow-done keeps no parked copy 1458ms
       ✓ a FAILED run gets no row 1449ms
       ✓ a DONE run gets no row 1434ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1417ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 428ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 404ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 955ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 671ms
     ✓ puts each --line after the summary, in flag order 615ms
     ✓ --summary prints the file and keeps a copy in --outbox 563ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 566ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 391ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1032ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 461ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 853ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 382ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1091ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 332ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 386ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 304ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 360ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 449ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 197380ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1900ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 13339ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 973ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 806ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 772ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1163ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1317ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1854ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 880ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 721ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 374ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 668ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 601ms
     ✓ design installs dependencies like build and debug 683ms
     ✓ plan installs dependencies like build and debug 649ms
     ✓ design stops on a failed install (5) 671ms
     ✓ plan stops on a failed install (5) 724ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 852ms
     ✓ tracks origin/feat/{fid} when only the remote has it 923ms
     ✓ fails without minting when origin cannot be reached 306ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 678ms
     ✓ reports a package manager that could not run (127) apart from a failed install 829ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1715ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3218ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3115ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2956ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2402ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2340ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 3143ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 2442ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1599ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 1914ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 1653ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 1715ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 2490ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 2387ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 2320ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 2302ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 2297ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 2262ms
     ✓ build: a leftover in a path with a space is set aside 2617ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2256ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1991ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 2510ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 2419ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 2023ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 2046ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 2071ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1531ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1444ms
     ✓ build: restoring a file over a fully saved directory succeeds 1343ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 1249ms
     ✓ build: saves an ignored submodule commit alone 2200ms
     ✓ build: saves an ignored submodule commit beside a source edit 2114ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 2675ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 1980ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 1910ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1218ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1248ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1554ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1377ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 2122ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1729ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1736ms
     ✓ build: honors a stable excludes file with different case in the config 1762ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1169ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1811ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1677ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1605ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1275ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1305ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2241ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1355ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1382ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1237ms
     ✓ build: a submodule with a changed commit survives resume 2307ms
     ✓ build: a submodule with an inner edit survives resume 2115ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1782ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1720ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1827ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1938ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 2055ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 371ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1628ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1553ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1701ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 2417ms
     ✓ commits leftovers when a copy entry points outside the checkout 1796ms
     ✓ never commits the entries setup copies in from the main checkout 1765ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1744ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 998ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 962ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1036ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1008ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 982ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1205ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1207ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1464ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1832ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 747ms
     ✓ leaves a clean worktree's history alone 1993ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2073ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2146ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 2036ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 2344ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 2632ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2068ms
     ✓ does not mark a resumed worktree it did not create 914ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 908ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 756ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 359ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 302ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 510ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1032ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1604ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 770ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 237943ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 993ms
     ✓ install --claude does not write Serena or graphify examples 1321ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 760ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 734ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 752ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 699ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2539ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2502ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2438ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4157ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4616ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4038ms
     ✓ malformed .mcp.json fails install instead of being overwritten 745ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4258ms
     ✓ an adopted copy of every template survives upgrade and check 4426ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4159ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4286ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 1664ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 6303ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 3758ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 2597ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 3721ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 5425ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 3472ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 3476ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 6320ms
     ✓ branded script migration is idempotent and dry-run writes nothing 5780ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 3476ms
     ✓ a dry-run hook and CI token migration writes nothing 1746ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 3702ms
     ✓ a second check-name migration writes nothing 3334ms
     ✓ a dry-run check-name migration writes and moves nothing 1446ms
     ✓ a second Vale migration and a dry run write nothing 3351ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 2635ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 2255ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 2850ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 2269ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 1964ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2332ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2135ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2179ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 1860ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 1890ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 2315ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 2335ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 2712ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 1382ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 304ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 331ms
     ✓ passes -w when the consumer is a pnpm workspace root 350ms
     ✓ starts the package runner for the install and the re-exec 737ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 2519ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 2899ms
     ✓ migrates legacy ownership without changing project text or core ownership 3629ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 2943ms
     ✓ previews project document migration without mutating the checkout 1649ms
   ✓ #892 — upgrade replaces the old sample config names (1)
     ✓ upgrade replaces the old sample config names 2776ms
   ✓ #892 — install, check and upgrade warn about a missing root lint-staged config instead of writing one (8)
     ✓ upgrade writes no root lint-staged config for a consumer that relied on the nested sample 2079ms
     ✓ upgrade names the missing root lint-staged config with the copy command 2382ms
     ✓ install names the missing root lint-staged config under its own log prefix 2377ms
     ✓ check names the missing root lint-staged config under its own log prefix 2001ms
     ✓ upgrade --dry-run names the missing root lint-staged config once and writes none 1779ms
     ✓ upgrade prints no missing lint-staged config line when the consumer's config is lint-staged.config.ts 2203ms
     ✓ upgrade prints no missing lint-staged config line when lint-staged is not a dependency 2150ms
     ✓ upgrade prints no missing lint-staged config line when the format gate passes lint-staged a config path 2394ms
   ✓ #803 — upgrade over legacy OpenCode substring fetch grants (1)
     ✓ upgrade keeps legacy OpenCode substring fetch grants and reports each for owner review 2039ms
   ✓ #985 — upgrade takes back a retired settings grant (10)
     ✓ upgrade over a seeded old-shape settings file removes the retired grant and keeps the person's 4721ms
     ✓ upgrade names each retired entry it removed 2371ms
     ✓ install over a retired grant says it removed it and does not ask for bkit upgrade 1855ms
     ✓ upgrade prints a look-alike once; check and install print none and check exits 0 4118ms
     ✓ upgrade over a contained settings file changes only the retired line 2296ms
     ✓ upgrade dry run lists the settings update and leaves the retired grant 1836ms
     ✓ upgrade dry run with two OpenCode providers names each retired key once 2561ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 897ms
     ✓ finishes validated CI evidence rounds without local clamp records 309ms
     ✓ finishes a CI round only with its own failed job count 427ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 308ms
     ✓ reports a failed commit with exit 8 without writing the row 411ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 325ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 445ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 466ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 372ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 467ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 728ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 434ms
     ✓ --post needs --number; without --post there is no tracker key 310ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 696ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2068ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1626ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5308ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 344ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 676ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 634ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 708ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1364ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 5919ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 7820ms
     ✓ steps finish bounds generation and records timeout without committing 1250ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1194ms
     ✓ the gaps-remediate and holistic steps build the output too 1582ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 470ms
     ✓ a step that is not a code step never runs bkit:generate 457ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1386ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1314ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1295ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 630ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1072ms
     ✓ --commit=none does not run bkit:generate 315ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 712ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 605ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 848ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 791ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 708ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 606ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 582ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 578ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1047ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 406ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 470ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 526ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 730ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1371ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 872ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 676ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 952ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 624ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 2591ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2573ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3465ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 4729ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2613ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1276ms
     ✓ uses tested on a local formal row with no source discriminator 3140ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4647ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5938ms
     ✓ diagnostic comparison runs each unchanged failed file once 1889ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1491ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 783ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1234ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1476ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2614ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1474ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5308ms
     ✓ does not attribute a later report generation to the original suite 2247ms
     ✓ compares distinct classes in one file with one runner invocation 2310ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5591ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1523ms
     ✓ keeps gate generations separate across resume and reused log retries 3357ms
     ✓ recognizes passing reports and custom logs by captured provenance 2078ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 765ms
     ✓ a failing file absent at the base commit is the branch's 387ms
     ✓ an undeclared bkit:test:file reads unknown 356ms
     ✓ a failed base install reads unknown and removes the worktree 394ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 554ms
     ✓ copies the worktreeCopy entries into the base checkout 574ms
     ✓ a base file run that writes no report reads unknown 545ms
     ✓ a CI run that cannot settle the base falls back to the local run 3234ms
     ✓ a pull_request-event CI run at the base sha does not settle none 736ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 672ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 601ms
     ✓ the base test run does not inherit the hooks-off git config 561ms
> [bkit] TRUNCATED HERE — 81 lines omitted. Dropped content was NOT read.
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 2839ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2110ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 544ms
     ✓ refuses a code conflict and aborts the rebase on the spot 577ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 696ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 455ms
     ✓ produces byte-identical output to merge=union 983ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 647ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 661ms
     ✓ refuses a lockfile whose regenerate command fails 521ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 832ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 722ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 505ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 477ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 568ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 716ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 462ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 363ms
       ✓ runs (0) with the landed path count once dev moved 709ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 462ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 539ms
         ✓ compares with origin/dev when local dev is behind it 735ms
         ✓ names the ref it skipped on when local dev and origin/dev match 344ms
         ✓ errors (2) when --against is given as well 307ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 661ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1361ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1888ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 513ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 757ms
     ✓ --mode=abort pushes when the branch has no open PR 777ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 622ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 525ms
     ✓ --open-pr carries the MCP answer and skips gh 695ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1099ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1265ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2712ms
     ✓ skip-ci HEAD on the replay is refused 931ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2250ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 739ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1208ms
     ✓ a fetch that fails exits 10 508ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 628ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 611ms
     ✓ scan-diff attributes deletion to its old test ins… 633ms
     ✓ scan-diff consumes each moved assertion once and … 633ms
     ✓ scan-diff does not match identical assertions fro… 618ms
     ✓ scan-diff does not match the same leaf test name … 668ms
     ✓ scan-diff does not match a same-named test with d… 636ms
     ✓ scan-diff does not match a same-named test with c… 604ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 633ms
     ✓ --paths with no match exits 1 613ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 429ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 812ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 801ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 704ms
     ✓ scan-diff ignores a removed comment in a test file 652ms
     ✓ scan-diff ignores an assertion moved within the file 648ms
     ✓ scan-diff still reports a removed assertion 618ms
     ✓ scan-diff reports an assertion re-added only outside the test file 749ms
     ✓ scan-diff finds an added pytest mark skip 706ms
     ✓ scan-diff finds an added unittest skip 644ms
     ✓ scan-diff finds an added bare skip call 636ms
     ✓ scan-diff ignores a quoted skip in a documentation file 627ms
     ✓ scan-diff ignores a marker literal in a non-test source file 668ms
     ✓ scan-diff ignores an assertion whose expectation changed 633ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 623ms
     ✓ scan-diff reports a deleted test file 637ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 457ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 598ms
     ✓ reports undeclared and runs nothing with an empty script 584ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 732ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 871ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 653ms
> [bkit] TRUNCATED HERE — 27 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 125219ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2416ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 448ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 811ms
     ✓ writes no row when status.jsonl does not exist 373ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 487ms
     ✓ aborts a rebase only when one is in progress 866ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 748ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 647ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 769ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 853ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 670ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 763ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 524ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1364ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 578ms
     ✓ --max-exceeded says a handover is due without any sentinel 409ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 328ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 374ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 388ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 308ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1404ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1444ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 720ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 962ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 866ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 749ms
     ✓ skips an error file in the log folder that is a directory 719ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 729ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 703ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 717ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 313ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 340ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 306ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 654ms
     ✓ a debug run in SOAK mode always needs a handover 481ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1031ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1089ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5914ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 873ms
       ✓ counts subagents of an earlier chat the run's session rows name 640ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1359ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 853ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1415ms
       ✓ records no context block, and still closes, outside a Claude Code session 649ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 785ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1173ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 667ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 650ms
     ✓ records ending held and publish false on the workflow-done row 735ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 469ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 597ms
     ✓ an unwritable stats path is logged and never fails the close 554ms
     ✓ appends the completeness row before the workflow-done row 699ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 656ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 690ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1241ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 713ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 781ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1346ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 574ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 567ms
     ✓ --number without --outbox is a usage error 635ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2408ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 4512ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2441ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1937ms
     ✓ a close that landed releases the lock 2430ms
     ✓ removes the worktree before it releases the lock 2511ms
> [bkit] TRUNCATED HERE — 57 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 727ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 406ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 396ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 592ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 946ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 417ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1477ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 565ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1128ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 533ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 533ms
     ✓ explicit `bkit help` prints the same usage and exits 0 540ms
     ✓ `bkit check --claude` (stray module flag) errors 546ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 524ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1300ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1237ms
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 247 lines omitted. Dropped content was NOT read.
     ✓ route --rerun records Try again by owner with why rerun 314ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 418ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 401ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 414ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 354ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 661ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3387ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1344ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 1003ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 402ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 343ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 356ms
     ✓ a log under the outbox is named main-checkout relative in the record 353ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 878ms
     ✓ numbers runs within the workflow's active run and per step 793ms
     ✓ tests run --file records the tested snapshot on its test-run row 353ms
     ✓ a FAIL test-run row records each failing case as file and name 329ms
     ✓ a PASS test-run row records no failed tests 809ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 314ms
     ✓ preserves the formal result when local evidence capture is unavailable 1061ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1025ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 820ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1279ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 958ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 548ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 562ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 624ms
     ✓ a deleted file that no file mentions passes and the log says so 417ms
     ✓ a failed importer search runs the whole check 575ms
     ✓ --changed-since=feature-base starts at the feature's start commit 706ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 558ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 404ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 394ms
     ✓ a failing required push gate leaves the failed marker 369ms
     ✓ uncommitted code blocks the receipt until it is committed 653ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 418ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests red / green (61)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 441ms
     ✓ a file that fails to load is a red of kind red-not-loaded 390ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 390ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 604ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 982ms
     ✓ per-test proof (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 991ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 552ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 488ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 617ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 577ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 610ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 464ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 399ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 680ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 427ms
     ✓ green: lists each gap kind, with the runner output 439ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 819ms
       ✓ green keeps an excepted existing test that fails as not-green 314ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 318ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 468ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 445ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 320ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1020ms
     ✓ bkit tests red / green green exits 81 on a load give-up and writes no audit row 337ms
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run then edits is touched, against its run-start lines 363ms
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 324ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 344ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 432ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 43758ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 545ms
     ✓ names each net-new and worsened finding in the log and the JSON 312ms
     ✓ fails on a net score rise with no net count change 329ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 328ms
     ✓ treats a net score at or below 0.001 as float noise 338ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 344ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 344ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 334ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 329ms
     ✓ exits 4 on a dropped net field instead of silently passing 326ms
     ✓ exits 4 on no summary instead of silently passing 337ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 4741ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1335ms
     ✓ a genuinely new finding fails the gate 871ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 806ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 774ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 486ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 508ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 319ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 515ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 2887ms
     ✓ vitest — with no report path the test file is left as it was 1584ms
     ✓ a run naming files of two kinds is refused as a usage error 699ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1035ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1041ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 605ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 741ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30899ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 53925ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 1179ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 895ms
     ✓ a CI selection keeps the failed job names, capstone left out 445ms
     ✓ filters branch and PR discovery by configured workflow and exact head 522ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1146ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1121ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 951ms
     ✓ checks the named repository base and fails closed on missing evidence 414ms
     ✓ rejects MCP capstone jobs belonging to another run 378ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 440ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 346ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 510ms
     ✓ a failed re-trigger push names the cause in the log 324ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 717ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1184ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 551ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 369ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 562ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 528ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 767ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 814ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 792ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 755ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 515ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 361ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1490ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 442ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 317ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 540ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 361ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 338ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 1892ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 424ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 352ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 356ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 442ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 388ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 454ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 448ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1173ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1282ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1032ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1021ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1013ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 599ms
     ✓ runs the full gate for replayed debug code 818ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1186ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1024ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1067ms
     ✓ a push that fails without a server answer is returned once, never retried 883ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1324ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 873ms
     ✓ lands from a clone whose fetch refspec omits dev 1112ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 1161ms
> [bkit] TRUNCATED HERE — 83 lines omitted. Dropped content was NOT read.
[feat/test f464e5c] gate
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 39554ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1223ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 3028ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 3090ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 717ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1460ms
     ✓ a third run moves run 2's files into build-run-2 803ms
     ✓ a name clash in build-run-n fails the start and moves nothing 647ms
     ✓ context brief --next returns group 1 after the move 1228ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 34768ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2180ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2213ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 303ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2130ms
     ✓ does not fall back through a malformed later success receipt 1127ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 675ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 861ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 849ms
     ✓ a gate that has not finished leaves no failed receipt 592ms
     ✓ the restore step leaves another worktree's .failed file alone 528ms
     ✓ a pending attempt whose process is gone is not treated as running 1926ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 1691ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 486ms
     ✓ does not record a committed tree 515ms
     ✓ records no proof for a failed gate or lighter gate 917ms
     ✓ requires integration proof when integration is declared 1113ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1841ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 35257ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 465ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 585ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 501ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 2176ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 650ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1095ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 2534ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 1860ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 1873ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 5392ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 4357ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1423ms
   ✓ post-fix progress includes intermediate commits since the preceding step 4767ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 2828ms
   ✓ only tests pause early on stuck or worse progress 2380ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 810ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3636ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2428ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 939ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1358ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 847ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2378ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1226ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1327ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 439ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 364ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 617ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 405ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2436ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 330ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 319ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 551ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2167ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 503ms
> [bkit] TRUNCATED HERE — 26 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1014ms
     ✓ counts files committed since --base 603ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 796ms
     ✓ runs nothing and exits 0 when no file changed 474ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 529ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ fidNamed: feat/ and docs/plans paths always count; a bare word only with a log folder 1006ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 13300ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4146ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 4137ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 642ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 18486ms
   ✓ bkit prs open (42)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 326ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 301ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 339ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 367ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 609ms
     ✓ writes zero files (purely read-only — write-set assertion) 582ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 578ms
     ✓ reports opencode as absent when .opencode/ does not exist 616ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 371ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1194ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 401ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 500ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1757ms
     ✓ a refused dev push is logged, never fails the close 1668ms
     ✓ an unreachable remote is logged, never fails the close 570ms
 ✓ .bkit/core/engine/commands/workflow/review.test.ts (27 tests) 7714ms
   ✓ bkit review unit (27)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 499ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 959ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 365ms
     ✓ challenge gate without --base sizes only the branch's own lines 426ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 427ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1347ms
     ✓ runGit names ENOBUFS when output passes the limit 928ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 922ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1016ms
 ✓ .bkit/core/engine/commands/workflow/disk.test.ts (38 tests) 3900ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (94 tests) 5157ms
> [bkit] TRUNCATED HERE — 170 lines omitted. Dropped content was NOT read.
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

> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1110ms
     ✓ finishes validated CI evidence rounds without local clamp records 374ms
     ✓ finishes a CI round only with its own failed job count 563ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 330ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 387ms
     ✓ reports a failed commit with exit 8 without writing the row 534ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 380ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 310ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 540ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 485ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 306ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 428ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 515ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 825ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 488ms
     ✓ --post needs --number; without --post there is no tracker key 370ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 981ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2593ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1938ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5370ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 328ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 801ms
> [bkit] TRUNCATED HERE — 56 lines omitted. Dropped content was NOT read.
     ✓ never counts the gap-count line 2 gaps, both `Fixable: true`., however it ends 311ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 874ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1624ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 6626ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 6433ms
     ✓ steps finish bounds generation and records timeout without committing 1199ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1015ms
     ✓ the gaps-remediate and holistic steps build the output too 1405ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 407ms
     ✓ a step that is not a code step never runs bkit:generate 407ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1204ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1246ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 1247ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 570ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1033ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 558ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 707ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 521ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 670ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 586ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 575ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 590ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 557ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 547ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1069ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 394ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 400ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 359ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 652ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 859ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 607ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 495ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 660ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 440ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 368ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 336ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 406ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 443ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 346ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 399ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 489ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 448ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 475ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 348ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 366ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 436ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 461ms
     ✓ .husky/pre-push: a gate fails → no disk prune 435ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 446ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 389ms
     ✓ a stale register stops the push before any gate runs 355ms
     ✓ bkit check fails → the push stops before any gate runs 409ms
     ✓ the dependency audit runs before any gate, when its script is present 475ms
     ✓ no dependency-audit script → skipped, the gates still run 429ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 594ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 495ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 592ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 550ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 633ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 530ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 616ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 524ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 366ms
     ✓ branch with no open PR → no check, push goes on 473ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 457ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 578ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 660ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 751ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 301ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 324ms
     ✓ untrusted .envrc still prints the direnv allow line 379ms
     ✓ no .envrc → no direnv call 466ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1139ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1217ms
     ✓ base fetch fails → warns, gates run 1703ms
     ✓ dev push → no PR lookup 1406ms
     ✓ min push of a conflicting PR → blocked 1967ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 782ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 537ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1789ms
     ✓ --flush with nothing to record commits and pushes nothing 784ms
     ✓ --flush carries the named worktree's logs into the dev commit 1548ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1958ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2237ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2026ms
     ✓ closePr titles the PR by the record it carries 2095ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14489ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3838ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3913ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2417ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2218ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2260ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2526ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2636ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3559ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13611ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2690ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3190ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1119ms
     ✓ --push commits in the named worktree, not the checkout it runs from 593ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2959ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 653ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 332ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1030ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 347ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2014ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2064ms
       ✓ a run closed by workflow-failed keeps no parked copy 2143ms
       ✓ a run closed by workflow-done keeps no parked copy 2067ms
       ✓ a FAILED run gets no row 2024ms
       ✓ a DONE run gets no row 1969ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1868ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 491ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1382ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 626ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1212ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 491ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1384ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 461ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 308ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 578ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 423ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 491ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 663ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4402ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4384ms
     ✓ malformed .mcp.json fails install instead of being overwritten 874ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4270ms
> [bkit] TRUNCATED HERE — 99 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 874ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3584ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1619ms
   ✓ Darwin helper clock identity (5)
     ✓ expires a persisted helper when the Darwin boot session changes 320ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1226ms
   ✓ bkit tests run (14)
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 309ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 500ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 310ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 308ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 333ms
     ✓ PASS is 0 failures with or without reports 497ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 481ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 400ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1164ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 449ms
     ✓ numbers runs within the workflow's active run and per step 1152ms
     ✓ tests run --file records the tested snapshot on its test-run row 539ms
     ✓ a FAIL test-run row records each failing case as file and name 496ms
     ✓ a PASS test-run row records no failed tests 1276ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 429ms
     ✓ preserves the formal result when local evidence capture is unavailable 1675ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1297ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1146ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1828ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1153ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 764ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 783ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 747ms
     ✓ a deleted file that no file mentions passes and the log says so 548ms
     ✓ a failed importer search runs the whole check 687ms
     ✓ --changed-since=feature-base starts at the feature's start commit 998ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 722ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 549ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 527ms
     ✓ a failing required push gate leaves the failed marker 509ms
     ✓ uncommitted code blocks the receipt until it is committed 909ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 571ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 358ms
     ✓ a planned test absent from a loaded report is a missing gap 347ms
     ✓ a file that fails to load is a red of kind red-not-loaded 509ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 334ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 363ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 551ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 726ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 401ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 371ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1174ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 594ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 559ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 701ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 819ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 799ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 855ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 545ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 990ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 665ms
     ✓ green: lists each gap kind, with the runner output 557ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1035ms
       ✓ green accepts an honoured exception for a never-written test file 304ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 305ms
       ✓ green keeps an excepted existing test that fails as not-green 395ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 463ms
       ✓ green clears an exception-only task from a human commit 361ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 693ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 701ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 461ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 414ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1500ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 448ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 402ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 421ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 514ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ an earlier run's planned test this run puts back to its recorded red lines is touched 448ms
     ✓ within one run, a change after the red is touched even when it is committed 339ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 395ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 323ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 543ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a refused --continue carries git's own reason 342ms
     ✓ refuses a code conflict and aborts the rebase on the spot 313ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 551ms
     ✓ produces byte-identical output to merge=union 682ms
     ✓ restores a trailing newline so the next append starts on its own line 376ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 720ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 827ms
     ✓ refuses a lockfile whose regenerate command fails 502ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 835ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 910ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 516ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 652ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 764ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 864ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 534ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 449ms
       ✓ runs (0) with the landed path count once dev moved 865ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 493ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 609ms
         ✓ compares with origin/dev when local dev is behind it 877ms
         ✓ names the ref it skipped on when local dev and origin/dev match 499ms
         ✓ errors (2) when --against is given as well 436ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 952ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1444ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2303ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 607ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 791ms
     ✓ --mode=abort pushes when the branch has no open PR 801ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 623ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 606ms
     ✓ --open-pr carries the MCP answer and skips gh 745ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1260ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1461ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2800ms
     ✓ skip-ci HEAD on the replay is refused 998ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2468ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 983ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1484ms
     ✓ a fetch that fails exits 10 655ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 836ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 811ms
     ✓ scan-diff attributes deletion to its old test ins… 840ms
     ✓ scan-diff consumes each moved assertion once and … 855ms
     ✓ scan-diff does not match identical assertions fro… 795ms
     ✓ scan-diff does not match the same leaf test name … 845ms
     ✓ scan-diff does not match a same-named test with d… 902ms
     ✓ scan-diff does not match a same-named test with c… 809ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 881ms
     ✓ --paths with no match exits 1 781ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 564ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1036ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1053ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 783ms
     ✓ scan-diff ignores a removed comment in a test file 748ms
     ✓ scan-diff ignores an assertion moved within the file 718ms
     ✓ scan-diff still reports a removed assertion 773ms
     ✓ scan-diff reports an assertion re-added only outside the test file 697ms
     ✓ scan-diff finds an added pytest mark skip 766ms
     ✓ scan-diff finds an added unittest skip 794ms
     ✓ scan-diff finds an added bare skip call 774ms
     ✓ scan-diff ignores a quoted skip in a documentation file 708ms
     ✓ scan-diff ignores a marker literal in a non-test source file 863ms
     ✓ scan-diff ignores an assertion whose expectation changed 786ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 808ms
     ✓ scan-diff reports a deleted test file 805ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 585ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 719ms
     ✓ reports undeclared and runs nothing with an empty script 746ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 886ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1046ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 734ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 544ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 145360ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2003ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 422ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 616ms
     ✓ writes no row when status.jsonl does not exist 360ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 347ms
     ✓ aborts a rebase only when one is in progress 711ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 733ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 589ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 703ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 901ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 568ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 695ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 527ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1332ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 500ms
     ✓ --max-exceeded says a handover is due without any sentinel 391ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 345ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 332ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 373ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 302ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 303ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 368ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1608ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1559ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 887ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 685ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 673ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 817ms
     ✓ skips an error file in the log folder that is a directory 700ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 766ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 935ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 837ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 311ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 341ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 337ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 325ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 318ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 805ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 361ms
     ✓ bkit workflows fail treats an empty --next-step as absent 320ms
     ✓ a debug run in SOAK mode always needs a handover 622ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1237ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1277ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6881ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 797ms
       ✓ counts subagents of an earlier chat the run's session rows name 835ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1795ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 872ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1861ms
       ✓ records no context block, and still closes, outside a Claude Code session 922ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 808ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1340ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 920ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1010ms
     ✓ records ending held and publish false on the workflow-done row 847ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 720ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 846ms
     ✓ an unwritable stats path is logged and never fails the close 745ms
     ✓ appends the completeness row before the workflow-done row 933ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 834ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1005ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1484ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 877ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 934ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1727ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 710ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 812ms
     ✓ --number without --outbox is a usage error 835ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3002ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 5749ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3168ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2243ms
     ✓ a close that landed releases the lock 2909ms
     ✓ removes the worktree before it releases the lock 2845ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 677ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 397ms
     ✓ stops the step when the command crashed or was misused 547ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 4006ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 4717ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 2337ms
     ✓ a failed deferral keeps every item listed for the retry 4361ms
     ✓ the local landing deferral command runs as documented 3535ms
     ✓ CLI decision provenance survives persistence and resume 5181ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 356ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 505ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 450ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 476ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 454ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 405ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 307ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 322ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 434ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 443ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 53748ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 612ms
     ✓ names each net-new and worsened finding in the log and the JSON 444ms
     ✓ fails on a net score rise with no net count change 390ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 457ms
     ✓ treats a net score at or below 0.001 as float noise 401ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 484ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 464ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 416ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 402ms
     ✓ exits 4 on a dropped net field instead of silently passing 405ms
     ✓ exits 4 on no summary instead of silently passing 405ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 5480ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1184ms
     ✓ a genuinely new finding fails the gate 891ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 959ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1241ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 305ms
     ✓ exits 1 naming the files outside, whatever the commit message says 315ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 528ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 383ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 318ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
   ✓ retry log › two processes appending at once never interleave lines 401ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 734ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8372ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 448ms
   ✓ lost work › single-file restore of a modified path is a hard deny 344ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8310ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 338ms
   ✓ feature worktree › plain git reset with nothing to lose runs 334ms
> [bkit] TRUNCATED HERE — 86 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 405ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 354ms
       ✓ real appended decision revisions reach only their run summary after resume 981ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (94 tests) 5734ms
> [bkit] TRUNCATED HERE — 714 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 61 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .agents/docs.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/rules.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/skills.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .agents/shortcuts.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .bkit/lite.md (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — MCP config keeps the consumer's servers > removes bkit's github entry and keeps a consumer server and top-level key
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps non-semver tag citations when run from a linked worktree
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > never leaves the index listing a deleted docs/components.md when another row is unreadable
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > syncAreaMap — legacy map recognised by bkit's shipped headings > rerun after migrating a rewritten-purpose map is a no-op
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1668ms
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1889ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 31138ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 429ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 461ms
     ✓ snapshotting leaves the index and working tree as they were 565ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 458ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 575ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 382ms
   ✓ importersOf (7)
     ✓ importersOf ignores bare common stems like config or user while finding real importers 339ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1152ms
     ✓ counts files committed since --base 915ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 857ms
     ✓ runs nothing and exits 0 when no file changed 491ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 522ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 812ms
     ✓ runs the --fallback gate even when no file changed, as it did before 859ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 502ms
     ✓ exits 4 when the gate could not run 834ms
     ✓ changed-since exits 81 with the holder read from the status file 1162ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 857ms
     ✓ exits 1 when the gate exits 75 and writes no status file 823ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 760ms
     ✓ tests changed prints the waiting-for-room note while it waits 884ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 2316ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 3498ms
     ✓ lists a file the subagent committed after the last step-done commit 803ms
     ✓ lists the same file when it is left uncommitted 779ms
     ✓ leaves out a file only the previous step's own commit touched 799ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 688ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 1610ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 829ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 1008ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1128ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1327ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (71 tests) 1389ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 602ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 552ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (151 tests) 1061ms
   ✓ buildSummary (46)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 514ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 436ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 414ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 401ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 25816ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 678ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 841ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 561ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 455ms
     ✓ completes missing subagent attribution before a real append 480ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 532ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2653ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 597ms
     ✓ resolves a pending ledger intent after its invocation is stale 679ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 444ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 356ms
     ✓ prepares afresh when nothing landed and a foreign row followed 369ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 362ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 9857ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1315ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1909ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 421ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1831ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (32 tests) 691ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 184ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 165ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 1071ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 935ms
(node:65500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:65500) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 134ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 33ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 22ms

 Test Files  35 passed (35)
      Tests  4187 passed (4187)
   Start at  19:38:04
   Duration  399.87s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798450016911-80850-29ea70b51be6-MDhMHl/reports/vitest-71061.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798450016911-80850-29ea70b51be6-MDhMHl/reports/node-82534.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (148.571584ms)
✔ changed gate executes selected checks and propagates failures (2151.269667ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (555.479208ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (148.941916ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (114.256292ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (415.078542ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (432.966209ms)
✔ format skips a changed symlink instead of failing on it (1321.030292ms)
✔ format still fails a changed regular file prettier would rewrite (1203.802666ms)
✔ passes the limit args to the node --test stage (1698.421708ms)
✔ a changed workflow or prompt file runs the text ceiling test (192094.017875ms)
✔ a changed or deleted rules master runs the text ceiling test (158.707459ms)
✔ a deleted tracked prompt file runs the text ceiling test (104.737583ms)
✔ a missing ceiling test file fails the named stage when a text path changed (82.752083ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (91.554667ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (86.392542ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (52.190792ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1824.256333ms)
✔ prose stage passes on a clean changed covered .md file (1505.799916ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1148.032375ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1247.348917ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (4802.185292ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2200.073875ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2118.609417ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (9.800875ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 215953.607708

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798450016911-80850-29ea70b51be6-MDhMHl/reports/bats-uuc6au tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 683 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 876 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 449 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 489 ms
ok 5 refresh drops a file deleted in the index from the build # in 341 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 484 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 257 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 382 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 230 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 161 ms
ok 11 an absent doc is built from the starter # in 119 ms
ok 12 a doc with one marker stops the run and is not written # in 128 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 127 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 117 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 112 ms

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
[graphify watch] Incremental: re-extracting 1 of 578 scanned files that changed since the last build.
  AST cache: 0/1 files served from cache (0%); 1 to extract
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
[graph] docs/capabilities.md matches a rebuild at 3875416bd.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 3093 of 13155 lines (254 KB of 974 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
