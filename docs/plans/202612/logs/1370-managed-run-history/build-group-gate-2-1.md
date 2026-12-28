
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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 209772ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1357ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 2495ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1407ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 3251ms
     ✓ continues only the explicitly recorded target through the public merge command 2274ms
     ✓ fetches the unseen feature head before classifying the base 1568ms
     ✓ fast forwards the feature before either base path is chosen 3183ms
     ✓ merges divergent feature tips without rebasing either side 1904ms
     ✓ continues the feature merge before starting a dev merge 3174ms
     ✓ publishes local code with a CI running head before bookkeeping 3719ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 4501ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3071ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2099ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1524ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2589ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1457ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1810ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 2636ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1812ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1977ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1232ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1343ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 691ms
     ✓ Path B once dev moved; --head checks a given commit 1196ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1126ms
     ✓ --merge-docs merges dev when docs/ is behind 1452ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1400ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2151ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2173ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1907ms
     ✓ --merge-docs skips an empty bkit:generate script 1624ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1395ms
     ✓ --merge-docs never merges on dev itself 1365ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1756ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1756ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1724ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1759ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 987ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2174ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1665ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2427ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1727ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2080ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2680ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 2193ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2423ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1624ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 816ms
     ✓ exits 10 when the fetch fails 708ms
     ✓ refuses --merge-docs with --head, and an unknown --head 720ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1846ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1632ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1518ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1500ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1535ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1615ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 821ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 677ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4443ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1332ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1431ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1617ms
     ✓ a failed install stops ship (16) 1371ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1362ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1282ms
     ✓ exits 10 when the fetch fails 899ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 657ms
     ✓ preserves unlanded file type changes in the shared landed comparison 748ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1590ms
     ✓ names only the file whose branch version never reached dev 1600ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1334ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1675ms
     ✓ a path under a directory named : that dev never touched is not reported landed 618ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 502ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 755ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 3432ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 3247ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 3054ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2969ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 5559ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6606ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1234ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1203ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1453ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2582ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2739ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1804ms
     ✓ uses tree entry equivalence for design and plan land cleanup 8081ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2617ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3283ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2390ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2007ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1085ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4249ms
     ✓ land removes the worktree when only the copied .env is untracked 3407ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 2824ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 3117ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 4377ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 3235ms
     ✓ landPr refuses a main-based PR without retrying 794ms
     ✓ landPr refuses when the PR base is unknown 822ms
     ✓ PR not open (closed): stops (17) at once, no retry 1150ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 236287ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 325ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1129ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 474ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 605ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 478ms
       ✓ workflows start writes a session row with platform unknown when no host is found 490ms
       ✓ a run resumed in another host gets a second session row naming that host 773ms
     ✓ opens the next run after a finished one, and after another workflow's run 364ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 332ms
     ✓ design / plan / build / debug book in the current worktree 330ms
     ✓ --lock-held checks the lock is ours 327ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 500ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 587ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 764ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 671ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 694ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 703ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 568ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1722ms
     ✓ --flush with nothing to record commits and pushes nothing 967ms
     ✓ --flush carries the named worktree's logs into the dev commit 1712ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1956ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2345ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2105ms
     ✓ closePr titles the PR by the record it carries 2144ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14566ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3742ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4304ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3053ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2948ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3120ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3167ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3727ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4753ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14977ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3525ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3457ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4313ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3056ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2948ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3343ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3329ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3691ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2989ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3090ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3095ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4283ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4538ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4663ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3050ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2695ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4065ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2549ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3086ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 890ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 638ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 818ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 869ms
       ✓ --ref, no push → route stop, no message 497ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 513ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2228ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2619ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2157ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2342ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1897ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1911ms
     ✓ --push on dev never carries a row whose references name another feature 1990ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1835ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3960ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2227ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1063ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5380ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 369ms
     ✓ names the branch, not the remote-tracking ref, in each URL 420ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 826ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 405ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 359ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 330ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1524ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 412ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1398ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 586ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 603ms
     ✓ a second run's record does not let this FID's close commit 552ms
     ✓ record is present after workflows close and before the push 1349ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2401ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2425ms
       ✓ a run closed by workflow-failed keeps no parked copy 2417ms
       ✓ a run closed by workflow-done keeps no parked copy 2552ms
       ✓ a FAILED run gets no row 2441ms
       ✓ a DONE run gets no row 2557ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2329ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 637ms
     ✓ --plan is appended when the file exists and skipped when it does not 316ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 583ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 448ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1061ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 993ms
     ✓ puts each --line after the summary, in flag order 874ms
     ✓ --summary prints the file and keeps a copy in --outbox 917ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1015ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 434ms
     ✓ a resumed start with another session keeps the run's first link 640ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 424ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1655ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 661ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1372ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 624ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1785ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 477ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 373ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 639ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 490ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 548ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 681ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 301ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 275333ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 1860ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 14698ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 1137ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 969ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 820ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1130ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1299ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2279ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 935ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 759ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 429ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 735ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 740ms
     ✓ design installs dependencies like build and debug 725ms
     ✓ plan installs dependencies like build and debug 759ms
     ✓ design stops on a failed install (5) 744ms
     ✓ plan stops on a failed install (5) 726ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 728ms
     ✓ tracks origin/feat/{fid} when only the remote has it 921ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 719ms
     ✓ reports a package manager that could not run (127) apart from a failed install 834ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 1901ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 3473ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3450ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2645ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 2935ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 2947ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4269ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3454ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2395ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2747ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2560ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2451ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3678ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3630ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3012ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3516ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3298ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3546ms
     ✓ build: a leftover in a path with a space is set aside 3739ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 2905ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 2655ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 3147ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 3254ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 3063ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 3259ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 3584ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 2475ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 2383ms
     ✓ build: restoring a file over a fully saved directory succeeds 2612ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2253ms
     ✓ build: saves an ignored submodule commit alone 3724ms
     ✓ build: saves an ignored submodule commit beside a source edit 4248ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 4722ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3391ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 3345ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1865ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1763ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 2106ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 2432ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 3016ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 2373ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 2372ms
     ✓ build: honors a stable excludes file with different case in the config 2434ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1649ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 2366ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 2254ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 2415ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 2025ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 2169ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 4317ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 2240ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 2429ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 2174ms
     ✓ build: a submodule with a changed commit survives resume 4081ms
     ✓ build: a submodule with an inner edit survives resume 3515ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 2842ms
     ✓ build: a staged edit outside the record never rides into the carry commit 3044ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 2884ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 3144ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 3170ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 654ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 2585ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 2601ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 2510ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 3000ms
     ✓ commits leftovers when a copy entry points outside the checkout 2709ms
     ✓ never commits the entries setup copies in from the main checkout 2613ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 2579ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 1610ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 1578ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 1641ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 1480ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 1684ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 1622ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1776ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 2075ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 2852ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1046ms
     ✓ leaves a clean worktree's history alone 2083ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 2359ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 2866ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 3190ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 3351ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 3218ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 2874ms
     ✓ does not mark a resumed worktree it did not create 1148ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1036ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 886ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 437ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 383ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 357ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 579ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1024ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1609ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 991ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 342398ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 1007ms
     ✓ install --claude does not write Serena or graphify examples 1159ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 752ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 708ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 790ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 832ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 2690ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 2689ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 2709ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 4510ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 4830ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 4743ms
     ✓ malformed .mcp.json fails install instead of being overwritten 858ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 4260ms
     ✓ an adopted copy of every template survives upgrade and check 4709ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 4577ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 4993ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 2048ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 8455ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 5452ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 3546ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 5234ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 7668ms
     ✓ upgrade moves a 5.1.0 Antigravity hooks.json onto the current matchers (guardrails gates view_file) 5082ms
     ✓ upgrade seeds missing bkit:gate:* names, so check stays clean (#489) 5261ms
     ✓ slop plugin migration upgrades old bytes, stays idempotent, and preserves customization 8556ms
     ✓ branded script migration is idempotent and dry-run writes nothing 7663ms
     ✓ copy-and-own migration second upgrade logs no branded line for the hook and CI file 5081ms
     ✓ a dry-run hook and CI token migration writes nothing 3001ms
     ✓ a second template-file migration and a dry run leave scripts/ci and the hooks unchanged 6968ms
     ✓ a second check-name migration writes nothing 6216ms
     ✓ a dry-run check-name migration writes and moves nothing 2482ms
     ✓ a second Vale migration and a dry run write nothing 6706ms
   ✓ #281 Task 3 — upgrade re-renders all installed provider blocks (1)
     ✓ upgrade reconverges ALL provider blocks — openrouter (active) + ollama (secondary) 4575ms
   ✓ #281 AC — bkit check exits 0 with multiple providers installed (1)
     ✓ bkit check exits 0 after installing two providers (openrouter + ollama) 3913ms
   ✓ #422 — gateguard markered-text upgrade round-trip (site-9 regression) (1)
     ✓ install, tamper outside the block AND stale the block content, upgrade: outside survives, block is refreshed 4509ms
   ✓ upgrade-render (11)
     ✓ #251 — bkit upgrade re-renders agents/commands + .bkit docs (6)
       ✓ restores tampered agents + docs and refreshes the prompts.md block while preserving consumer overrides 3862ms
       ✓ dead override reported: upgrade names an override row for an agent bkit no longer ships, exit 0 3480ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for github (no raw @@…@@ leak, #245) 2836ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for linear (no raw @@…@@ leak, #245) 2900ms
       ✓ upgrade renders opencode.json with provider/tracker sentinels resolved for jira (no raw @@…@@ leak, #245) 2944ms
       ✓ opencode-go gateway: install records the manifest provider; upgrade re-renders the opencode-go block (no ollama fallback) 2682ms
     ✓ #459 — bkit upgrade keeps bkit's recorded hash for a consumer-edited whole-file (3)
       ✓ a no-op upgrade does not re-record a hand-edited canonical file as bkit's content 2606ms
       ✓ re-records the hash of .bkit/allowlist.json when upgrade regenerates it, so uninstall still deletes it 3386ms
       ✓ upgrade moves a recorded .cursor/allowlist.json to .bkit/allowlist.json 4611ms
     ✓ advisories — check and upgrade report what install reports (2)
       ✓ surfaces test-file-script-missing on check, and upgrade rewrites .bkit/advisories.md 4665ms
       ✓ a dry-run upgrade leaves .bkit/advisories.md alone 2211ms
   ✓ Scenario: bkit upgrade --to self-bump dry-run (#1) (5)
     ✓ previews the bump (pnpm add + re-render) and exits 0 without mutating 566ms
     ✓ bumps when --to names the installed version but package.json pins a file: tarball 644ms
     ✓ passes -w when the consumer is a pnpm workspace root 650ms
     ✓ starts the package runner for the install and the re-exec 861ms
     ✓ rejects --to=<version> with --latest (mutually exclusive) at exit 1 732ms
   ✓ #715 — upgrade retires a 5.2.4 .bkit/lite.md (1)
     ✓ upgrade from a 5.2.4 lite.md keeps the consumer section 4611ms
   ✓ #864 — upgrade migrates legacy project document ownership (4)
     ✓ leaves project docs, the index and the version file unchanged when upgrade runs twice 5196ms
     ✓ migrates legacy ownership without changing project text or core ownership 6454ms
     ✓ preserves ambiguous legacy markers and reports cleanup without blocking check 4734ms
     ✓ previews project document migration without mutating the checkout 2794ms
   ✓ #892 — upgrade replaces the old sample config names (1)
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1419ms
     ✓ finishes validated CI evidence rounds without local clamp records 488ms
     ✓ finishes a CI round only with its own failed job count 667ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 384ms
     ✓ done --group writes group on the row 306ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 457ms
     ✓ carries extra fields, parsed as JSON when they are JSON 301ms
     ✓ reports a failed commit with exit 8 without writing the row 554ms
     ✓ a failed commit leaves no row staged in the index 303ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 553ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 447ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 573ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 579ms
   ✓ bkit steps gate (8)
     ✓ --ref reads the status file as committed on that ref, not from disk 317ms
     ✓ --ref exits 3 when the ref does not carry the status file 340ms
     ✓ fails when the row's verdict differs from the artifact's 307ms
     ✓ fails when the row does not list the artifact, or carries another attempt 326ms
     ✓ fails on a missing artifact 304ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 311ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 415ms
   ✓ bkit steps finish (34)
     ✓ build-install-skills finish keeps the pinned Newly Installed bullets an earlier run committed 648ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ keeps derived text out of comment bodies and commit descriptions 498ms
     ✓ a true | false header field is true when any agent sets it true 321ms
     ✓ finishes debug-failure-remediate without a Strategy header 315ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 386ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 476ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 691ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1183ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 914ms
     ✓ --post needs --number; without --post there is no tracker key 544ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 307ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 702ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 507ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 828ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 2468ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 1858ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 5381ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 358ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 830ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 927ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 397ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 350ms
     ✓ does not count a Fixable line inside a code fence under the verify gaps log 303ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ never counts the gap-count line Gap count: 1 (one root cause across TASK 6, TASK 7 and TASK 8), however it ends 315ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 1110ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 2776ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 13997ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 17791ms
     ✓ steps finish bounds generation and records timeout without committing 1368ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1446ms
     ✓ the gaps-remediate and holistic steps build the output too 2477ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 876ms
     ✓ a step that is not a code step never runs bkit:generate 777ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 2234ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 2157ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 2376ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 461ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1049ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1542ms
     ✓ --commit=none does not run bkit:generate 465ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1206ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1002ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1303ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 967ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1305ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1035ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 921ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 915ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1944ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 512ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 753ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 765ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1509ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1587ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1099ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 803ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1069ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 703ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 336ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 631ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 462ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 346ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 333ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 3715ms
     ✓ keeps a queue-only contender from changing another gate's evidence 3731ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3806ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 6563ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 4114ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1694ms
     ✓ uses tested on a local formal row with no source discriminator 3916ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 5244ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 7652ms
     ✓ diagnostic comparison runs each unchanged failed file once 2245ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1950ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 894ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1445ms
     ✓ cannot verify a comparison when the runner edits the tracked source 2187ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 3277ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1738ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 6418ms
     ✓ does not attribute a later report generation to the original suite 3567ms
     ✓ compares distinct classes in one file with one runner invocation 3261ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 7487ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2091ms
     ✓ keeps gate generations separate across resume and reused log retries 4776ms
     ✓ recognizes passing reports and custom logs by captured provenance 3184ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1014ms
     ✓ a failing file absent at the base commit is the branch's 641ms
     ✓ an undeclared bkit:test:file reads unknown 577ms
     ✓ a failed base install reads unknown and removes the worktree 776ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 902ms
     ✓ copies the worktreeCopy entries into the base checkout 1054ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 5434ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1043ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 877ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 976ms
     ✓ the base test run does not inherit the hooks-off git config 1046ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 3942ms
     ✓ vitest — with no report path the test file is left as it was 1980ms
     ✓ a run naming files of two kinds is refused as a usage error 818ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1239ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1328ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 783ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 795ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31080ms
 ✓ .bkit/core/engine/commands/workflow/review.integration.test.ts (59 tests) 173459ms
   ✓ disabled candidate evidence selection (6)
> [bkit] TRUNCATED HERE — 68 lines omitted. Dropped content was NOT read.
     ✓ plan-review round-1 findings survive round-2 overwrite via reviewFindings and review open artifact 3056ms
     ✓ design-review possible CRITICAL check with design-spike.md evidence renders rejected reason in open artifact 2440ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 811ms
   ✓ bkit worktrees setup — resume guard (6)
     ✓ fails with a fetch error when there is no origin to rebase onto 482ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 466ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 723ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1210ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 446ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 1831ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 644ms
> [bkit] TRUNCATED HERE — 20 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 138887ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2145ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 432ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 708ms
     ✓ writes no row when status.jsonl does not exist 378ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 362ms
     ✓ aborts a rebase only when one is in progress 779ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 777ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 615ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 755ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 925ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 591ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 759ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 554ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1299ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 414ms
     ✓ --max-exceeded says a handover is due without any sentinel 356ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 338ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 334ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 411ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 322ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 306ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 301ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 360ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 302ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1492ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1575ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 756ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 701ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 710ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 756ms
     ✓ skips an error file in the log folder that is a directory 692ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 693ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 736ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 807ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 313ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 348ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 813ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 364ms
     ✓ bkit workflows fail treats an empty --next-step as absent 301ms
     ✓ a debug run in SOAK mode always needs a handover 594ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1189ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1282ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6811ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 991ms
       ✓ counts subagents of an earlier chat the run's session rows name 795ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1662ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 976ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1714ms
       ✓ records no context block, and still closes, outside a Claude Code session 782ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 740ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1318ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 780ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 865ms
     ✓ records ending held and publish false on the workflow-done row 834ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 622ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 728ms
     ✓ an unwritable stats path is logged and never fails the close 670ms
     ✓ appends the completeness row before the workflow-done row 824ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 753ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 902ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1231ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 759ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 727ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1555ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 580ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 663ms
     ✓ --number without --outbox is a usage error 645ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2742ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 5218ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2794ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1981ms
     ✓ a close that landed releases the lock 2733ms
     ✓ removes the worktree before it releases the lock 3072ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 489ms
     ✓ refuses a code conflict and aborts the rebase on the spot 536ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 739ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 486ms
     ✓ produces byte-identical output to merge=union 1158ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 708ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 933ms
     ✓ refuses a lockfile whose regenerate command fails 594ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 925ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 946ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 562ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 619ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 825ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1041ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 541ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 567ms
       ✓ runs (0) with the landed path count once dev moved 1063ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 483ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 686ms
         ✓ compares with origin/dev when local dev is behind it 1168ms
         ✓ names the ref it skipped on when local dev and origin/dev match 513ms
         ✓ errors (2) when --against is given as well 488ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1043ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1802ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2328ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 614ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 795ms
     ✓ --mode=abort pushes when the branch has no open PR 780ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 664ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 559ms
     ✓ --open-pr carries the MCP answer and skips gh 743ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1238ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1337ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2880ms
     ✓ skip-ci HEAD on the replay is refused 827ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2082ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 859ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1292ms
     ✓ a fetch that fails exits 10 524ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 701ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 630ms
     ✓ scan-diff attributes deletion to its old test ins… 708ms
     ✓ scan-diff consumes each moved assertion once and … 682ms
     ✓ scan-diff does not match identical assertions fro… 692ms
     ✓ scan-diff does not match the same leaf test name … 700ms
     ✓ scan-diff does not match a same-named test with d… 699ms
     ✓ scan-diff does not match a same-named test with c… 736ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 715ms
     ✓ --paths with no match exits 1 627ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 503ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 939ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1168ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 717ms
     ✓ scan-diff ignores a removed comment in a test file 699ms
     ✓ scan-diff ignores an assertion moved within the file 671ms
     ✓ scan-diff still reports a removed assertion 698ms
     ✓ scan-diff reports an assertion re-added only outside the test file 619ms
     ✓ scan-diff finds an added pytest mark skip 711ms
     ✓ scan-diff finds an added unittest skip 689ms
     ✓ scan-diff finds an added bare skip call 683ms
     ✓ scan-diff ignores a quoted skip in a documentation file 667ms
     ✓ scan-diff ignores a marker literal in a non-test source file 733ms
     ✓ scan-diff ignores an assertion whose expectation changed 662ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 681ms
     ✓ scan-diff reports a deleted test file 659ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 497ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 701ms
     ✓ reports undeclared and runs nothing with an empty script 715ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 845ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1038ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 655ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 1332ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 615ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 665ms
     ✓ explicit `bkit help` prints the same usage and exits 0 618ms
     ✓ `bkit check --claude` (stray module flag) errors 660ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 731ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 1896ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 1626ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1007ms
     ✓ a CI selection keeps the failed job names, capstone left out 578ms
     ✓ filters branch and PR discovery by configured workflow and exact head 589ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1558ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1583ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1400ms
     ✓ checks the named repository base and fails closed on missing evidence 515ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 356ms
     ✓ rejects MCP green runs from another workflow at the same head 318ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 444ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 609ms
     ✓ a failed re-trigger push names the cause in the log 380ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 889ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1404ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 636ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 417ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 567ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 569ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 775ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 836ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 848ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 821ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 538ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 555ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1789ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 307ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 339ms
     ✓ debug: a failure test run is a failed run 306ms
     ✓ debug: a timed_out test run is a failed run 314ms
     ✓ debug: a startup_failure test run is a failed run 305ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 335ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 535ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 346ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 603ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 405ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 411ms
     ✓ --file and --step go together 300ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2364ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 584ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 508ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 510ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 603ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 652ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 590ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 575ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 329ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 479ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 418ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 455ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 404ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 426ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 352ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 501ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 605ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 773ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3916ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1523ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 319ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 471ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 425ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 347ms
   ✓ bkit tests run --artifact (5)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 349ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1050ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 424ms
     ✓ numbers runs within the workflow's active run and per step 1246ms
     ✓ tests run --file records the tested snapshot on its test-run row 525ms
     ✓ a FAIL test-run row records each failing case as file and name 440ms
     ✓ a PASS test-run row records no failed tests 1239ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 397ms
     ✓ preserves the formal result when local evidence capture is unavailable 1274ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1040ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 871ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1416ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 959ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 561ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 575ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 634ms
     ✓ a deleted file that no file mentions passes and the log says so 454ms
     ✓ a failed importer search runs the whole check 687ms
     ✓ --changed-since=feature-base starts at the feature's start commit 750ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 529ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 435ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 447ms
     ✓ a failing required push gate leaves the failed marker 415ms
     ✓ uncommitted code blocks the receipt until it is committed 706ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 494ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 400ms
     ✓ a planned test absent from a loaded report is a missing gap 451ms
     ✓ a file that fails to load is a red of kind red-not-loaded 499ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 422ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 379ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 607ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 302ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 652ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 379ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 1116ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1113ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 516ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 543ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 722ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 842ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 737ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 694ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 552ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 987ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 622ms
     ✓ green: lists each gap kind, with the runner output 620ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 919ms
       ✓ green keeps an excepted existing test that fails as not-green 361ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 486ms
       ✓ green clears an exception-only task from a human commit 368ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 824ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 786ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 508ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 528ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1460ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 526ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 528ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 498ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 495ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 332ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 310ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 485ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 381ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 396ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 673ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 360ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 453ms
stdout | .bkit/core/engine/install/modules/index.integration.test.ts > installed disabled candidate lifecycle > disabled candidate lifecycle survives all five host renders
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 317 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (30 tests) 46524ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 505ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 899ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 720ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 3080ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 778ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 1346ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 3297ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 2389ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 2484ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 7752ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 6500ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 1809ms
   ✓ post-fix progress includes intermediate commits since the preceding step 6152ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 3234ms
   ✓ only tests pause early on stuck or worse progress 2800ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 912ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1871ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1860ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1435ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1494ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1578ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 840ms
     ✓ runs the full gate for replayed debug code 1125ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1612ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1307ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1411ms
     ✓ a push that fails without a server answer is returned once, never retried 1105ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1781ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1014ms
     ✓ lands from a clone whose fetch refspec omits dev 1426ms
     ✓ build throwing stops the landing and removes the throwaway checkout 307ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 57742ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 520ms
     ✓ names each net-new and worsened finding in the log and the JSON 500ms
     ✓ fails on a net score rise with no net count change 456ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 422ms
     ✓ treats a net score at or below 0.001 as float noise 419ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 504ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 507ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 408ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 496ms
     ✓ exits 4 on a dropped net field instead of silently passing 492ms
     ✓ exits 4 on no summary instead of silently passing 462ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6149ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1593ms
     ✓ a genuinely new finding fails the gate 934ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1081ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1037ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 356ms
     ✓ exits 1 naming the files outside, whatever the commit message says 342ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 722ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 475ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 382ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 42215ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 2751ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 2540ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 388ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 367ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 343ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 2821ms
     ✓ does not fall back through a malformed later success receipt 1608ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 832ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 973ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 996ms
     ✓ a gate that has not finished leaves no failed receipt 712ms
     ✓ the restore step leaves another worktree's .failed file alone 705ms
     ✓ a pending attempt whose process is gone is not treated as running 2432ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2230ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 567ms
     ✓ does not record a committed tree 890ms
     ✓ records no proof for a failed gate or lighter gate 917ms
     ✓ requires integration proof when integration is declared 1196ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 1973ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ passes opts.env only to the gate child process without mutating process.env 1160ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 49912ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1353ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 3891ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 3919ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 1023ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 1943ms
     ✓ a third run moves run 2's files into build-run-2 996ms
     ✓ a name clash in build-run-n fails the start and moves nothing 820ms
     ✓ context brief --next returns group 1 after the move 1633ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 9 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4945ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2940ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1211ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1538ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1292ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2743ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1442ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1378ms
> [bkit] TRUNCATED HERE — 81 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 696ms
     ✓ counts files committed since --base 556ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 750ms
     ✓ runs nothing and exits 0 when no file changed 424ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 430ms
> [bkit] TRUNCATED HERE — 82 lines omitted. Dropped content was NOT read.
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 415ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 305ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 605ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 407ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 2642ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 433ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 386ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 637ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 359ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 373ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 614ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2206ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 625ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ github: the blocked-by block in the body, each issue's state 385ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 15696ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 4866ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 4298ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 769ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (115 tests) 11869ms
   ✓ orthogonal workflow queues (4)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 418ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1332ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 384ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (139 tests) 15412ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 604ms
     ✓ writes zero files (purely read-only — write-set assertion) 560ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 566ms
     ✓ reports opencode as absent when .opencode/ does not exist 754ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 391ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1350ms
     ✓ runGit names ENOBUFS when output passes the limit 876ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 835ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 326ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 642ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 8569ms
   ✓ workflow progress command wiring (12)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 534ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 973ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 372ms
     ✓ challenge gate without --base sizes only the branch's own lines 432ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 373ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 369ms
   ✓ bkit locks release (7)
     ✓ locks release removes the FID shared-checkout record 383ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 685ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 1906ms
     ✓ a refused dev push is logged, never fails the close 2194ms
     ✓ an unreachable remote is logged, never fails the close 669ms
 ✓ .bkit/core/engine/commands/comply.integration.test.ts (11 tests) 6710ms
   ✓ compliance grader — git-diff boundary (no-mirror-edit) (5)
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 655ms
     ✓ passes every rule on a clean head 322ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 382ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2238ms
   ✓ bkit guard retries (7)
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
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 323ms
     ✓ finishes validated CI evidence rounds without local clamp records 538ms
     ✓ finishes a CI round only with its own failed job count 714ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 327ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ done --group writes group on the row 339ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 642ms
     ✓ reports a failed commit with exit 8 without writing the row 538ms
     ✓ a failed commit leaves no row staged in the index 383ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 574ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 393ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 836ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 418ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 619ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 366ms
     ✓ --ref reads the status file as committed on that ref, not from disk 477ms
     ✓ --ref exits 3 when the ref does not carry the status file 421ms
     ✓ fails on a placeholder left in the artifact 414ms
     ✓ fails when the row's verdict differs from the artifact's 458ms
     ✓ fails when the row does not list the artifact, or carries another attempt 349ms
     ✓ fails on a missing artifact 417ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 407ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 504ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 367ms
   ✓ bkit steps finish (34)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 350ms
       ✓ a missing --derived-artifact is skipped and not recorded 361ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 349ms
     ✓ a true | false header field is true when any agent sets it true 473ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 323ms
     ✓ finishes debug-failure-remediate without a Strategy header 503ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 980ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 638ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 996ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1660ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1613ms
     ✓ --post needs --number; without --post there is no tracker key 716ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 618ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 786ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 532ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 321ms
     ✓ --attempt-of checks the row carries the derived counter 368ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 1046ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 3073ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 2238ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 6216ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 481ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1022ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 844ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 409ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 949ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 1505ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 6854ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 8455ms
     ✓ steps finish bounds generation and records timeout without committing 1300ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1314ms
     ✓ the gaps-remediate and holistic steps build the output too 2188ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 595ms
     ✓ a step that is not a code step never runs bkit:generate 612ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 1790ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 1790ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 2014ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 596ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1208ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1307ms
     ✓ --commit=none does not run bkit:generate 330ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 822ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 712ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 956ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 796ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 865ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 940ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1336ms
     ✓ refuses steps done for build-plan-tests in the build workflow 397ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 942ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 474ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 709ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 893ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1498ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 1795ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1061ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 648ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 951ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 632ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 592ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 520ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 338ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 350ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 314ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 404ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 351ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 536ms
> [bkit] TRUNCATED HERE — 29 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 623ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 395ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 467ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 649ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 586ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 594ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 431ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 452ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 538ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 575ms
     ✓ .husky/pre-push: a gate fails → no disk prune 505ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 468ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 416ms
     ✓ a stale register stops the push before any gate runs 444ms
     ✓ bkit check fails → the push stops before any gate runs 398ms
     ✓ the dependency audit runs before any gate, when its script is present 759ms
     ✓ no dependency-audit script → skipped, the gates still run 501ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 742ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 789ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 875ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 708ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 840ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 775ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 966ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 732ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ branch with no open PR → no check, push goes on 586ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 337ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 961ms
     ✓ a push that does not update the checked-out branch → no PR lookup, no check 336ms
     ✓ revert push of a branch with an open PR → no check 364ms
> [bkit] TRUNCATED HERE — 48 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 861ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 354ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 338ms
     ✓ untrusted .envrc still prints the direnv allow line 353ms
     ✓ no .envrc → no direnv call 603ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 1944ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1979ms
     ✓ base fetch fails → warns, gates run 2147ms
     ✓ dev push → no PR lookup 1590ms
     ✓ min push of a conflicting PR → blocked 2236ms
> [bkit] TRUNCATED HERE — 50 lines omitted. Dropped content was NOT read.
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 840ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 398ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2257ms
     ✓ --flush with nothing to record commits and pushes nothing 1106ms
     ✓ --flush carries the named worktree's logs into the dev commit 2560ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2693ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3252ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3239ms
     ✓ closePr titles the PR by the record it carries 3420ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17055ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5425ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6759ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3388ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2905ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2728ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2731ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2882ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4319ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14630ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3353ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3051ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 1717ms
     ✓ rejects --push with --flush, and --flush outside ship 335ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6128ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 330ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 656ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 351ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 327ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1349ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 372ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2114ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2054ms
       ✓ a run closed by workflow-failed keeps no parked copy 2173ms
       ✓ a run closed by workflow-done keeps no parked copy 2150ms
       ✓ a FAILED run gets no row 2137ms
       ✓ a DONE run gets no row 2205ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2057ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 540ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1354ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 678ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1258ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 541ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1517ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 478ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 320ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 553ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 471ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 576ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 658ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 756ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 3765ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1368ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 308ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 478ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ PASS is 0 failures with or without reports 437ms
   ✓ bkit tests run --artifact (5)
     ✓ copies the log to the artifact, trims the copy, keeps the log whole, and resets then records the clamp 424ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 355ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1073ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 350ms
     ✓ numbers runs within the workflow's active run and per step 1010ms
     ✓ tests run --file records the tested snapshot on its test-run row 444ms
     ✓ a FAIL test-run row records each failing case as file and name 435ms
     ✓ a PASS test-run row records no failed tests 995ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 443ms
     ✓ preserves the formal result when local evidence capture is unavailable 1316ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1143ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 878ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1375ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 886ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1463ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 663ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 714ms
     ✓ a deleted file that no file mentions passes and the log says so 606ms
     ✓ a failed importer search runs the whole check 855ms
     ✓ --changed-since=feature-base starts at the feature's start commit 823ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 764ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 471ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 531ms
     ✓ a failing required push gate leaves the failed marker 520ms
     ✓ uncommitted code blocks the receipt until it is committed 925ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 426ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 395ms
     ✓ a planned test absent from a loaded report is a missing gap 378ms
     ✓ a file that fails to load is a red of kind red-not-loaded 674ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 474ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 421ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 599ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 380ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 959ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 456ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 396ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 991ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 546ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 530ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 642ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1046ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1048ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1040ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 728ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1117ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 816ms
     ✓ green: lists each gap kind, with the runner output 892ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1400ms
       ✓ green accepts an honoured exception for a never-written test file 316ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 401ms
       ✓ green keeps an excepted existing test that fails as not-green 608ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 425ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 521ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 476ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 341ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 317ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1265ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 361ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 302ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 351ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 389ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 490ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 392ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 535ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 456ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 476ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 761ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 438ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 379ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 349ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 520ms
     ✓ refuses a code conflict and aborts the rebase on the spot 506ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 773ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 514ms
     ✓ produces byte-identical output to merge=union 1075ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 797ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 689ms
     ✓ refuses a lockfile whose regenerate command fails 595ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 997ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 980ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 592ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 678ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 771ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1075ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 596ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 500ms
       ✓ runs (0) with the landed path count once dev moved 869ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 431ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 660ms
         ✓ compares with origin/dev when local dev is behind it 934ms
         ✓ names the ref it skipped on when local dev and origin/dev match 478ms
         ✓ errors (2) when --against is given as well 430ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 993ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1540ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2082ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 518ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 745ms
     ✓ --mode=abort pushes when the branch has no open PR 769ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 618ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 495ms
     ✓ --open-pr carries the MCP answer and skips gh 687ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1196ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1174ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2581ms
     ✓ skip-ci HEAD on the replay is refused 1676ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2473ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1017ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1580ms
     ✓ a fetch that fails exits 10 822ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 896ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 899ms
     ✓ scan-diff attributes deletion to its old test ins… 678ms
     ✓ scan-diff consumes each moved assertion once and … 637ms
     ✓ scan-diff does not match identical assertions fro… 695ms
     ✓ scan-diff does not match the same leaf test name … 585ms
     ✓ scan-diff does not match a same-named test with d… 618ms
     ✓ scan-diff does not match a same-named test with c… 611ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 625ms
     ✓ --paths with no match exits 1 533ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 465ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 799ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 782ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 913ms
     ✓ scan-diff ignores a removed comment in a test file 982ms
     ✓ scan-diff ignores an assertion moved within the file 868ms
     ✓ scan-diff still reports a removed assertion 909ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1071ms
     ✓ scan-diff finds an added pytest mark skip 1021ms
     ✓ scan-diff finds an added unittest skip 853ms
     ✓ scan-diff finds an added bare skip call 1007ms
     ✓ scan-diff ignores a quoted skip in a documentation file 672ms
     ✓ scan-diff ignores a marker literal in a non-test source file 618ms
     ✓ scan-diff ignores an assertion whose expectation changed 568ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 594ms
     ✓ scan-diff reports a deleted test file 609ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 425ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 746ms
     ✓ reports undeclared and runs nothing with an empty script 808ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1114ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1318ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 905ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 6598ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 7813ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1724ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 8008ms
> [bkit] TRUNCATED HERE — 96 lines omitted. Dropped content was NOT read.
     ✓ resolved migration repeats with identical repository bytes 6713ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 148223ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2380ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 452ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 681ms
     ✓ writes no row when status.jsonl does not exist 385ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 371ms
     ✓ aborts a rebase only when one is in progress 839ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 814ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 650ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 687ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 872ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 591ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 725ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 550ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1389ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 475ms
     ✓ --max-exceeded says a handover is due without any sentinel 402ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 400ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 430ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 373ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 363ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 313ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 322ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 307ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 343ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1566ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1586ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 835ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 763ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 774ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 725ms
     ✓ skips an error file in the log folder that is a directory 738ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 811ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 726ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 778ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 302ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 337ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 304ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 652ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 325ms
     ✓ a debug run in SOAK mode always needs a handover 480ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1059ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1028ms
     ✓ workflows fail derives every closed-list cause and validates --cause 6237ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 732ms
       ✓ counts subagents of an earlier chat the run's session rows name 744ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1433ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 701ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1596ms
       ✓ records no context block, and still closes, outside a Claude Code session 790ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 616ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1068ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 760ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 733ms
     ✓ records ending held and publish false on the workflow-done row 700ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 672ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 698ms
     ✓ an unwritable stats path is logged and never fails the close 778ms
     ✓ appends the completeness row before the workflow-done row 930ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 808ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 648ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1138ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 796ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 892ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 2425ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1049ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 998ms
     ✓ --number without --outbox is a usage error 960ms
     ✓ --flush is ship only 365ms
   ✓ bkit workflows close --flush (ship) (13)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 6653ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 3958ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2091ms
     ✓ a close that landed releases the lock 2236ms
     ✓ removes the worktree before it releases the lock 2297ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 503ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 346ms
     ✓ staging failure: exit 4 and no commit is created, no false success 367ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 458ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 588ms
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 599ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 464ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 327ms
       ✓ real appended decision revisions reach only their run summary after resume 1491ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 68943ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 592ms
     ✓ names each net-new and worsened finding in the log and the JSON 325ms
     ✓ fails on a net score rise with no net count change 423ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 549ms
     ✓ treats a net score at or below 0.001 as float noise 542ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 544ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 329ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 653ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 619ms
     ✓ exits 4 on a dropped net field instead of silently passing 562ms
     ✓ exits 4 on no summary instead of silently passing 536ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 8727ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1610ms
     ✓ a genuinely new finding fails the gate 844ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 784ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 822ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 307ms
     ✓ exits 1 naming the files outside, whatever the commit message says 301ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 527ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 386ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 803ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 476ms
     ✓ base check all in adopt mode adds the merge sentence 300ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 345ms
     ✓ Try again is offered for every base verdict 1321ms
     ✓ base check prints how many failing tests are also red on base 404ms
   ✓ bkit decisions apply --by=worker (1)
     ✓ appends an assumed Accept row per question and leaves the decision file unchanged 322ms
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 444ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 730ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 677ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 506ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 375ms
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 821ms
     ✓ counts files committed since --base 447ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 620ms
     ✓ runs nothing and exits 0 when no file changed 389ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 390ms
> [bkit] TRUNCATED HERE — 791 lines omitted. Dropped content was NOT read.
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

 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (16 tests) 45674ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 723ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 893ms
     ✓ stops the step when the command crashed or was misused 534ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 3269ms
     ✓ ship gates on CI and merges the pinned head 6011ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (11)
     ✓ the build, debug and design lines end in summaries listing every choice 3897ms
     ✓ the comment body and the final message carry the same section 3221ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 4110ms
     ✓ session ship lists and defers an unreviewed plan without owner pause 3278ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 3879ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 1981ms
     ✓ a failed deferral keeps every item listed for the retry 3766ms
     ✓ the local landing deferral command runs as documented 3283ms
     ✓ CLI decision provenance survives persistence and resume 4506ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1854ms
     ✓ a status file written before the change still produces a summary 466ms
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 1653ms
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

 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (52 tests) 35161ms
   ✓ context › a linked worktree whose FID holds a workflow lock is workflow context 379ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 402ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8294ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 336ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8263ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 337ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 458ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 334ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 409ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 2135ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 658ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 533ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 327ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 471ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 443ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 868ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 800ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 926ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 355ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 661ms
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

 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (151 tests) 850ms
   ✓ buildSummary (46)
     ✓ plan and design summaries floor verdict below PASS when a rejected finding-check cites a modified evidence file or empty sha 415ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 1511ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 7598ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 668ms
     ✓ claude: agent-read file gets § All Agent-Read Files 399ms
     ✓ claude: files no agent reads get no authoring advisory 475ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 600ms
     ✓ cursor: agent-read file gets § All Agent-Read Files 378ms
     ✓ cursor: files no agent reads get no authoring advisory 448ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 642ms
     ✓ codex: agent-read file gets § All Agent-Read Files 399ms
     ✓ codex: files no agent reads get no authoring advisory 431ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 704ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 426ms
     ✓ opencode: files no agent reads get no authoring advisory 469ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1274ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (71 tests) 1228ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 485ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 453ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (32 tests) 226ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 516ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 412ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 399ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 278ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 220ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 143ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 36ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 412ms
(node:75753) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:75753) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 121ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 23ms

 Test Files  35 passed (35)
      Tests  4187 passed (4187)
   Start at  18:39:58
   Duration  466.68s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798446347835-92235-a313ca0f7403-auOxjp/reports/vitest-73624.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798446347835-92235-a313ca0f7403-auOxjp/reports/node-93688.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (134.538791ms)
✔ changed gate executes selected checks and propagates failures (1802.603666ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (477.7185ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (125.350833ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (93.158959ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (313.22575ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (172.904042ms)
✔ format skips a changed symlink instead of failing on it (1146.416ms)
✔ format still fails a changed regular file prettier would rewrite (1261.310833ms)
✔ passes the limit args to the node --test stage (1540.301708ms)
✔ a changed workflow or prompt file runs the text ceiling test (148091.213708ms)
✔ a changed or deleted rules master runs the text ceiling test (139.838792ms)
✔ a deleted tracked prompt file runs the text ceiling test (101.149083ms)
✔ a missing ceiling test file fails the named stage when a text path changed (86.348625ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (100.790417ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (101.199667ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (57.778583ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (1950.315ms)
✔ prose stage passes on a clean changed covered .md file (1617.752833ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (1220.019459ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (1409.895333ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (5048.237584ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (2458.612667ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (2357.924042ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (11.293959ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 172026.955167

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798446347835-92235-a313ca0f7403-auOxjp/reports/bats-Zxoiyn tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 794 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 918 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 481 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 502 ms
ok 5 refresh drops a file deleted in the index from the build # in 364 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 497 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 256 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 393 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 251 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 169 ms
ok 11 an absent doc is built from the starter # in 132 ms
ok 12 a doc with one marker stops the run and is not written # in 127 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 145 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 128 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 137 ms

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
[bkit-ci] added 1, resolved 0, worsened 0; net findings 1, net score 3.00
[bkit-ci] Net-new / worsened findings:
[bkit-ci]   added     .bkit/core/engine/commands/workflow/decisions.ts:374  defensive.error-obscuring  Found 1 error-obscuring catch block
[bkit-ci] FAIL — change adds/worsens slop on net.
[bkit-ci] - ONLY fix net-new, NEVER the baseline. New lines matching existing patterns are consistent, NOT slop.
[bkit-ci] - Type-suppression (any casts, double casts through unknown, @ts-* directives): Assert real type, else Record<string, unknown>, NEVER any; suppress only with written reason.
[bkit-ci] - Structure/defensive (over-fragmentation, pass-through-wrapper, empty-catch, ...): Fix in place; NEVER delete/move/merge files or rewire callers to satisfy — refactors are separate decisions, NOT lint side effects.
[bkit-ci] Inspect: slop-scan delta --base <base-worktree> --head .
passed: false
skipped: null
baseRef: a566e153228e980cd3bb900d7fca39fb8d6dd9b1
base: a566e153228e980cd3bb900d7fca39fb8d6dd9b1
added: 1
resolved: 0
worsened: 0
netFindingCount: 1
netScore: 3
findings:

<!-- prettier-ignore -->
| status | path | line | ruleId | message |
| --- | --- | --- | --- | --- |
| added | .bkit/core/engine/commands/workflow/decisions.ts | 374 | defensive.error-obscuring | Found 1 error-obscuring catch block |
 ELIFECYCLE  Command failed with exit code 1.

[bkit:gate:changed] graph: pnpm bkit:graph:check

> @cbartens/bkit@6.3.0 bkit:graph:check /Users/christian/Documents/GitHub/bkit/.worktrees/1370-managed-run-history
> bash scripts/graphify/bkit-graphify.sh check

Updating code graph in . (no LLM needed)...
[graphify watch] 46 file(s) not classified (no supported extension or shebang), skipped: .env.example, .git, .gitattributes, .gitignore, .graphifyignore, .npmignore (+40 more)
[graphify watch] Incremental: re-extracting 7 of 578 scanned files that changed since the last build.
  AST cache: 0/7 files served from cache (0%); 7 to extract
[graphify watch] community set changed since labeling (301 saved labels, 301 communities now; renamed 70 community(ies) by their hub). Run `graphify label` to refresh names with the LLM.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10072 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 301 community nodes, 1630 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10072 nodes, 27576 edges, 301 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27577 links total)
Loading existing graph...
Graph: 10072 nodes, 27576 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 301 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at 58d20b7ce.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] failed: slop
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] 1 over-long line was shortened; it says so inline.
> [bkit] TRUNCATED — kept 3195 of 13551 lines (263 KB of 1009 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
