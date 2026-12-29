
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

 ✓ .bkit/core/engine/commands/workflow/branches-sync.test.ts (102 tests) 358174ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 3664ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 5776ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 3022ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 6437ms
     ✓ continues only the explicitly recorded target through the public merge command 4280ms
     ✓ fetches the unseen feature head before classifying the base 2844ms
     ✓ fast forwards the feature before either base path is chosen 6727ms
     ✓ merges divergent feature tips without rebasing either side 3831ms
     ✓ continues the feature merge before starting a dev merge 5884ms
     ✓ publishes local code with a CI running head before bookkeeping 7058ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 10180ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4917ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3020ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 2531ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4520ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2417ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2888ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4762ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 3055ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2869ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1595ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1667ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 859ms
     ✓ Path B once dev moved; --head checks a given commit 1422ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1294ms
     ✓ --merge-docs merges dev when docs/ is behind 1727ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1743ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2834ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2907ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 3917ms
     ✓ --merge-docs skips an empty bkit:generate script 3084ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 4499ms
     ✓ --merge-docs never merges on dev itself 3387ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 2762ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 2734ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 2597ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 2612ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1299ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 3156ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 3567ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 4545ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 3151ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 3868ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4831ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 3133ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2948ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 2273ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1255ms
     ✓ exits 10 when the fetch fails 1104ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1243ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 3508ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2558ms
     ✓ sync writes --sentinel under a linked folder inside the repository 2516ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2509ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2445ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 2441ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 1446ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 1174ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 7111ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1865ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1837ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2557ms
     ✓ a failed install stops ship (16) 2199ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 2104ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1932ms
     ✓ exits 10 when the fetch fails 1466ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 1199ms
     ✓ preserves unlanded file type changes in the shared landed comparison 1134ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 2125ms
     ✓ names only the file whose branch version never reached dev 2277ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 2470ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 2713ms
     ✓ a path under a directory named : that dev never touched is not reported landed 1276ms
   ✓ branches land (29)
     ✓ refuses a workflow other than design or plan 832ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 1250ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 5364ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 5525ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 5013ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 4240ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 7887ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 9941ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 1573ms
     ✓ local: names unpushed dev as the cause when the branch carries it 2240ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 2141ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 4547ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 4974ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 2719ms
     ✓ uses tree entry equivalence for design and plan land cleanup 14977ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 5718ms
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 5010ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 3839ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3184ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1993ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 7455ms
     ✓ land removes the worktree when only the copied .env is untracked 7012ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 5563ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 6789ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 6846ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 5747ms
     ✓ landPr refuses a main-based PR without retrying 1195ms
     ✓ landPr refuses when the PR base is unknown 1196ms
     ✓ PR not open (closed): stops (17) at once, no retry 1830ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (176 tests) 401264ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 920ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 3064ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 850ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 1139ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 670ms
     ✓ writes no limits for a workflow with no ask point 669ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 522ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 637ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 1090ms
       ✓ a new run in the same chat gets its own session row 601ms
       ✓ names the host with no session field when the host sets no chat-id variable 546ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 797ms
       ✓ workflows start writes a session row with platform unknown when no host is found 880ms
       ✓ a run resumed in another host gets a second session row naming that host 1238ms
     ✓ opens the next run after a finished one, and after another workflow's run 540ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 705ms
     ✓ design / plan / build / debug book in the current worktree 630ms
     ✓ refuses when the lock is live, writing no row 423ms
     ✓ --lock-held checks the lock is ours 650ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 599ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 1002ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 647ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 583ms
     ✓ an OPEN decision of an earlier run never resurfaces 648ms
     ✓ an OPEN decision mid-build prints its header fields 584ms
     ✓ openDecision carries the Gate header 486ms
     ✓ openDecision carries the Source changed header 404ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 392ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 990ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 497ms
     ✓ openDecision gate is null without the header 520ms
     ✓ openDecision gate ignores a Gate line below the header 404ms
     ✓ reads Test attempt from a tests pause 463ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1292ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 1512ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1582ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1459ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1145ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 620ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 418ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3396ms
     ✓ --flush with nothing to record commits and pushes nothing 1732ms
     ✓ --flush carries the named worktree's logs into the dev commit 3225ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3680ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 4510ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 4946ms
     ✓ closePr titles the PR by the record it carries 4346ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17189ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 5415ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6877ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3824ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3009ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3235ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3755ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4629ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 11614ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 19173ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 5320ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 5721ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 8517ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 4435ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4622ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 6469ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 5707ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 5451ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 4816ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 5088ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 4655ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 7565ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 6947ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 7418ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 5290ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 4660ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 6898ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3923ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4118ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1235ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1151ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1192ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1137ms
       ✓ --ref, no push → route stop, no message 745ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1247ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 3909ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 4594ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 3195ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 4093ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 3881ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3847ms
     ✓ --push on dev never carries a row whose references name another feature 3483ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 3051ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 6277ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 4026ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1840ms
     ✓ rejects --push with --flush, and --flush outside ship 471ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 10641ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 388ms
     ✓ exits 12 when there is no versioned draft 461ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 422ms
     ✓ stamps the anchor from the runtime-resolved base commit 492ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 499ms
     ✓ promote copies the plan only 346ms
     ✓ rejects a workflow other than design or plan 319ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 650ms
     ✓ names the branch, not the remote-tracking ref, in each URL 692ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1561ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 721ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 837ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 663ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2704ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 915ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 2349ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 1316ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 1193ms
     ✓ a second run's record does not let this FID's close commit 1497ms
     ✓ record is present after workflows close and before the push 2684ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4888ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4842ms
       ✓ a run closed by workflow-failed keeps no parked copy 5164ms
       ✓ a run closed by workflow-done keeps no parked copy 5120ms
       ✓ a FAILED run gets no row 4076ms
       ✓ a DONE run gets no row 4348ms
     ✓ failed handover from dev removes the record and keeps recorded paths 4052ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 466ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 596ms
     ✓ a run with no issue holds the prompt alone 468ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 1131ms
     ✓ --plan is appended when the file exists and skipped when it does not 702ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 1249ms
     ✓ a missing prompt file exits 13 505ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 678ms
     ✓ a grill file that was never appended is appended once, after a blank line 641ms
     ✓ a workflow with no grill file writes exactly the sections 579ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 2100ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1793ms
     ✓ puts each --line after the summary, in flag order 1747ms
     ✓ refuses --final-return without --summary-file 352ms
     ✓ --summary prints the file and keeps a copy in --outbox 1705ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1514ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 402ms
     ✓ a missing summary file exits 13 before anything is written 502ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 592ms
     ✓ a folder outside the outbox sessions folder is kept 602ms
     ✓ without --session-dir prints no sessionRemoved 647ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 1191ms
     ✓ a resumed start with another session keeps the run's first link 1205ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 722ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 3243ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1399ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 2695ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 1097ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 3522ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 980ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 716ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 1180ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 958ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 1256ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1566ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 501ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 481430ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 4883ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 30285ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 2063ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 1643ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 1471ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1798ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 2191ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 3949ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1613ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 1337ms
     ✓ reads package.json bkit.workflows.worktrees: copy list (files and folders) and install off 1471ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 1650ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 1503ms
     ✓ design installs dependencies like build and debug 1430ms
     ✓ plan installs dependencies like build and debug 1071ms
     ✓ design stops on a failed install (5) 1215ms
     ✓ plan stops on a failed install (5) 1049ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1121ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1212ms
     ✓ fails without minting when origin cannot be reached 452ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1092ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1112ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 3036ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 5751ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 5839ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 4929ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 4857ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3671ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 5192ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 4527ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2969ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 6181ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 8062ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 3942ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 5568ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 5142ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 5687ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 5951ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 6657ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 5003ms
     ✓ build: a leftover in a path with a space is set aside 4788ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 4579ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 4827ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 5756ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 5254ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 5092ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 5260ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 5200ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 4056ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 3841ms
     ✓ build: restoring a file over a fully saved directory succeeds 3783ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 3253ms
     ✓ build: saves an ignored submodule commit alone 6697ms
     ✓ build: saves an ignored submodule commit beside a source edit 6834ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 7858ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 4922ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 5580ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 2666ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 3100ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 3895ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 3673ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 4576ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 3998ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 4299ms
     ✓ build: honors a stable excludes file with different case in the config 4294ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 2581ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 4026ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 4599ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 5342ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 4981ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 3950ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 6982ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 4456ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 4463ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 4205ms
     ✓ build: a submodule with a changed commit survives resume 7087ms
     ✓ build: a submodule with an inner edit survives resume 6362ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4682ms
     ✓ build: a staged edit outside the record never rides into the carry commit 5672ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 5404ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 4223ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 5412ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 1160ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 4477ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 4781ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 4885ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 5749ms
     ✓ commits leftovers when a copy entry points outside the checkout 4680ms
     ✓ never commits the entries setup copies in from the main checkout 4401ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 4785ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 3037ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 3172ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 3282ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 3270ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 3359ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 3219ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 3011ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 3825ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 5253ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 1706ms
     ✓ leaves a clean worktree's history alone 4057ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 4795ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 5343ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 5154ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 5210ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 5481ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 4773ms
     ✓ does not mark a resumed worktree it did not create 2250ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 1926ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 1809ms
   ✓ bkit worktrees setup — the unpushed-dev check reads the checked-out branch as a branch (2)
     ✓ adopts plan on a branch named like a top-level path that carries no unpushed dev work 1105ms
     ✓ refuses plan on a branch whose name starts with a dash and leaves the file that name points at untouched 731ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adopts the session branch in place when there is no worktree and no feat/{fid} 851ms
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 1189ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 1875ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 3211ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1602ms
 ✓ .bkit/core/engine/commands/install/upgrade.integration.test.ts (100 tests) 627056ms
   ✓ issue #129 §5 — upgrade does not force-create opt-in module files (6)
     ✓ does not create .github/renovate.json5 or .github/dependabot.yml for a non-opted-in consumer 2558ms
     ✓ install --claude does not write Serena or graphify examples 4535ms
     ✓ upgrade does not rewrite a consumer-owned bkit-graphify.sh 2233ms
     ✓ does not rewrite a consumer-owned .github/renovate.json5 2437ms
     ✓ preserves consumer prose after bkit:end in docs/*.md through a real `bkit upgrade` (#129 §1/§6) 1724ms
     ✓ bkit upgrade prints the adopted marker for a changed starter with a project copy 1662ms
   ✓ MCP config — install and upgrade own only bkit's tracker entry (7)
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (github) → same-version upgrade leaves them byte-identical 5344ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (linear) → same-version upgrade leaves them byte-identical 4507ms
     ✓ present, unmodified .mcp.json + .cursor/mcp.json (jira) → same-version upgrade leaves them byte-identical 6360ms
     ✓ upgrade restores bkit's edited github entry, keeps a consumer server, and check is then clean 8446ms
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 8372ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 10408ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1449ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5978ms
     ✓ an adopted copy of every template survives upgrade and check 6610ms
     ✓ check flags a stale .agents/context.md block; upgrade refreshes it and keeps the consumer's content 7259ms
     ✓ check flags a stale .agents/skills.md block; upgrade refreshes it and keeps the consumer's content 8831ms
   ✓ #489 — managed-version marker on every file bkit writes (2)
     ✓ every written file carries a marker at the installing version, and check derives the same set 2786ms
     ✓ check flags an old marker; upgrade restamps every marker with no conflict; check is then clean 8959ms
   ✓ #717 — .codex/bkit-cloud.md through install, upgrade and check (1)
     ✓ codex install writes it gitignored at 0600; upgrade regenerates it; check stays clean 6575ms
   ✓ #1053 — upgrade re-records the entry of every rendered output (1)
     ✓ re-records a stale entry for a rendered mirror, doc and allowlist that are already current 7742ms
   ✓ #255 — upgrade does not force-create uninstalled host/tooling modules (12)
     ✓ claude-only install → upgrade seeds no cursor/lint files or templates, and check stays clean 13224ms
     ✓ upgrade creates a file a newer release adds to an installed opt-in host (#550) 11650ms
> [bkit] TRUNCATED HERE — 181 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 706ms
     ✓ finishes validated CI evidence rounds without local clamp records 928ms
     ✓ finishes a CI round only with its own failed job count 1159ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 519ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --attempt=next advances with each row, so the next parentSha differs 919ms
     ✓ carries extra fields, parsed as JSON when they are JSON 674ms
     ✓ rejects ["--failures=-1"] 364ms
     ✓ reports a failed commit with exit 8 without writing the row 846ms
     ✓ a failed commit leaves no row staged in the index 566ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 1061ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 834ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 812ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 535ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 1027ms
   ✓ bkit steps verdict (11)
     ✓ only reads above the marker 302ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --ref reads the status file as committed on that ref, not from disk 595ms
     ✓ --ref exits 3 when the ref does not carry the status file 719ms
     ✓ fails on a placeholder left in the artifact 630ms
     ✓ fails when the row's verdict differs from the artifact's 533ms
     ✓ fails when the row does not list the artifact, or carries another attempt 665ms
     ✓ fails on a missing artifact 603ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 717ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 682ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 743ms
   ✓ bkit steps finish (34)
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
       ✓ a PENDING in --artifact still refuses while a --derived-artifact is passed 379ms
       ✓ a missing --derived-artifact is skipped and not recorded 573ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 511ms
     ✓ a true | false header field is true when any agent sets it true 711ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 492ms
     ✓ finishes debug-failure-remediate without a Strategy header 466ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 750ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 934ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 1553ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 2290ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1377ms
     ✓ --post needs --number; without --post there is no tracker key 1159ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 509ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 995ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 719ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 587ms
     ✓ --attempt-of checks the row carries the derived counter 611ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 1671ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 4402ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 3397ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 9259ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 769ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1509ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1374ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 528ms
     ✓ reads None under ## CRITICAL as zero items 356ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 327ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
   ✓ required sections in every agent's report (25)
     ✓ finishes a filled bkit-build-plan-verify report 382ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 351ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 349ms
     ✓ finishes a filled bkit-build-plan-current report 383ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 1121ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 2448ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 12466ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 17944ms
     ✓ steps finish bounds generation and records timeout without committing 1625ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 2224ms
     ✓ the gaps-remediate and holistic steps build the output too 2988ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 1002ms
     ✓ a step that is not a code step never runs bkit:generate 1250ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 3813ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 3027ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 2864ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 592ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1420ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 2124ms
     ✓ --commit=none does not run bkit:generate 582ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1517ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1079ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1598ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1337ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 1485ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 2013ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1973ms
     ✓ refuses steps done for build-plan-tests in the build workflow 452ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1353ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 1037ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 994ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 1045ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 2069ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2454ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1650ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1384ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1815ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1221ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 570ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 960ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 543ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 542ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 476ms
> [bkit] TRUNCATED HERE — 32 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 3161ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 952ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 900ms
     ✓ explicit `bkit help` prints the same usage and exits 0 823ms
     ✓ `bkit check --claude` (stray module flag) errors 757ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 678ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 2187ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 2714ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 484ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 416ms
     ✓ decisions skip exits 1 when the Source changed header is missing 394ms
     ✓ decisions skip exits 1 when an item is not Accept 591ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 788ms
     ✓ base check all in adopt mode adds the merge sentence 365ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 356ms
     ✓ a used-up limit with ask false recommends Decide, and Stop with no items of its own 346ms
     ✓ base check none keeps the trend and names the branch 332ms
     ✓ Try again is offered for every base verdict 1614ms
     ✓ base check prints how many failing tests are also red on base 461ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --fix-task alone on a headless Fix now keeps the headless answer and adds its task 338ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 491ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 760ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 669ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 808ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 730ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 969ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 698ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 458ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 724ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 784ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ apply --by=manager reads the challenge task severity from the decision file's checkout when run from another checkout 319ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 846ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 383ms
   ✓ bkit decisions counts in a bound managed run (11)
     ✓ check prints the same handover show on resume 413ms
> [bkit] TRUNCATED HERE — 59 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 512ms
     ✓ fails with a fetch error when there is no origin to rebase onto 771ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.worktrees.minFreeGb after the max steps 536ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 460ms
     ✓ tells a caller inside the removed worktree where to cd 561ms
     ✓ fails with its own exit code when git cannot remove a marked path 356ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1571ms
> [bkit] TRUNCATED HERE — 28 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2709ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 553ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 363ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 717ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1105ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1677ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 344ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 680ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2262ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 874ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ addWorktree Codex guidance names ~/.codex/bkit.config.toml or -c default_permissions=bkit for per-session opt-in 371ms
     ✓ addWorktree Codex guidance states the guardrail limit on .git/config without claiming bkit guardrails protect it 348ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 4092ms
     ✓ vitest — with no report path the test file is left as it was 2492ms
     ✓ a run naming files of two kinds is refused as a usage error 1104ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 1340ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 1800ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 929ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 1107ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 31925ms
stdout | .bkit/core/engine/install/modules/index.integration.test.ts
[test] core: .bkit/allowlist.json
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 984ms
     ✓ refuses a code conflict and aborts the rebase on the spot 1110ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1147ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 960ms
     ✓ produces byte-identical output to merge=union 2317ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1388ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1478ms
     ✓ refuses a lockfile whose regenerate command fails 913ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1805ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1747ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 1146ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1035ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1202ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1500ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1094ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 635ms
       ✓ runs (0) with the landed path count once dev moved 1414ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 710ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 938ms
         ✓ compares with origin/dev when local dev is behind it 1451ms
         ✓ names the ref it skipped on when local dev and origin/dev match 767ms
         ✓ errors (2) when --against is given as well 753ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1650ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2089ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2898ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 720ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 883ms
     ✓ --mode=abort pushes when the branch has no open PR 929ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 743ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 632ms
     ✓ --open-pr carries the MCP answer and skips gh 998ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1741ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1850ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3590ms
     ✓ skip-ci HEAD on the replay is refused 1337ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3664ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1252ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1713ms
     ✓ a fetch that fails exits 10 901ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1051ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1702ms
     ✓ scan-diff attributes deletion to its old test ins… 1695ms
     ✓ scan-diff consumes each moved assertion once and … 1410ms
     ✓ scan-diff does not match identical assertions fro… 1114ms
     ✓ scan-diff does not match the same leaf test name … 1096ms
     ✓ scan-diff does not match a same-named test with d… 1041ms
     ✓ scan-diff does not match a same-named test with c… 1099ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 965ms
     ✓ --paths with no match exits 1 1097ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 1233ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1544ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1700ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1015ms
     ✓ scan-diff ignores a removed comment in a test file 981ms
     ✓ scan-diff ignores an assertion moved within the file 1133ms
     ✓ scan-diff still reports a removed assertion 1034ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1003ms
     ✓ scan-diff finds an added pytest mark skip 1174ms
     ✓ scan-diff finds an added unittest skip 1021ms
     ✓ scan-diff finds an added bare skip call 1333ms
     ✓ scan-diff ignores a quoted skip in a documentation file 915ms
     ✓ scan-diff ignores a marker literal in a non-test source file 954ms
     ✓ scan-diff ignores an assertion whose expectation changed 1215ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 915ms
     ✓ scan-diff reports a deleted test file 1006ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 858ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1438ms
     ✓ reports undeclared and runs nothing with an empty script 1412ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1453ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 2061ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1163ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 5961ms
     ✓ keeps a queue-only contender from changing another gate's evidence 5318ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 6342ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 11625ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 5404ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 2637ms
     ✓ uses tested on a local formal row with no source discriminator 7115ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 9604ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 11398ms
     ✓ diagnostic comparison runs each unchanged failed file once 3647ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 2691ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 1579ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 2374ms
     ✓ cannot verify a comparison when the runner edits the tracked source 3425ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 4855ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 2571ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 9368ms
     ✓ does not attribute a later report generation to the original suite 4014ms
     ✓ compares distinct classes in one file with one runner invocation 3938ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 9242ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 2679ms
     ✓ keeps gate generations separate across resume and reused log retries 6597ms
     ✓ recognizes passing reports and custom logs by captured provenance 3914ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1633ms
     ✓ a failing file absent at the base commit is the branch's 788ms
     ✓ no JUnit report reads unknown 312ms
     ✓ an undeclared bkit:test:file reads unknown 745ms
     ✓ a failed base install reads unknown and removes the worktree 796ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 1130ms
     ✓ copies the worktreeCopy entries into the base checkout 1186ms
     ✓ no origin/dev ref reads unknown 454ms
     ✓ a base file run that writes no report reads unknown 1112ms
     ✓ a missing required flag is a usage error 365ms
     ✓ a passing CI run at the exact base sha settles none without a local run 697ms
     ✓ a CI run that cannot settle the base falls back to the local run 6332ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1735ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1064ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1392ms
     ✓ the base test run does not inherit the hooks-off git config 1172ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ refuses to overwrite symlink targets under the base rerun log directory 5615ms
 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 229611ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3229ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 625ms
     ✓ merged ship failure preserves label order while replacing stale next labels 412ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 979ms
     ✓ writes no row when status.jsonl does not exist 545ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 541ms
     ✓ aborts a rebase only when one is in progress 1353ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1290ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1035ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1150ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1450ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1142ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1161ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 846ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2225ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 970ms
     ✓ --max-exceeded says a handover is due without any sentinel 805ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 542ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 505ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 765ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 407ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 380ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 384ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 354ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 425ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 511ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 512ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 398ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 445ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 554ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 504ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 616ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 530ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2968ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2888ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1505ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1450ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1357ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1430ms
     ✓ skips an error file in the log folder that is a directory 1356ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1205ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1283ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1442ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 369ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 617ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 505ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 459ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 387ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 355ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 386ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 433ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1309ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 487ms
     ✓ bkit workflows fail treats an empty --next-step as absent 482ms
     ✓ a debug run in SOAK mode always needs a handover 880ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1769ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1961ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 318ms
     ✓ workflows fail derives every closed-list cause and validates --cause 11628ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 1946ms
       ✓ counts subagents of an earlier chat the run's session rows name 1354ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 2728ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1186ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 2103ms
       ✓ records no context block, and still closes, outside a Claude Code session 1165ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1079ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1862ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1084ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1229ms
     ✓ records ending held and publish false on the workflow-done row 1128ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 940ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1058ms
     ✓ an unwritable stats path is logged and never fails the close 934ms
     ✓ appends the completeness row before the workflow-done row 971ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 855ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ ship: run.pr, size of the squash commit, and coverage 1675ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2582ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1532ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1450ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 3645ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --record-step writes the close step's row before workflow-done 1260ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1486ms
     ✓ --number without --outbox is a usage error 1220ms
     ✓ --flush is ship only 494ms
   ✓ bkit workflows close --flush (ship) (13)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ preserves a local feature ref changed after its cleanup proof 10058ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 6588ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 4530ms
     ✓ a close that landed releases the lock 5070ms
     ✓ removes the worktree before it releases the lock 4412ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
   ✓ loops next emits executable gate flags and workflow pause discriminators 386ms
   ✓ loops next identifies completed fix pause steps and holistic fix counts 769ms
   ✓ loops next restores verify attempt, gateVerdict SKIPPED or FAIL, loosened, repeatLine, and gateCommand on Step 9 retry resume 924ms
   ✓ loops next restores holistic attempt, gateVerdict SKIPPED or FAIL, repeatLine, and gateCommand on holistic retry resume 775ms
   ✓ loops next returns continue after a green Gate rerun and routes red Gate reruns on round allowance 3711ms
   ✓ loops next restores tests attempt, gateVerdict FAIL, and repeatLine on Step 13 retry, Step 14 sensitive-file fix, and Step 14 post-diagnose resumes 1034ms
   ✓ loops next emits zero strategy, nextStrategy, or finalSpent fields on fresh and legacy status logs 2114ms
   ✓ loops next routes verify rounds across continue, fix, pause under ask true or false, and failure with resolved gateCommand and repeatLine 5271ms
   ✓ loops next routes holistic rounds across continue, fix, pause under ask true or false, and failure using holistic fix-round limits 4062ms
   ✓ loops next routes tests rounds across continue, fix, pause on stuck trend or exhausted limit, and failure on bad verdict 4053ms
   ✓ loops next routes post-fix verify and holistic rounds to continue on source or plan edits and pause on Fixed 0 or no diff 11919ms
   ✓ latest matching repair supersedes a gate rerun in both build loops 11072ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ loops next recognizes #1300 why: rerun answers written by owner or manager 2807ms
   ✓ post-fix progress includes intermediate commits since the preceding step 9504ms
   ✓ post-fix comparison errors survive an empty diff and Fixed 0 5360ms
   ✓ only tests pause early on stuck or worse progress 3977ms
   ✓ repeatLine preserves the Repeat tests prefix and ordered names across resume 1214ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1577ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 6403ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2141ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 489ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1497ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 522ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 616ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 446ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 463ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 555ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 521ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 436ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 413ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 470ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 1009ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 574ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 498ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 486ms
     ✓ PASS is 0 failures with or without reports 1379ms
     ✓ clears a previous attempt's reports before the gate runs 618ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 855ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 859ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 3443ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 965ms
     ✓ numbers runs within the workflow's active run and per step 2358ms
     ✓ tests run --file records the tested snapshot on its test-run row 1096ms
     ✓ a FAIL test-run row records each failing case as file and name 1311ms
     ✓ a PASS test-run row records no failed tests 2617ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 844ms
     ✓ without --file no row is written and the output carries row null 617ms
     ✓ preserves the formal result when local evidence capture is unavailable 2058ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2045ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1547ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2163ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1716ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1317ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 400ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1363ms
     ✓ changed-since refuses a sha that names no commit 518ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1398ms
     ✓ a deleted file that no file mentions passes and the log says so 975ms
     ✓ a failed importer search runs the whole check 1534ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1657ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 481ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 1019ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 999ms
     ✓ a failing required push gate leaves the failed marker 818ms
     ✓ uncommitted code blocks the receipt until it is committed 1521ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 917ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 420ms
     ✓ a planned test absent from a loaded report is a missing gap 406ms
     ✓ a file that fails to load is a red of kind red-not-loaded 620ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 454ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 518ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 635ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 342ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1432ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 629ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 628ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1921ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 1069ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 1019ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1361ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1917ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1760ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1283ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 1072ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 2358ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 1101ms
     ✓ green: lists each gap kind, with the runner output 1473ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1954ms
       ✓ green accepts an honoured exception for a never-written test file 406ms
       ✓ green keeps a missing test file with no exception as not-green 371ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 598ms
       ✓ green keeps an excepted existing test that fails as not-green 674ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 784ms
       ✓ green clears an exception-only task from a human commit 518ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 1338ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 1251ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 821ms
     ✓ refuses tests red after workflow-failed or workflow-done closes a run with an unconsumed build-plan-tests row 476ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 360ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 743ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 3068ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 815ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 911ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 630ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 743ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 456ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 357ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 545ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 466ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 499ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 1068ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 455ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 430ms
     ✓ keeps unproved block-null test drifted and unproven when a sibling test in the same file clears as red-replayed 427ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 339 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2090ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2373ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1817ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1799ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2304ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1548ms
     ✓ runs the full gate for replayed debug code 2006ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2762ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1858ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1705ms
     ✓ a push that fails without a server answer is returned once, never retried 1780ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2365ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1233ms
     ✓ lands from a clone whose fetch refspec omits dev 2052ms
     ✓ build throwing stops the landing and removes the throwaway checkout 434ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1710ms
     ✓ saves the failed job count without the capstone job 391ms
     ✓ a CI selection keeps the failed job names, capstone left out 956ms
     ✓ counts the capstone job when it is the only failed job 380ms
     ✓ saves no failed job count when no job failed 378ms
     ✓ filters branch and PR discovery by configured workflow and exact head 820ms
     ✓ freezes explicit workflow run attempt and all failed job pages 346ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1978ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1953ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1931ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1773ms
     ✓ checks the named repository base and fails closed on missing evidence 1080ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 781ms
     ✓ rejects MCP green runs from another workflow at the same head 766ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --fetch refreshes origin/<branch> before gating 914ms
     ✓ rejects a green run whose capstone concluded 'action_required' (12) 347ms
     ✓ exit 12 failed steps (10)
       ✓ bkit.testing.ciGenerated adds steps to the floor 407ms
     ✓ tells an API error (20) from no run (10) 332ms
     ✓ config (5)
       ✓ a configured capstone that is a job in the run passes; one that is not is absent (13) 457ms
     ✓ --event (5)
       ✓ without --event the newer green pull_request run masks the failed push run 422ms
     ✓ --capstone-only (ship post-merge) (6)
       ✓ a failed run whose capstone passed passes: other jobs do not count 376ms
       ✓ a failed capstone fails (12) even when every other job passed 300ms
       ✓ a cancelled capstone is 15; a completed run without the capstone is 13 483ms
       ✓ a required lane that was skipped does not refuse: the capstone alone decides 425ms
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 996ms
       ✓ a source change past the validated head refuses (17) and names the path 307ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 571ms
   ✓ bkit runs mirror (18)
     ✓ asks for the dev push run at the PR head, and BKIT_SHIP_GATE_OVERRIDE never reaches the gate 319ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 862ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1466ms
     ✓ a failed re-trigger push names the cause in the log 1117ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1797ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2797ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 1257ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 839ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 1173ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 1140ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 677ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1914ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1509ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1418ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 965ms
     ✓ re-trigger on dev only uses the record of its own FID 341ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 460ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 432ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 560ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 485ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 393ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 497ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 450ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 525ms
     ✓ debug: a failure test run is a failed run 473ms
     ✓ debug: a timed_out test run is a failed run 561ms
     ✓ debug: a startup_failure test run is a failed run 454ms
     ✓ debug: a test run still in progress or cancelled is not returned 378ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 522ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 339ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 863ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 586ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1092ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 673ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 610ms
     ✓ --file and --step go together 407ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3430ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 712ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 668ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 588ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 769ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 707ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 719ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 803ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 99623ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 804ms
     ✓ names each net-new and worsened finding in the log and the JSON 528ms
     ✓ fails on a net score rise with no net count change 551ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 698ms
     ✓ treats a net score at or below 0.001 as float noise 533ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 599ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 306ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 653ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 563ms
     ✓ exits 4 on a dropped net field instead of silently passing 571ms
     ✓ exits 4 on no summary instead of silently passing 552ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 14191ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2832ms
     ✓ a genuinely new finding fails the gate 3523ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 3280ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 2767ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 687ms
     ✓ explicit globs can select ignored prose and nested checkout files 329ms
     ✓ fails closed when the git index cannot be read 307ms
     ✓ fails (exit 1) when vale reports alerts 377ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 359ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 602ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 401ms
     ✓ is a usage error when the commit cannot be read 347ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 531ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 364ms
     ✓ exits 1 naming the files outside, whatever the commit message says 366ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 898ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 582ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 577ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 1230ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (22 tests) 75222ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 2680ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 9651ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 8470ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 947ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a resumed build run moves nothing 2453ms
     ✓ a third run moves run 2's files into build-run-2 1699ms
     ✓ a name clash in build-run-n fails the start and moves nothing 1018ms
     ✓ context brief --next returns group 1 after the move 2024ms
   ✓ plan ask settings real-CLI integration (7)
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 6272ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4140ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1521ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 2091ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1354ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3315ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 2074ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1758ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 475ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 415ms
     ✓ staging failure: exit 4 and no commit is created, no false success 421ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 485ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 582ms
> [bkit] TRUNCATED HERE — 73 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 388ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 336ms
       ✓ real appended decision revisions reach only their run summary after resume 1339ms
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 55429ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 3553ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3284ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 456ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 505ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 420ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 4120ms
     ✓ does not fall back through a malformed later success receipt 1956ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1138ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1255ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1295ms
     ✓ a gate that has not finished leaves no failed receipt 977ms
     ✓ the restore step leaves another worktree's .failed file alone 882ms
     ✓ a pending attempt whose process is gone is not treated as running 3095ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2704ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 1047ms
     ✓ does not record a committed tree 1165ms
     ✓ records no proof for a failed gate or lighter gate 1606ms
     ✓ requires integration proof when integration is declared 1913ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2579ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 439ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 310ms
     ✓ retries a failed create once, and exits 5 when it fails twice 433ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 2206ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 952ms
   ✓ bkit prs probe (7)
     ✓ exits 4 when gh errors and 80 when it needs auth 334ms
   ✓ bkit prs scan-body (10)
     ✓ flags [SKIP CI] in the landed commit body (exit 1) 302ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ appends the auto-route marker on an exact bkit:auto label only 574ms
     ✓ takes an explicit --subject 338ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 455ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 323ms
   ✓ bkit prs update-branch (5)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ updates when a dev ruleset requires status checks 305ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 434ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 381ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1287ms
     ✓ counts files committed since --base 799ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1029ms
     ✓ runs nothing and exits 0 when no file changed 685ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 703ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 301ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1784ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 428ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/test-proof.test.ts (30 tests) 26451ms
   ✓ test-proof (WS-2) (30)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ resumes incrementally across EXIT.AGENT_WAIT retries without repeating completed checkouts 3531ms
     ✓ applies REPLAY_PROVEN and HISTORY_EQUIVALENT verdicts idempotently when receipt, floor, and live hashes match 983ms
     ✓ fails closed with exit 0 and repairable flag on evidenceHash mismatch, failed floor, or live hash drift 468ms
     ✓ preserves untouched sibling block-hashed proofs while rejecting edited proven tests and checking whole-file hashes when block is null 440ms
     ✓ skips taken-over, honoured TEST EXCEPTION, and block-null newestBlob tests in unproven folding 324ms
     ✓ writes schema-valid friction rows and records test-proof-apply counters for OWNER_REQUIRED, reviewer errors, and hash drift 425ms
     ✓ rejects omitted tests and empty verdict bodies as repairable reviewer errors with diagnostics and friction 1084ms
     ✓ safe-skips no-safe-base when takeover origin task lacks an active build-tests-red row instead of using the takeover group start 308ms
     ✓ rejects path traversal and symlink-escaping test paths without reading or exfiltrating out-of-repo files 644ms
     ✓ refuses all test-proof promotions fail-closed when reviewer artifact sets top-level Verdict FAIL 327ms
     ✓ scrubs secrets and bounds reviewer failingAssertion and rationale before writing test-proof rows 431ms
     ✓ does not consume distinct-checkout replay budget for tests skipped as shared-stack or file-missing 3570ms
     ✓ rejects duplicate conflicting verdict blocks for the same test fail-closed in replay --apply 438ms
     ✓ does not steal Proof REPLAY_PROVEN from a following unparsed heading when an earlier task block omits Proof 575ms
     ✓ round-trips verdicts through sealEvidencePacket and replay --apply when test names contain pipes or backticks 837ms
     ✓ does not flag an already-proved red-replayed receipt as omitted when applying verdicts for remaining unproven tests 485ms
     ✓ safe-skips directory test paths as file-missing instead of crashing with EISDIR 399ms
     ✓ rejects duplicate Verdict headers, duplicate Proof lines, and valid-plus-malformed duplicate task blocks fail-closed in replay --apply 880ms
     ✓ replays vacuous originating task taken over as taken-over without misclassifying proven origins 2848ms
     ✓ does not flag stale receipts as omitted when a test reverted to a live red-replayed proof or drifted before a later apply pass 711ms
> [bkit] TRUNCATED HERE — 46 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 536ms
     ✓ invalidates missing corrupt and unsupported progress cache 1550ms
     ✓ contains cache read and write failures as standalone degradation 485ms
     ✓ uses legacy receipts and contains receipt failures 409ms
     ✓ skips issue-less runs and tracker none 400ms
     ✓ records an engine-action row and skips the same key + body on a re-run 456ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ review open excludes owner-accepted findings and ignores superseded stale round-1 checks when round 2 has a fresh check 445ms
     ✓ review open keeps confirmed finding settled and preserves unsettled check history after fix commits modify evidence files 349ms
     ✓ review open fails non-zero when round-2 base commit and fallback whole-run diff both fail to resolve 336ms
     ✓ review open keeps partial diff coverage on line 1 and includes committed widened-file diffs when baseSha is unresolved 967ms
     ✓ review check refuses empty dot and out-of-repo evidence-file paths 322ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ review open settles a stale same-round rejected check when superseded by a fresh HEAD check 658ms
     ✓ review open includes working-tree diffs for widened stale-evidence files in the round-2 artifact 915ms
     ✓ review open --reset-log leaves the existing clamp log intact when status.jsonl is malformed or diff resolution fails 322ms
     ✓ review check flattens multiline why and run with oneLine and validates step and workflow identifiers 396ms
     ✓ review open for plan-review round 2 omits git diff and renders open, unsettled, and rejected findings with reasons 309ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ review check records finding-check row against plan-review attempt-2 row lacking round and design-review snapshots 479ms
     ✓ review open omits stale findings from needsValidation once current-round checks exhaust maxPerGroup 647ms
     ✓ review check scrubs env secrets and credentials from EXIT_KEY_MISMATCH error messages 332ms
 ✓ .bkit/core/engine/commands/install/doctor.integration.test.ts (26 tests) 23323ms
   ✓ bkit doctor — integration (8)
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 766ms
     ✓ writes zero files (purely read-only — write-set assertion) 747ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 986ms
     ✓ reports opencode as absent when .opencode/ does not exist 1053ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 861ms
     ✓ subdirectory root checks HEAD ancestors relative to root 3003ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 536ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 6707ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (118 tests) 25346ms
   ✓ loopProgress reports trend closing when a plan-only fix reduces verify failures 7092ms
   ✓ loopProgress counts only substantive current-plan fixes for holistic progress 8104ms
   ✓ loopProgress counts substantive current-plan fixes in a nested subdirectory checkout 1131ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 1011ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2748ms
     ✓ a refused dev push is logged, never fails the close 3181ms
     ✓ an unreachable remote is logged, never fails the close 905ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (87 tests) 8971ms
   ✓ pause settlement and live source change (9)
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 451ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 428ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 496ms
   ✓ bkit locks release (7)
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 617ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1420ms
     ✓ runGit names ENOBUFS when output passes the limit 2255ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1601ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 523ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1189ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 334ms
   ✓ managedRunFor (2)
     ✓ managedRunFor matches a marker line naming the FID or its issue number 372ms
> [bkit] TRUNCATED HERE — 42 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 814ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1541ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 508ms
     ✓ challenge gate without --base sizes only the branch's own lines 686ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 743ms
     ✓ passes every rule on a clean head 335ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 414ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 2604ms
   ✓ bkit guard retries (7)
> [bkit] TRUNCATED HERE — 141 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1360-manager-approve-edits

stderr | .bkit/core/engine/commands/install/upgrade.integration.test.ts > upgrade integration: consumer customizations > detects conflict on customised .cursor/hooks.json (failClosed, loop_limit preserved)
[bkit-upgrade] conflict: .cursor/hooks.json — consumer drift detected, NOT overwriting

> [bkit] TRUNCATED HERE — 54 lines omitted. Dropped content was NOT read.
     ✓ --file records nothing for a refused rebase 831ms
     ✓ refuses a code conflict and aborts the rebase on the spot 906ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1026ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 855ms
     ✓ produces byte-identical output to merge=union 1900ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1393ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1265ms
     ✓ refuses a lockfile whose regenerate command fails 1126ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1673ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1399ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ refuses and aborts when both sides changed the hand-written region 887ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1107ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1169ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1511ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 919ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
       ✓ skips (12) when nothing landed since the base 654ms
       ✓ runs (0) with the landed path count once dev moved 1108ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 684ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 982ms
         ✓ compares with origin/dev when local dev is behind it 1784ms
         ✓ names the ref it skipped on when local dev and origin/dev match 843ms
         ✓ errors (2) when --against is given as well 966ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1760ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2343ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3302ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 872ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1021ms
     ✓ --mode=abort pushes when the branch has no open PR 1082ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 1014ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 747ms
     ✓ --open-pr carries the MCP answer and skips gh 1070ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1878ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2115ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3466ms
     ✓ skip-ci HEAD on the replay is refused 1169ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2981ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 1183ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1716ms
     ✓ a fetch that fails exits 10 854ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 1057ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 1029ms
     ✓ scan-diff attributes deletion to its old test ins… 1018ms
     ✓ scan-diff consumes each moved assertion once and … 1060ms
     ✓ scan-diff does not match identical assertions fro… 1059ms
     ✓ scan-diff does not match the same leaf test name … 1044ms
     ✓ scan-diff does not match a same-named test with d… 1199ms
     ✓ scan-diff does not match a same-named test with c… 1278ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1225ms
     ✓ --paths with no match exits 1 1065ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 782ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1521ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1442ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1131ms
     ✓ scan-diff ignores a removed comment in a test file 1295ms
     ✓ scan-diff ignores an assertion moved within the file 1164ms
     ✓ scan-diff still reports a removed assertion 1118ms
     ✓ scan-diff reports an assertion re-added only outside the test file 961ms
     ✓ scan-diff finds an added pytest mark skip 1242ms
     ✓ scan-diff finds an added unittest skip 997ms
     ✓ scan-diff finds an added bare skip call 1275ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1068ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1041ms
     ✓ scan-diff ignores an assertion whose expectation changed 1159ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1157ms
     ✓ scan-diff reports a deleted test file 1333ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 773ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 953ms
     ✓ reports undeclared and runs nothing with an empty script 1300ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1364ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1886ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1407ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
     ✓ finishes an empty changed test scope with no named artifact 358ms
     ✓ finishes validated CI evidence rounds without local clamp records 619ms
     ✓ finishes a CI round only with its own failed job count 928ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 379ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ carries extra fields, parsed as JSON when they are JSON 411ms
     ✓ rejects ["--verdict=MAYBE"] 337ms
     ✓ reports a failed commit with exit 8 without writing the row 734ms
     ✓ a failed commit leaves no row staged in the index 650ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 872ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 677ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 733ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 473ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 994ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 373ms
     ✓ --ref reads the status file as committed on that ref, not from disk 465ms
     ✓ --ref exits 3 when the ref does not carry the status file 506ms
     ✓ fails on a placeholder left in the artifact 469ms
     ✓ fails when the row's verdict differs from the artifact's 451ms
     ✓ fails when the row does not list the artifact, or carries another attempt 397ms
     ✓ fails on a missing artifact 414ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 435ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ fails a run-tests row missing its scope, and an empty scope 621ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 414ms
   ✓ bkit steps finish (34)
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 368ms
       ✓ a missing --derived-artifact is skipped and not recorded 390ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 320ms
     ✓ a true | false header field is true when any agent sets it true 465ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 363ms
     ✓ finishes debug-failure-remediate without a Strategy header 350ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 523ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 586ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 776ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1603ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1312ms
     ✓ --post needs --number; without --post there is no tracker key 819ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ checks held placeholders without a status file (Step 1) 460ms
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 387ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 831ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 671ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 354ms
     ✓ --attempt-of checks the row carries the derived counter 461ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ steps finish refuses a third output from a successful graph refresh 1650ms
     ✓ steps finish skips an undeclared graph refresh script with Graphify available 4245ms
     ✓ test graph refresh skips missing Graphify and refuses failed refresh 3024ms
     ✓ steps finish build-plan-tests restores graph outputs on refusal or commit failure so retrying finish succeeds instead of exiting 15 8817ms
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 704ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 1501ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 1348ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 679ms
     ✓ reads None under ## CRITICAL as zero items 471ms
     ✓ counts only the Fixable gap lines under a verify gap-count line 438ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ re-asks bkit-build-test-proof for a header-only report 372ms
     ✓ finishes a filled bkit-build-plan-verify report 331ms
     ✓ finishes a filled bkit-debug-failure-diagnose report 382ms
     ✓ finishes a filled bkit-ship-deferred-sweep report 401ms
     ✓ finishes a filled bkit-build-plan-current report 436ms
   ✓ bkit steps finish — a build code step makes the generated output current first (35)
     ✓ steps finish refuses failing bkit:generate instead of silently landing stale outputs 1591ms
     ✓ steps finish rejects malformed post-generation package for both HEAD workflow shapes 2509ms
     ✓ steps finish rejects non-object JSON or deleted package.json left by bkit:generate for both HEAD workflow shapes 13932ms
     ✓ steps finish rejects deleted or non-object post-generation package.json for both HEAD workflow shapes 13062ms
     ✓ steps finish bounds generation and records timeout without committing 1464ms
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1981ms
     ✓ the gaps-remediate and holistic steps build the output too 3821ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 1381ms
     ✓ a step that is not a code step never runs bkit:generate 1285ms
     ✓ a FAIL code step whose bkit:generate fails is refused, then lands its row with the FAIL verdict once generation is repaired 4243ms
     ✓ a HANDOVER code step whose bkit:generate fails is refused, then lands its row with the HANDOVER verdict once generation is repaired 3147ms
     ✓ a PASS code step whose bkit:generate fails is refused with a friction row and no commit, then lands once generation is repaired 3730ms
     ✓ a bkit:generate killed by a signal is refused with a friction row, no commit and a log line that names the signal 546ms
     ✓ a failing bkit:generate exits 1, not 16, and writes no step row or commit and one friction row 1194ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1919ms
     ✓ --commit=none does not run bkit:generate 530ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1476ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1165ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1481ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1839ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 2470ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 1420ms
     ✓ a refused bkit:generate failure row is not folded into an earlier test-lock row of the same step 1237ms
     ✓ refuses steps done for build-plan-tests in the build workflow 531ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1311ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 866ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 1155ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 1302ms
   ✓ bkit steps finish — compaction advice (7)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 2047ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2522ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1954ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1261ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 2008ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1243ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 543ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 737ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 506ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 462ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 452ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 428ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 352ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3660ms
     ✓ --flush with nothing to record commits and pushes nothing 1889ms
     ✓ --flush carries the named worktree's logs into the dev commit 3177ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3034ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3725ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3447ms
     ✓ closePr titles the PR by the record it carries 3164ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17067ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6098ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6275ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 4310ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3967ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3729ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3757ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4689ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6103ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15862ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3802ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3666ms
> [bkit] TRUNCATED HERE — 34 lines omitted. Dropped content was NOT read.
     ✓ --push commits in the named worktree, not the checkout it runs from 1958ms
     ✓ rejects --push with --flush, and --flush outside ship 334ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 9408ms
   ✓ bkit workflows promote (7)
     ✓ archives a changed canonical, then writes the highest draft as the canonical 329ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 591ms
     ✓ names the branch, not the remote-tracking ref, in each URL 578ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1394ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 606ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 577ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 553ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2034ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 628ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3757ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 3595ms
       ✓ a run closed by workflow-failed keeps no parked copy 3576ms
       ✓ a run closed by workflow-done keeps no parked copy 3356ms
       ✓ a FAILED run gets no row 3393ms
       ✓ a DONE run gets no row 3253ms
     ✓ failed handover from dev removes the record and keeps recorded paths 3179ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 457ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ --summary prints the file and keeps a copy in --outbox 1150ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1042ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 367ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 450ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1704ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 1124ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1784ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 891ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 2467ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 750ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 555ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 907ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 833ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 783ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1081ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 449ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1156ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 6091ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2287ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 510ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1647ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 322ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 311ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 414ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 399ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 374ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 353ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 338ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 687ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 409ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 349ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 393ms
     ✓ PASS is 0 failures with or without reports 581ms
     ✓ clears a previous attempt's reports before the gate runs 343ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 377ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 462ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1597ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 516ms
     ✓ numbers runs within the workflow's active run and per step 1899ms
     ✓ tests run --file records the tested snapshot on its test-run row 748ms
     ✓ a FAIL test-run row records each failing case as file and name 681ms
     ✓ a PASS test-run row records no failed tests 1679ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 506ms
     ✓ preserves the formal result when local evidence capture is unavailable 1885ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1433ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1239ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1789ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1684ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 903ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 946ms
     ✓ changed-since refuses a sha that names no commit 441ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1056ms
     ✓ a deleted file that no file mentions passes and the log says so 744ms
     ✓ a failed importer search runs the whole check 1087ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1147ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 344ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 695ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 828ms
     ✓ a failing required push gate leaves the failed marker 719ms
     ✓ uncommitted code blocks the receipt until it is committed 1485ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 873ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 443ms
     ✓ a planned test absent from a loaded report is a missing gap 431ms
     ✓ a file that fails to load is a red of kind red-not-loaded 742ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 429ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 415ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 621ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 326ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 977ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 445ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 440ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1588ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 776ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 713ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 919ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 1038ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 958ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1046ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 746ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1397ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 820ms
     ✓ green: lists each gap kind, with the runner output 963ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1517ms
       ✓ green accepts an honoured exception for a never-written test file 406ms
       ✓ green keeps a missing test file with no exception as not-green 301ms
       ✓ green keeps a missing test file excepted from a step commit as not-green 447ms
       ✓ green keeps an excepted existing test that fails as not-green 525ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 630ms
       ✓ green clears an exception-only task from a human commit 376ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 887ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 925ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 550ms
     ✓ refuses tests red after workflow-failed, workflow-done, or any subsequent step-done row closes the build-plan-tests window 450ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 332ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 612ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 626ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 505ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 612ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 769ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 659ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 627ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 717ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 527ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 493ms
     ✓ a whole-file lock from an earlier run follows the file dev changed before this run started 994ms
   ✓ Step 7 red-failure capture and red-replayed folding (5)
     ✓ captures scrubbed bounded failureMessage and failureDetail on tests red 461ms
     ✓ folds live-matching red-replayed test-proof rows and updates newestBlob without rewriting build-tests-red 369ms
     ✓ invalidates red-replayed proof when proven test edits while preserving sibling block-hashed proofs 313ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 621ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 433ms
     ✓ decisions skip exits 1 when the Source changed header is missing 406ms
     ✓ decisions skip exits 1 when an item is not Accept 527ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
     ✓ base check all in adopt mode adds the merge sentence 300ms
     ✓ Try again is offered for every base verdict 1235ms
     ✓ base check prints how many failing tests are also red on base 345ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ --fix-task alone copies the recorded Fix now row whole, runtime included, and adds only its task 306ms
> [bkit] TRUNCATED HERE — 25 lines omitted. Dropped content was NOT read.
     ✓ route --rerun in a bound managed run records Try again by manager with why rerun 600ms
     ✓ route --rerun answers a counted gate-only red pause Q1 Try again after its counts row and leaves the pause DECIDED 720ms
     ✓ route --rerun refuses with exit 2 a counted pause with no Gate: FAIL 759ms
     ✓ route --rerun refuses with exit 2 a counted red pause that is no longer OPEN 783ms
     ✓ route --rerun refuses with exit 2 a counted red pause whose Q1 is an item, not the loop question 608ms
     ✓ route --rerun refuses with exit 2 a counted red pause with an undecided item beside the loop question 698ms
     ✓ route --rerun refuses with exit 2 an old-layout pause whose only Gate: FAIL line is in an item body 495ms
     ✓ route --rerun answers the same old-layout pause when its Gate: FAIL line is in the header 554ms
     ✓ route --rerun refuses with exit 6 a red pause whose loop question was built for another question count 641ms
     ✓ route --rerun refuses with exit 6 a red pause with no items whose loop question offers Decide 653ms
> [bkit] TRUNCATED HERE — 40 lines omitted. Dropped content was NOT read.
     ✓ a carried-out decision never unlocks Accept or another owner-only question 338ms
     ✓ apply --by=manager refuses .envrc, .env-prod, sentence-final .env, and backslash CI workflow paths 877ms
     ✓ apply --by=manager refuses Fix code not gates, exception-refused, and Fixable: false architectural blockers even when their prose mentions sensitive or protected files 463ms
   ✓ bkit decisions counts in a bound managed run (11)
     ✓ counts handover show holds no absolute checkout path in a bound managed run 378ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 8912ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 7210ms
     ✓ malformed .mcp.json fails install instead of being overwritten 1354ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 5982ms
> [bkit] TRUNCATED HERE — 97 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 101129ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 762ms
     ✓ names each net-new and worsened finding in the log and the JSON 558ms
     ✓ fails on a net score rise with no net count change 553ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 590ms
     ✓ treats a net score at or below 0.001 as float noise 558ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 824ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 358ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 689ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 835ms
     ✓ exits 4 on a dropped net field instead of silently passing 634ms
     ✓ exits 4 on no summary instead of silently passing 642ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 9264ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2967ms
     ✓ a genuinely new finding fails the gate 2313ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 2069ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 2499ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ explicit globs can select ignored prose and nested checkout files 389ms
     ✓ runs vale on exactly the selected files and passes on its exit 0 334ms
     ✓ fails (exit 1) when vale reports alerts 327ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 410ms
     ✓ falls back to vale sync when the main worktree has none 373ms
     ✓ fails when vale sync cannot restore the required styles 400ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 728ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 439ms
     ✓ is a usage error when the commit cannot be read 385ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 580ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 618ms
     ✓ exits 1 naming the files outside, whatever the commit message says 515ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 929ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 954ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 686ms
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
     ✓ .husky/pre-push: empty stdin → gates still run 533ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: failing gate → tmp/pre-push.log holds its output, exit code kept 479ms
     ✓ .husky/pre-push: the hook body runs once 332ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 671ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 489ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 591ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 804ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 578ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 697ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 552ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 453ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 753ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 614ms
     ✓ .husky/pre-push: a gate fails → no disk prune 610ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 628ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 546ms
     ✓ a stale register stops the push before any gate runs 495ms
     ✓ bkit check fails → the push stops before any gate runs 444ms
     ✓ the dependency audit runs before any gate, when its script is present 675ms
     ✓ no dependency-audit script → skipped, the gates still run 638ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 873ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 661ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 985ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 701ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 956ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 877ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1027ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 830ms
   ✓ graphify register pre-push gate (18)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ branch with no open PR → no check, push goes on 641ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 340ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 634ms
     ✓ branch with an open PR, graphify not installed → loud NOT-checked warning naming the PR 322ms
     ✓ a push that does not update the checked-out branch → no PR lookup, no check 383ms
> [bkit] TRUNCATED HERE — 49 lines omitted. Dropped content was NOT read.
     ✓ trusted .envrc → the gate sees its variables 1068ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 496ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 496ms
     ✓ untrusted .envrc still prints the direnv allow line 411ms
     ✓ no .envrc → no direnv call 814ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ gh not on PATH → warns, gates run 2528ms
     ✓ gh not on PATH → warns, gates run for both hook copies 2807ms
     ✓ base fetch fails → warns, gates run 4271ms
     ✓ dev push → no PR lookup 2365ms
     ✓ min push of a conflicting PR → blocked 3238ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 674ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 492ms
     ✓ staging failure: exit 4 and no commit is created, no false success 560ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 667ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 394ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 606ms
   ✓ commitOwnSet (1)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 345ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 984ms
> [bkit] TRUNCATED HERE — 70 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 769ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 598ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 398ms
       ✓ real appended decision revisions reach only their run summary after resume 1819ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 86460ms
> [bkit] TRUNCATED HERE — 85 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1634ms
     ✓ counts files committed since --base 1245ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1835ms
     ✓ runs nothing and exits 0 when no file changed 983ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 1030ms
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 1046ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 520ms
     ✓ stops the step when the command crashed or was misused 619ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ session ship lists and defers an unreviewed plan without owner pause 5432ms
     ✓ non-plan assumed items defer without owner acceptance and replay with stable keys 5756ms
     ✓ empty pending items skip writes and deferral errors retain the failure route 3153ms
     ✓ a failed deferral keeps every item listed for the retry 6216ms
     ✓ the local landing deferral command runs as documented 4741ms
     ✓ CLI decision provenance survives persistence and resume 9175ms
> [bkit] TRUNCATED HERE — 302 lines omitted. Dropped content was NOT read.
   ✓ context › a path segment that is not a canonical FID slug yields no FID 429ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 807ms
   ✓ context › a failed context lookup falls back to chat in a feature worktree 512ms
   ✓ retry log › a retry from a linked worktree appends one 0600 line under the git common dir 482ms
   ✓ retry log › an active manage run gets the line in its inbox.jsonl 363ms
   ✓ retry log › a failed write leaves the retry running 352ms
   ✓ retry log › an unusable hold-once store lets the call run and records store-error 347ms
   ✓ retry log › two processes appending at once never interleave lines 493ms
   ✓ retry log › a refusal and its retry change no tracked file 386ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 795ms
   ✓ lost work › reset --hard on a clean feature worktree is allowed 479ms
   ✓ lost work › reset --hard on a clean main checkout is refused once 376ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8537ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 762ms
   ✓ lost work › single-file restore of a modified path is a hard deny 433ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8581ms
   ✓ lost work › a forced git clean -x or -X counts as at risk on a clean tree 552ms
   ✓ feature worktree › plain git reset with nothing to lose runs 552ms
> [bkit] TRUNCATED HERE — 482 lines omitted. Dropped content was NOT read.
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > preserves a new-only map and creates the canonical starter when neither exists
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] create: docs/areas.md (starter)
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > deduplicates identical maps and reconciles compatible unique sections
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps conflicting boundaries and anchor collisions for owner resolution
[bkit-install] area migration conflict — docs/areas.md and docs/components.md define conflicting boundaries for "## Billing" (#billing). Reconcile docs/areas.md, remove docs/components.md, and rerun upgrade.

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > updates in-tree map links and registers one canonical index row
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > area migration dry run and completed rerun write nothing
[bkit-install] [dry-run] migrate: docs/components.md -> docs/areas.md
[bkit-install] [dry-run] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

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


stderr | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
[bkit-install] area migration refused — docs/components.md: it is a symbolic link.
[bkit-install] area migration refused — docs/components.md: it is not a regular file.
[bkit-install] docs/components.md changed concurrently during migration; rerun to reconcile.
[bkit-install] area migration skipped 1 Markdown file(s) it could not scan (symlink, non-regular or unreadable); check them for links to docs/components.md: docs/linked.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rejects symlink escape unreadable and concurrently changed migration inputs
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
[bkit-install] migrate: docs/components.md -> docs/areas.md

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps old-map intro prose that the canonical map lacks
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > does not delete the old map while its intro prose is missing from the canonical map
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > rerun after interrupted migration with #components anchor and intro prose converges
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

stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > keeps blob links pinned to non-semver tags
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)

 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (53 tests) 1874ms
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


 ✓ .bkit/core/engine/commands/install/uninstall.test.ts (105 tests) 3436ms
   ✓ runUninstall — bkit's own repository (3)
     ✓ leaves .bkit/templates/ and the payload links in a linked worktree of the package root 402ms
     ✓ install and uninstall agree on a linked worktree: neither changes .bkit/templates/ 320ms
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

 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 3207ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 415ms
     ✓ keeps non-semver tag citations when run from a linked worktree 410ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 772ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 376ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (64 tests) 1835ms
   ✓ production tier › a push to a feature branch that tracks main is refused once 368ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (317 tests) 620ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 532ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 38ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (17 tests) 1133ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 947ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 363ms
 ✓ .bkit/core/engine/audits/workflows/ask-point-authority.test.ts (29 tests) 273ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (84 tests) 229ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 56ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 272ms
(node:74309) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:74309) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/repo/dogfood-templates.test.ts (89 tests) 206ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 38412ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ writes friction to the run's own book root 331ms
     ✓ skips a call made outside the run's worktree 384ms
     ✓ writes nothing when no run is active in the cwd 444ms
     ✓ a call launched from a git hook writes no engine-call row 1089ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 1505ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 853ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 728ms
     ✓ completes missing subagent attribution before a real append 491ms
   ✓ canonical ledger reads on real files (1)
     ✓ distinguishes unreadable missing malformed and clean ledger coverage without writing 370ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 824ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 3256ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 1054ms
     ✓ resolves a pending ledger intent after its invocation is stale 1584ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 773ms
     ✓ refuses to re-append a partly landed block after a foreign writer appended 543ms
     ✓ prepares afresh when nothing landed and a foreign row followed 663ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 511ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 15996ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 2050ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 2169ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 490ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1761ms

 Test Files  32 passed (32)
      Tests  3874 passed (3874)
   Start at  14:12:11
   Duration  609.39s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798429734325-32373-15649deeb142-A584Jh/reports/vitest-37855.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798429734325-32373-15649deeb142-A584Jh/reports/node-34890.xml scripts/gate/bkit-gate-changed.test.mjs
✔ planChanged schedules instructions, mirror check, graph check, slop delta and table format stages for matching changed files (209.138292ms)
✔ changed gate executes selected checks and propagates failures (2868.959792ms)
✔ changed gate skips missing Graphify and avoids unrelated stages (651.188125ms)
✔ planChanged limits tableFiles to format:tables:check roots and omits host mirrors and templates outside it (216.61825ms)
✔ planChanged schedules instructions and bkitCheck for host hook drivers and .bkit/core/AGENTS.md (132.676625ms)
✔ planChanged schedules bkitCheck for .bkit, docs/templates and root mirrors and schedules instructions for docs/templates audits and .agents/rules.md (467.786208ms)
✔ planChanged schedules graphCheck for scripts/harvest sources, graphify rule configs, and graph output docs (345.215084ms)
✔ format skips a changed symlink instead of failing on it (1564.587708ms)
✔ format still fails a changed regular file prettier would rewrite (2036.337584ms)
✔ passes the limit args to the node --test stage (2561.420542ms)
✔ a changed workflow or prompt file runs the text ceiling test (300345.287667ms)
✔ a changed or deleted rules master runs the text ceiling test (192.3985ms)
✔ a deleted tracked prompt file runs the text ceiling test (131.225417ms)
✔ a missing ceiling test file fails the named stage when a text path changed (111.401625ms)
✔ planChanged widens to the unit suite when Vitest config, setup, or manifest files change (126.229917ms)
✔ planChanged selects changed .md files matching package.json bkit:lint:prose globs (140.896417ms)
✔ planChanged excludes .md files outside bkit:lint:prose globs and non-markdown files (76.116208ms)
✔ prose stage runs bkit ci prose on a changed covered .md file and fails on a Vale error (2791.495291ms)
✔ prose stage passes on a clean changed covered .md file (4255.168417ms)
✔ prose stage is skipped when no changed file matches bkit:lint:prose globs (4847.259541ms)
✔ named node --test stage writes a JUnit XML report into BKIT_TEST_REPORT_DIR (5682.686375ms)
✔ lint-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR parsed as non-null failures (9304.495125ms)
✔ format-only failure writes per-file JUnit XML into BKIT_TEST_REPORT_DIR and clean pass writes 0 failures (3741.92875ms)
✔ unset or empty BKIT_TEST_REPORT_DIR does not crash or write stray XML files (4013.877208ms)
✔ both gate and template emit parseable JUnit XML for warning-only lint, scope labels, XML escaping, and tsc (15.541209ms)
ℹ tests 25
ℹ suites 0
ℹ pass 25
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 347158.5055

[bkit:gate:changed] named: bats --report-formatter junit --output /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798429734325-32373-15649deeb142-A584Jh/reports/bats-zfCjDn tests/shell/bkit-graphify-refresh.bats tests/shell/bkit-graphify-rollup.bats
1..15
ok 1 refresh --worktree reflects unstaged code edits instead of reverting to HEAD # in 1234 ms
ok 2 worktree refresh preserves staged defaults and writes only graph documents # in 1937 ms
ok 3 refresh builds the register from the staged files, not HEAD or unstaged edits # in 862 ms
ok 4 refresh rewrites the DETAILS copy of the packages diagram from the new register # in 775 ms
ok 5 refresh drops a file deleted in the index from the build # in 659 ms
ok 6 refresh replaces the text between the graphify markers and keeps an unstaged edit outside them # in 1139 ms
ok 7 refresh --worktree cleans up its scratch index and prints its error when snapshotting fails # in 536 ms
ok 8 refresh --worktree refuses when the index has unmerged paths and leaves graph documents untouched # in 689 ms
ok 9 a run replaces the text between the markers and leaves the text outside them unchanged # in 525 ms
ok 10 a doc without markers that the script wrote whole is rewritten into the new layout with its overrides kept # in 388 ms
ok 11 an absent doc is built from the starter # in 286 ms
ok 12 a doc with one marker stops the run and is not written # in 250 ms
ok 13 a doc with the markers out of order stops the run and is not written # in 213 ms
ok 14 a hand-written doc without markers stops the run and is not written # in 229 ms
ok 15 a marker named inside a sentence is not taken for a marker line # in 253 ms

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
[graphify watch] community set changed since labeling (292 saved labels, 298 communities now; renamed 51 community(ies) by their hub). Run `graphify label` to refresh names with the LLM.
[graphify] backed up curated graph (4 files) -> 2026-12-28/
Graph has 10046 nodes (above 5000 limit). Building aggregated community view...
graph.html written (aggregated: 298 community nodes, 1776 cross-community edges)
Tip: run with --obsidian for full node-level detail.
[graphify watch] Rebuilt: 10046 nodes, 27476 edges, 298 communities
[graphify watch] graph.json, graph.html and GRAPH_REPORT.md updated in docs/graphify-out
Code graph updated. For doc/paper/image changes run /graphify --update in your AI assistant.
Tip: set GEMINI_API_KEY or GOOGLE_API_KEY to use Gemini for semantic extraction.
[repair] dropped 1 edges from a previous run
[repair] +2 import edges into docs/graphify-out/graph.json (27477 links total)
Loading existing graph...
Graph: 10046 nodes, 27476 edges
Re-clustering...
[graphify] backed up curated graph (5 files) -> 2026-12-28/
Done - 298 communities. GRAPH_REPORT.md and graph.json updated (--no-viz; graph.html removed).
[drift] wrote docs/graphify-out/reports/graph-drift.json
[eager] wrote docs/graphify-out/reports/graph-eager.json
[graph] scripts/ci/guards/assert-routes-reachable.mjs absent — route-reachability section skipped
[graph] docs/capabilities.md matches a rebuild at cb0a86e79.

[bkit:gate:changed] tables: node scripts/prettier/bkit-insert-ignore.mjs --check docs/capabilities.md

0/1 files need formatting

[bkit:gate:changed] every stage passed
> [bkit] TRUNCATED — kept 3395 of 14165 lines (276 KB of 1.0 MB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
