
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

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

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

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

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 626160ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 494ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 2973ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 485ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 883ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 523ms
     ✓ writes no limits for a workflow with no ask point 663ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 716ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 734ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 893ms
       ✓ a new run in the same chat gets its own session row 722ms
       ✓ names the host with no session field when the host sets no chat-id variable 535ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 751ms
       ✓ workflows start writes a session row with platform unknown when no host is found 1015ms
       ✓ a run resumed in another host gets a second session row naming that host 1288ms
     ✓ opens the next run after a finished one, and after another workflow's run 1001ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 1371ms
     ✓ design / plan / build / debug book in the current worktree 962ms
     ✓ refuses when the lock is live, writing no row 771ms
     ✓ --lock-held checks the lock is ours 928ms
     ✓ rejects an unknown workflow 736ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 821ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 1520ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 866ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 826ms
     ✓ an OPEN decision of an earlier run never resurfaces 743ms
     ✓ an OPEN decision mid-build prints its header fields 641ms
     ✓ openDecision carries the Gate header 785ms
     ✓ openDecision carries the Source changed header 746ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 644ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 1329ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 660ms
     ✓ openDecision gate is null without the header 748ms
     ✓ openDecision gate ignores a Gate line below the header 907ms
     ✓ reads Test attempt from a tests pause 642ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 3394ms
     ✓ workflows fail before the lock keeps the waiting next label 372ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 653ms
     ✓ merged ship failure preserves label order while replacing stale next labels 513ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1048ms
     ✓ writes no row when status.jsonl does not exist 721ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 751ms
     ✓ aborts a rebase only when one is in progress 1843ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1061ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1166ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 660ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 3370ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 907ms
     ✓ --max-exceeded says a handover is due without any sentinel 742ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 594ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 647ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 746ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 384ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 488ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 375ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 351ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 347ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 597ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 1083ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 915ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 1061ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 914ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 1435ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 2756ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 2325ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 3696ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 3530ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1213ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1100ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1284ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 968ms
     ✓ skips an error file in the log folder that is a directory 1067ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1524ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1165ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1065ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 544ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 494ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 674ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 1217ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 662ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 637ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 443ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 918ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1099ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 614ms
     ✓ bkit workflows fail treats an empty --next-step as absent 534ms
     ✓ a debug run in SOAK mode always needs a handover 748ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 1840ms
       ✓ counts subagents of an earlier chat the run's session rows name 1508ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1394ms
       ✓ records no context block, and still closes, outside a Claude Code session 1736ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1681ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1713ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 3852ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 2406ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1808ms
     ✓ records ending held and publish false on the workflow-done row 1585ms
     ✓ defaults the close row to ending done 1409ms
     ✓ refuses an unknown ending 492ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 2446ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 1824ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 1594ms
     ✓ always writes the telemetry, whatever the runtime 1539ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 1169ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1541ms
     ✓ an unwritable stats path is logged and never fails the close 1252ms
     ✓ appends the completeness row before the workflow-done row 1232ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1402ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 1346ms
     ✓ writes one completeness row per close 2038ms
     ✓ leaves out the previous run's rows that share a second with this run's start 1329ms
     ✓ still closes when the completeness check throws 1361ms
     ✓ still closes when the completeness row write throws 1423ms
     ✓ refuses without status.jsonl and writes nothing 302ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1302ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 2810ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1336ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1356ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1619ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 2132ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1460ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1829ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1545ms
     ✓ --record-step writes the close step's row before workflow-done 1387ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1851ms
     ✓ --number without --outbox is a usage error 1308ms
     ✓ --flush is ship only 501ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1669ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1592ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1644ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1722ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 1903ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 581ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 573ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 5806ms
     ✓ --flush with nothing to record commits and pushes nothing 3768ms
     ✓ --flush carries the named worktree's logs into the dev commit 6749ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 7008ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 6070ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 4521ms
     ✓ closePr titles the PR by the record it carries 4838ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 22657ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 7343ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 7539ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 5541ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 4237ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4443ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 4806ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 5206ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 6725ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 17046ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4877ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 5161ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 7105ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 4880ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 4707ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 5935ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 5044ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 5631ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 4961ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 6335ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 5012ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 6798ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4941ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5723ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2947ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3602ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 7262ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 4595ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4359ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1761ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1300ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1452ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1857ms
       ✓ --ref, no push → route stop, no message 912ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1224ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 5492ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 4962ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 3735ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 4872ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 3632ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3919ms
     ✓ --push on dev never carries a row whose references name another feature 3698ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 3311ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 6239ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 3551ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1531ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 4385ms
     ✓ preserves unlanded file deletions and ledger additions on close 9281ms
     ✓ preserves dirty work and uncertain branch evidence during close 10457ms
     ✓ preserves a local feature ref changed after its cleanup proof 14045ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 7816ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 4334ms
     ✓ a close that landed releases the lock 5985ms
     ✓ removes the worktree before it releases the lock 4230ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 6399ms
       ✓ a second refused close for one FID reuses the open ship-close PR 19359ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 9872ms
       ✓ closePr refuses when the PR base is unknown 4984ms
     ✓ leaves a worktree no workflow created, and its branch, in place 5095ms
   ✓ bkit workflows promote (7)
     ✓ exits 12 when there is no versioned draft 380ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 379ms
     ✓ stamps the anchor from the runtime-resolved base commit 416ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 417ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 506ms
     ✓ names the branch, not the remote-tracking ref, in each URL 552ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1652ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 617ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 596ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 500ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1576ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 808ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 2278ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 1175ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 883ms
     ✓ a second run's record does not let this FID's close commit 1169ms
     ✓ record is present after workflows close and before the push 3405ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 4668ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4741ms
       ✓ a run closed by workflow-failed keeps no parked copy 5695ms
       ✓ a run closed by workflow-done keeps no parked copy 6033ms
       ✓ a FAILED run gets no row 5552ms
       ✓ a DONE run gets no row 4780ms
     ✓ failed handover from dev removes the record and keeps recorded paths 5058ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 584ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 541ms
     ✓ a run with no issue holds the prompt alone 653ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 1009ms
     ✓ --plan is appended when the file exists and skipped when it does not 819ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 1191ms
     ✓ a missing prompt file exits 13 490ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 548ms
     ✓ a grill file that was never appended is appended once, after a blank line 644ms
     ✓ a workflow with no grill file writes exactly the sections 518ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 2264ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 2129ms
     ✓ puts each --line after the summary, in flag order 2600ms
     ✓ refuses --final-return without --summary-file 325ms
     ✓ --summary prints the file and keeps a copy in --outbox 2932ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1310ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 347ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 562ms
     ✓ a resumed start with another session keeps the run's first link 818ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 674ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 3594ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 695387ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 577ms
     ✓ rejects missing explicit and ambiguous existing branch selections 801ms
   ✓ branches rebase: classification (32)
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 367ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1563ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1095ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 826ms
     ✓ a refused --continue carries git's own reason 1384ms
     ✓ --file records nothing for a refused rebase 986ms
     ✓ refuses a code conflict and aborts the rebase on the spot 980ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1432ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 998ms
     ✓ produces byte-identical output to merge=union 2969ms
     ✓ restores a trailing newline so the next append starts on its own line 2609ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1800ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 2469ms
     ✓ refuses a union that leaves a line which is not JSON 1434ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1499ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1912ms
     ✓ refuses a lockfile whose regenerate command fails 1292ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 2093ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 2466ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1729ms
     ✓ refuses and aborts when both sides changed the hand-written region 1139ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1333ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1803ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 2519ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1429ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1260ms
     ✓ refuses and aborts when a side deleted the install record 1943ms
     ✓ refuses a conflicted doc the repo's script does not list 1123ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 1283ms
     ✓ removes a stale sentinel when the rebase succeeds 1328ms
     ✓ exits 4 when no rebase is in progress 383ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1830ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1426ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 2293ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 4586ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 4992ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 2658ms
     ✓ refuses another feature's plan log and names the rule in the reason 1642ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 1471ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1604ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1554ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 1115ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1465ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 1662ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1520ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 967ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1537ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 2134ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1980ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1962ms
   ✓ branches anchor-stamp (19)
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 361ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 988ms
       ✓ skips (12) with no anchor 824ms
       ✓ skips (12) when the base is unreachable in this clone 878ms
       ✓ skips (12) when nothing landed since the base 1069ms
       ✓ runs (0) with the landed path count once dev moved 1787ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 1011ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1413ms
         ✓ compares with origin/dev when local dev is behind it 3096ms
         ✓ names the ref it skipped on when local dev and origin/dev match 1281ms
         ✓ errors (2) when --against is given as well 1349ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 2081ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 1401ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1460ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 2708ms
     ✓ runs exactly one git push 1963ms
     ✓ --set-upstream records the upstream 1726ms
     ✓ refuses with no branch checked out 1075ms
     ✓ --mode=dev refuses a feature checkout 1133ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 2648ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 3580ms
     ✓ --require-ci pushes as-is when dev has not moved 1485ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2584ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3953ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 981ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1286ms
     ✓ --mode=abort pushes when the branch has no open PR 1906ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 977ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 976ms
     ✓ --open-pr carries the MCP answer and skips gh 1313ms
     ✓ --mode=abort on dev pushes plainly without probing 1162ms
     ✓ rejects an unknown mode 1406ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 3972ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 2110ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 3017ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 4907ms
     ✓ skip-ci HEAD on the replay is refused 1712ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 4844ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 8080ms
     ✓ a level local dev is a plain push, recording nothing extra 4044ms
     ✓ a record with no commits pushes nothing 2498ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 2319ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 2797ms
     ✓ a rewritten branch is refused, never forced 2199ms
     ✓ refuses dev and main with exit 21 and pushes nothing 1500ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 2679ms
     ✓ refuses a detached HEAD (exit 5) 1839ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1980ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1993ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 2089ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 2619ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 1347ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 2964ms
     ✓ an up-to-date branch is a no-op 1586ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2872ms
     ✓ a fetch that fails exits 10 1626ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 2233ms
     ✓ scan-diff still reports a new skip when its test … 1168ms
     ✓ scan-diff reports a skip moved onto a different t… 1628ms
     ✓ scan-diff does not cancel a skip moved between am… 1502ms
     ✓ scan-diff does not spend an unchanged duplicate t… 1272ms
     ✓ scan-diff recognizes a renamed test file 1301ms
     ✓ scan-diff recognizes a suite moved into a differe… 1916ms
     ✓ scan-diff does not let unrelated additions hide a… 1433ms
     ✓ scan-diff attributes deletion to its old test ins… 1281ms
     ✓ scan-diff consumes each moved assertion once and … 1300ms
     ✓ scan-diff does not match identical assertions fro… 1184ms
     ✓ scan-diff does not match the same leaf test name … 1440ms
     ✓ scan-diff does not match a same-named test with d… 1518ms
     ✓ scan-diff does not match a same-named test with c… 1436ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1249ms
     ✓ --paths with no match exits 1 1137ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 809ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1714ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1723ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 1215ms
     ✓ --marker reads a diff over 1 MiB 1305ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1565ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1693ms
     ✓ scan-diff finds an added skip 1792ms
     ✓ scan-diff ignores a skip predating the base 1325ms
     ✓ scan-diff reports a disabled test with its line 1387ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1355ms
     ✓ scan-diff ignores a removed comment in a test file 1222ms
     ✓ scan-diff ignores an assertion moved within the file 1371ms
     ✓ scan-diff still reports a removed assertion 1322ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1233ms
     ✓ scan-diff finds an added pytest mark skip 1621ms
     ✓ scan-diff finds an added unittest skip 1493ms
     ✓ scan-diff finds an added bare skip call 1404ms
     ✓ scan-diff ignores a quoted skip in a documentation file 1595ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1381ms
     ✓ scan-diff ignores an assertion whose expectation changed 1188ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1194ms
     ✓ scan-diff reports a deleted test file 1354ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 1072ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 2252ms
     ✓ a title that already carries the marker is left alone 1837ms
     ✓ with no open PR: pushes the marker commit and edits no title 1698ms
     ✓ a re-run is deduped: no second marker commit 2169ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 2676ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 1141ms
     ✓ --title-set skips gh entirely 1787ms
     ✓ refuses dev and main (exit 21) 1324ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 6191ms
     ✓ publishes local code with a CI running head before bookkeeping 8002ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 10826ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 6462ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2852ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 4100ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2369ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2119ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 4055ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 3092ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 3824ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 2217ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 2080ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 1169ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 3652ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 3791ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 3762ms
     ✓ --merge-docs skips an empty bkit:generate script 2134ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1961ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 2695ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 3607ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 2124ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2670ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 4188ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 2026ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 1070ms
     ✓ exits 10 when the fetch fails 926ms
     ✓ refuses --merge-docs with --head, and an unknown --head 1206ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 3117ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 2271ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1931ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 2018ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 2734ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 4669ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 3187ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 2533ms
     ✓ a failed install stops ship (16) 2155ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 3132ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 2267ms
     ✓ exits 10 when the fetch fails 1502ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 939ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 6030ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 4121ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 3459ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 2306ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 8066ms
> [bkit] TRUNCATED HERE — 13 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1139ms
     ✓ reports undeclared and runs nothing with an empty script 1246ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1711ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1914ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 1255ms
> [bkit] TRUNCATED HERE — 22 lines omitted. Dropped content was NOT read.
     ✓ upgrade restores bkit's edited linear entry, keeps a consumer server, and check is then clean 20676ms
     ✓ upgrade restores bkit's edited jira entry, keeps a consumer server, and check is then clean 19865ms
     ✓ malformed .mcp.json fails install instead of being overwritten 2236ms
   ✓ #489 — install and upgrade leave the consumer's own files alone (4)
     ✓ an install with every host and cloud lane creates no template outside .bkit/templates/ 13275ms
> [bkit] TRUNCATED HERE — 100 lines omitted. Dropped content was NOT read.
     ✓ stays on origin/dev when local dev has diverged from it, and says so 1841ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1516ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 2207ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 1291ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 870ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ design installs dependencies like build and debug 1257ms
     ✓ plan installs dependencies like build and debug 1484ms
     ✓ design stops on a failed install (5) 1308ms
     ✓ plan stops on a failed install (5) 1396ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1281ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1416ms
     ✓ fails without minting when origin cannot be reached 438ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 1075ms
     ✓ reports a package manager that could not run (127) apart from a failed install 1571ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 3599ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 2616ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 3487ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 3249ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2721ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 4566ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 4775ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 4454ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 4402ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 8316ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 7192ms
> [bkit] TRUNCATED HERE — 35 lines omitted. Dropped content was NOT read.
     ✓ build: a submodule with a changed commit survives resume 10667ms
     ✓ build: a submodule with an inner edit survives resume 6576ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 4761ms
     ✓ build: a staged edit outside the record never rides into the carry commit 6009ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 5299ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 4913ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 5646ms
     ✓ build: a .worktrees entry that is a symlink to the main checkout is refused before any leftover is set aside 1208ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 1351ms
 ❯ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests | 1 failed) 183965ms
   ✓ protects every declared local test and gate entry point 8ms
   ❯ bkit:test:file runs every test file kind into a JUnit report (9)
     × node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 34537ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 10363ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 13211ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ node — with no report path the test file is left as it was 10850ms
     ✓ vitest — with no report path the test file is left as it was 6559ms
     ✓ a run naming files of two kinds is refused as a usage error 3963ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 6353ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 4783ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 4584ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 3851ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 36840ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 141385ms
   ✓ closed workflow runs do not supply a slop base to the full gate 1746ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 1449ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5957ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 3277ms
   ✓ helper progress charges an unknown holder matching its verified waiter 319ms
   ✓ helper progress clock failures (1)
     ✓ persists an expired unknown snapshot when the Linux boot identity cannot be read 732ms
   ✓ Darwin helper clock identity (5)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ rejects CI rounds without active matching debug selection 340ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 645ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 480ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 617ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 515ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 530ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 507ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 556ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 344ms
     ✓ runs at the checkout top from a subdirectory; the log path resolves against the caller's cwd 330ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 994ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 616ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 668ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 462ms
     ✓ PASS is 0 failures with or without reports 1186ms
     ✓ clears a previous attempt's reports before the gate runs 561ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 657ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 690ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 2374ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 804ms
     ✓ numbers runs within the workflow's active run and per step 3142ms
     ✓ tests run --file records the tested snapshot on its test-run row 1032ms
     ✓ a FAIL test-run row records each failing case as file and name 1054ms
     ✓ a PASS test-run row records no failed tests 3494ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 1518ms
     ✓ without --file no row is written and the output carries row null 971ms
     ✓ preserves the formal result when local evidence capture is unavailable 3591ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 4167ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 2646ms
     ✓ --since-pass-of skips failing runs and steps it does not name 3457ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1753ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1100ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 317ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 862ms
     ✓ changed-since refuses a sha that names no commit 331ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 862ms
     ✓ a deleted file that no file mentions passes and the log says so 640ms
     ✓ a failed importer search runs the whole check 848ms
     ✓ --changed-since=feature-base starts at the feature's start commit 984ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 351ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 512ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 599ms
     ✓ a failing required push gate leaves the failed marker 549ms
     ✓ uncommitted code blocks the receipt until it is committed 942ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 626ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 490ms
     ✓ a planned test absent from a loaded report is a missing gap 351ms
     ✓ a file that fails to load is a red of kind red-not-loaded 795ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 584ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 390ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1189ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 455ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 539ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1561ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 762ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 737ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 951ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 885ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 876ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 811ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 581ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 938ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 660ms
     ✓ green: lists each gap kind, with the runner output 766ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1337ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 740ms
       ✓ green clears an exception-only task from a human commit 472ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 671ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 861ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 643ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 456ms
     ✓ bkit tests red / green red exits 81 on a load give-up, runs no lint or test file and writes no red row 301ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 637ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 513ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 559ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 658ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ isolates two overlapping executed gates sharing requested output paths 11556ms
     ✓ keeps a queue-only contender from changing another gate's evidence 12518ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 14456ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 14602ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 6433ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 3337ms
     ✓ uses tested on a local formal row with no source discriminator 10534ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ diagnostic comparison keeps ambiguous original identities unknown 10521ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 19919ms
     ✓ diagnostic comparison runs each unchanged failed file once 6434ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 5731ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 2314ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 3639ms
     ✓ cannot verify a comparison when the runner edits the tracked source 4025ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 8668ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 6489ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 20816ms
     ✓ does not attribute a later report generation to the original suite 9292ms
     ✓ compares distinct classes in one file with one runner invocation 10843ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 10777ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 3121ms
     ✓ keeps gate generations separate across resume and reused log retries 6522ms
     ✓ recognizes passing reports and custom logs by captured provenance 6197ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 1378ms
     ✓ a failing file absent at the base commit is the branch's 643ms
     ✓ an undeclared bkit:test:file reads unknown 710ms
     ✓ a failed base install reads unknown and removes the worktree 865ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 997ms
     ✓ copies the worktreeCopy entries into the base checkout 998ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a CI run that cannot settle the base falls back to the local run 5502ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1020ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 1053ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 1038ms
     ✓ the base test run does not inherit the hooks-off git config 1203ms
> [bkit] TRUNCATED HERE — 45 lines omitted. Dropped content was NOT read.
     ✓ --tracker=linear --auto=cursor exits 0 and writes bkit.tracker.default=linear (matching pair) 4560ms
   ✓ #252 — install requires ≥1 module flag; check/upgrade take none (14)
     ✓ bare `bkit install` errors (≥1 module flag required) 3260ms
     ✓ bare `bkit` (no command) prints usage and exits 2 (usage error) 2457ms
     ✓ explicit `bkit help` prints the same usage and exits 0 3234ms
     ✓ `bkit check --claude` (stray module flag) errors 2815ms
     ✓ `bkit upgrade --claude` (stray module flag) errors 4573ms
     ✓ `bkit install --claude` ships root CLAUDE.md (redirect) 7688ms
     ✓ `bkit install --cursor` (no claude) ships NO CLAUDE.md, but ships AGENTS.md (core) 5960ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 83221ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 876ms
     ✓ names each net-new and worsened finding in the log and the JSON 570ms
     ✓ fails on a net score rise with no net count change 521ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 617ms
     ✓ treats a net score at or below 0.001 as float noise 555ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 609ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 656ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 530ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 535ms
     ✓ exits 4 on a dropped net field instead of silently passing 526ms
     ✓ exits 4 on no summary instead of silently passing 535ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 6651ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 1701ms
     ✓ a genuinely new finding fails the gate 1555ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1201ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1231ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 626ms
     ✓ explicit globs can select ignored prose and nested checkout files 355ms
     ✓ fails (exit 1) when vale reports alerts 330ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 464ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 530ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 425ms
     ✓ is a usage error when the commit cannot be read 333ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 467ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 447ms
     ✓ exits 1 naming the files outside, whatever the commit message says 455ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 788ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 556ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 478ms
> [bkit] TRUNCATED HERE — 43 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1312ms
     ✓ saves the failed job count without the capstone job 380ms
     ✓ a CI selection keeps the failed job names, capstone left out 874ms
     ✓ counts the capstone job when it is the only failed job 424ms
     ✓ saves no failed job count when no job failed 531ms
     ✓ filters branch and PR discovery by configured workflow and exact head 907ms
     ✓ freezes explicit workflow run attempt and all failed job pages 360ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1994ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1979ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 1922ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1860ms
     ✓ checks the named repository base and fails closed on missing evidence 765ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 553ms
     ✓ rejects MCP green runs from another workflow at the same head 467ms
     ✓ rejects MCP capstone jobs belonging to another run 771ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 799ms
     ✓ --fetch refreshes origin/<branch> before gating 848ms
     ✓ exit 12 failed steps (10)
       ✓ bkit.testing.ciGenerated adds steps to the floor 324ms
     ✓ --capstone-only (ship post-merge) (6)
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 785ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 321ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1155ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 743ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 1265ms
     ✓ a failed re-trigger push names the cause in the log 697ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1234ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 2368ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 946ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 844ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 859ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 840ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 649ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 1372ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1452ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1555ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 998ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 633ms
     ✓ dispatch --sha=0123456789abcdef0123456789abcdef0123456 is refused: the CI run is matched on the full 40-hex sha 431ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ --snapshot scopes its run list and dev lookups to --repo 620ms
     ✓ --snapshot without --repo leaves its run list unscoped 343ms
     ✓ a refused capstone records FAIL with its reason 383ms
     ✓ --capstone-only --record writes no ship-merge-ci row while CI still running: exit in-progress is not a verdict 546ms
     ✓ --wait (4)
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
   ✓ bkit runs context (21)
     ✓ BRIEF phases take the argument as the issue 537ms
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 664ms
     ✓ CI_DEV: a slug argument is the FID, on dev at origin/dev 343ms
     ✓ CI_DEV refuses the slug "a/b" (exit 9) 394ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 978ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 876ms
     ✓ debug: a green test run beside a failed run of another workflow yields no run (8) 419ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 995ms
     ✓ debug: a failure test run is a failed run 542ms
     ✓ debug: a timed_out test run is a failed run 507ms
     ✓ debug: a startup_failure test run is a failed run 609ms
     ✓ debug: a test run still in progress or cancelled is not returned 432ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 499ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 581ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 866ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 789ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 1313ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 1028ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 762ms
     ✓ --file and --step go together 482ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3714ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 783ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 698ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 657ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 873ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 1284ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 1133ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 1055ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ requires local evidence for the Build producer named by its clamp log 1015ms
     ✓ finishes validated CI evidence rounds without local clamp records 622ms
     ✓ finishes a CI round only with its own failed job count 701ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 527ms
     ✓ done --group writes group on the row 398ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 628ms
     ✓ carries extra fields, parsed as JSON when they are JSON 439ms
     ✓ reports a failed commit with exit 8 without writing the row 472ms
     ✓ a failed commit leaves no row staged in the index 407ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 671ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 546ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 642ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 461ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 642ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 385ms
     ✓ --ref reads the status file as committed on that ref, not from disk 473ms
     ✓ --ref exits 3 when the ref does not carry the status file 450ms
     ✓ fails on a placeholder left in the artifact 390ms
     ✓ fails when the row's verdict differs from the artifact's 368ms
     ✓ fails when the row does not list the artifact, or carries another attempt 402ms
     ✓ fails on a missing artifact 420ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 475ms
   ✓ bkit steps gate checks attempt / strategy / scope where the step writes them (8)
     ✓ fails a diagnose row missing its strategy, passes with it 462ms
     ✓ fails a run-tests row missing its scope, and an empty scope 541ms
   ✓ placeholderLines (8)
     ✓ flags the short label left at PENDING in **Root cause:** PENDING 307ms
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ posts, records the engine-action row before the step row, and commits both 941ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1877ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 816ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 363ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 718ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 609ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 392ms
     ✓ --attempt-of checks the row carries the derived counter 361ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
> [bkit] TRUNCATED HERE — 64 lines omitted. Dropped content was NOT read.
     ✓ an empty bkit:generate script counts as undeclared 647ms
     ✓ a step that is not a code step never runs bkit:generate 697ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 2281ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1844ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 2247ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 1337ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 2205ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 2288ms
     ✓ --commit=none does not run bkit:generate 312ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 1287ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 1155ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 1532ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 1505ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 2150ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 2914ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2954ms
     ✓ refuses steps done for build-plan-tests in the build workflow 442ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1194ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 471ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 996ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 766ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 146905ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 442ms
     ✓ fails with a fetch error when there is no origin to rebase onto 889ms
     ✓ low disk (2)
       ✓ stops before minting when free disk stays under bkit.workflows.minFreeGb after the max steps 392ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ keeps the marker when the worktree directory was deleted by hand, and prunes its entry 390ms
     ✓ tells a caller inside the removed worktree where to cd 426ms
     ✓ fails with its own exit code when git cannot remove a marked path 356ms
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 1340ms
> [bkit] TRUNCATED HERE — 52 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 2487ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2782ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 2085ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 2089ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 2395ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 1208ms
     ✓ runs the full gate for replayed debug code 1879ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 2540ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1844ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1827ms
     ✓ a push that fails without a server answer is returned once, never retried 1588ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 2633ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1402ms
     ✓ lands from a clone whose fetch refspec omits dev 2097ms
     ✓ build throwing stops the landing and removes the throwaway checkout 487ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 585ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 530ms
     ✓ staging failure: exit 4 and no commit is created, no false success 410ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 505ms
     ✓ a --month that is not six digits is refused and commits nothing 303ms
> [bkit] TRUNCATED HERE — 78 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 509ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 432ms
       ✓ real appended decision revisions reach only their run summary after resume 1539ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 52010ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 6847ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 4071ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1449ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1700ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1271ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3176ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1796ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1933ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (30 tests) 47567ms
   ✓ verified incremental push gates (30)
     ✓ keeps the later failure when two full gates overlap on the same commit 3754ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3750ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 416ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 466ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 482ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3384ms
     ✓ does not fall back through a malformed later success receipt 1746ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1150ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1239ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 2155ms
     ✓ a gate that has not finished leaves no failed receipt 1125ms
     ✓ the restore step leaves another worktree's .failed file alone 1043ms
     ✓ a pending attempt whose process is gone is not treated as running 3440ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 3466ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 927ms
     ✓ does not record a committed tree 725ms
     ✓ records no proof for a failed gate or lighter gate 1336ms
     ✓ requires integration proof when integration is declared 1866ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2559ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1608ms
     ✓ counts files committed since --base 969ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 1130ms
     ✓ runs nothing and exits 0 when no file changed 854ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 740ms
> [bkit] TRUNCATED HERE — 53 lines omitted. Dropped content was NOT read.
     ✓ refuses a PR from dev, main, or the base itself 553ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 327ms
     ✓ retries a failed create once, and exits 5 when it fails twice 499ms
     ✓ exits 80 with the title and body when gh needs auth (exit 4) or is missing 322ms
     ✓ prs open still opens against any other base 321ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ --state=all prefers OPEN, then MERGED, and never picks CLOSED 351ms
     ✓ reports a CI-suppressing token in the title, any spelling, else null 394ms
     ✓ exits 4 when gh errors and 80 when it needs auth 388ms
   ✓ bkit prs scan-body (10)
     ✓ passes a deliberate token in the SUBJECT with a clean body (docs-only close) 340ms
     ✓ a failed --remote-ref fetch is logged and the local commit is still scanned 304ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 660ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 583ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 518ms
     ✓ prs merge fails loudly when the base changed between the check and the merge 309ms
     ✓ exits 80 when gh needs auth, and 2 on a bad --number 332ms
   ✓ bkit prs update-branch --only-if-required (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ updates when the repo cannot be resolved 318ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 564ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 390ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/tracker.test.ts (112 tests) 34074ms
   ✓ best effort comment friction (4)
     ✓ continues after friction and diagnostic writes fail without recursion 307ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 534ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2831ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ classifies attention and terminal reports from structured purpose 325ms
     ✓ rolls over after intervening comments external edits and deletion 369ms
     ✓ uses exact new comment after a failed eligibility read 358ms
   ✓ bounded nonfatal publication (10)
     ✓ preserves a human correction after lost append recognition and a later report 300ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 430ms
     ✓ reserves new comment opportunity within total delivery budget 926ms
     ✓ contains preparation state lock and reconciliation exceptions 313ms
     ✓ attempts independent attention after routine uncertainty 468ms
     ✓ seals an acknowledged segment after a postflight intervening comment 309ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 640ms
     ✓ invalidates missing corrupt and unsupported progress cache 1478ms
     ✓ contains cache read and write failures as standalone degradation 472ms
     ✓ uses legacy receipts and contains receipt failures 344ms
     ✓ skips issue-less runs and tracker none 326ms
     ✓ records an engine-action row and skips the same key + body on a re-run 473ms
> [bkit] TRUNCATED HERE — 41 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (7 tests) 23133ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 1486ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 1587ms
> [bkit] TRUNCATED HERE — 39 lines omitted. Dropped content was NOT read.
   ✓ bkit status — integration (4)
     ✓ exits 0 and prints [bkit-status] prefix 853ms
     ✓ writes zero files (purely read-only — write-set assertion) 929ms
     ✓ reports installed hosts (at minimum claude and cursor on a fresh consumer) 747ms
     ✓ reports opencode as absent when .opencode/ does not exist 773ms
> [bkit] TRUNCATED HERE — 21 lines omitted. Dropped content was NOT read.
     ✓ checks the run proof before skipping an issue-less call 386ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 2398ms
     ✓ a failed read prints done false and the transition of the given --label set 560ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 498ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (204 tests) 72727ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 555ms
     ✓ decisions skip exits 1 and names the fact for a Gate: FAIL header 332ms
     ✓ decisions skip exits 1 when the Source changed header is missing 327ms
     ✓ decisions skip exits 1 when an item is not Accept 493ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 648ms
     ✓ base check all in adopt mode adds the merge sentence 326ms
     ✓ a used-up limit with failures also red on dev recommends Decide even when the last round made progress 344ms
     ✓ Try again is offered for every base verdict 1610ms
     ✓ base check prints how many failing tests are also red on base 360ms
   ✓ bkit decisions apply --by=owner and pending (14)
     ✓ a multi-line --reason-file reaches only the decisions.jsonl rationale 313ms
> [bkit] TRUNCATED HERE — 60 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 735ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2257ms
     ✓ a refused dev push is logged, never fails the close 2480ms
     ✓ an unreachable remote is logged, never fails the close 855ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 12760ms
   ✓ ledger selection boundaries (6)
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ all-months bookkeeping requires an explicit caller allowance 592ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2591ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 455ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5666ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 9253ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 857ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1366ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 557ms
     ✓ challenge gate without --base sizes only the branch's own lines 606ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 11384ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ releases only its delivery token on every exit 342ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 360ms
     ✓ with no status log, a lock of any age is reclaimed as orphaned 302ms
   ✓ bkit locks release (6)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ a host-made linked worktree holds the run 478ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1399ms
     ✓ runGit names ENOBUFS when output passes the limit 1981ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 2872ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 482ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1170ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 11256ms
   ✓ runLines (5)
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 841ms
     ✓ passes every rule on a clean head 417ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 399ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 4257ms
   ✓ bkit counters route --point (9)
> [bkit] TRUNCATED HERE — 154 lines omitted. Dropped content was NOT read.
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
> [bkit] TRUNCATED HERE — 30 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/repo/test-file-script.integration.test.ts > bkit:test:file runs every test file kind into a JUnit report > node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed
AssertionError: ▶ bkit-test-awake
  ▶ live-process
    ✔ shell cancellation retries an unavailable first lookup for SIGTERM (2411.145792ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGINT (1429.154375ms)
    ✔ shell cancellation retries an unavailable first lookup for SIGHUP (1324.49825ms)
    ✔ shell cancellation bounds persistent lookup failure and reports it (1081.642625ms)
    ✔ direct cancellation waits for SIGTERM cleanup (509.718542ms)
    ✔ shell cancellation waits for SIGTERM cleanup (791.850042ms)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
    ✔ shell cancellation preserves a nested machine-lock owner (2513.405375ms)
    ✔ nested shell cancellation preserves a nested machine-lock owner (2328.71275ms)
    ✔ a hard process-group timeout reaches a shell command during cleanup (524.2095ms)
    ✔ a Ctrl-C from the terminal is not sent again, but a --shell chain still waits for its descendants (1439.572875ms)
    ✔ non-macOS platform selection runs commands without sleep prevention (279.863333ms)
    ✔ hard timeout escalation reaches a command that ignores TERM (549.889666ms)
    ✔ forwards POSIX cancellation to the command and releases the assertion (483.716667ms)
  ✔ live-process (20986.695959ms)
  ▶ worker-pool
    ✔ cancellation fixture reports captured wrapper diagnostics on failure (5614.807708ms)
    ✔ cancellation diagnostics test cleans up inner detached processes when the nested run times out (11422.57ms)
    ✔ cancellation fixture reports exit state and markers when a failed wrapper exits without stderr (1090.917334ms)
    ✔ cancellation fixture omits diagnostics on passing runs that emit expected wrapper stderr (2037.475791ms)
    ✔ cancellation failure attaches wrapper diagnostics to the JUnit testcase failure element (4391.665875ms)
    ✔ shell cancellation reads complete readiness JSON when publication is interrupted (1763.038625ms)
    ✔ preserves arguments, output and nonzero exit status (422.373375ms)
    ✔ runs an entire shell chain and retains its failure (283.233083ms)
    ✔ reports a missing command as 127 (182.924083ms)
    ✔ requires a command (219.28625ms)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
    ✔ --stopped-file is created when the hold limit stops the command, and not when the command finishes first (2315.447083ms)
    ✔ --stopped-file that cannot be written still stops the command at the hold limit (1828.888792ms)
    ✔ --pass-fds naming a descriptor that is not open fails with the usage error (221.598416ms)
    ✔ --hold-s and --grace-s need whole numbers (1395.737125ms)
    ✔ holds a real macOS assertion only while the command runs (558.464625ms)
    ✔ worker-thread test timeout cleans up nested detached processes and temp directories (4127.472875ms)
    ✖ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (7516.864084ms)
    ✔ nested cancellation teardown does not signal exited wrapper pids after clean inner completion (7232.936459ms)
  ✖ worker-pool (29946.427375ms)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
ℹ suites 3
ℹ pass 40
ℹ fail 1
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 31457.092083

✖ failing tests:

test at scripts/ci/bkit-test-awake.test.mjs:845:15
✖ queued cancellation tests keep their full per-test timeout budget when earlier siblings are slow (7516.864084ms)
  AssertionError [ERR_ASSERTION]: ▶ bkit-test-awake
    ▶ live-process
      ✔ direct cancellation waits for SIGTERM cleanup (1961.14ms)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
  ℹ suites 3
  ℹ pass 2
  ℹ fail 0
  ℹ cancelled 1
  ℹ skipped 0
  ℹ todo 0
  ℹ duration_ms 7284.502167
  
  ✖ failing tests:
  
  test at slow-siblings.cjs:41:29
  ✖ direct cancellation waits for SIGINT cleanup (2790.455791ms)
    'test timed out after 2500ms'
  
  
> [bkit] TRUNCATED HERE — 31 lines omitted. Dropped content was NOT read.


 Test Files  1 failed | 78 passed (79)
   Affected  79 of 269 test files (related to 12 files)
      Tests  1 failed | 5789 passed | 3 skipped (5793)
   Start at  20:08:59
   Duration  1330.24s (tests 99%, import 1%)
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1181ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5424ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2202ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 487ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ runs local gates only after current-generation remediation or soak 1642ms
   ✓ bkit tests run (14)
     ✓ a gate exiting 75 with no status file is a gate failure, not a lock wait 327ms
     ✓ a tests-lock refusal in the status file exits 4 with no verdict 338ms
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 345ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 338ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 349ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 362ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 370ms
     ✓ the package runner itself missing could not run either (exit 4, 127 in the log) 313ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 605ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 320ms
     ✓ FAIL with no report: failures null and a hint naming the folder, never a guessed count 328ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 562ms
     ✓ PASS is 0 failures with or without reports 663ms
     ✓ clears a previous attempt's reports before the gate runs 320ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 368ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 419ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1766ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 569ms
     ✓ numbers runs within the workflow's active run and per step 1803ms
     ✓ tests run --file records the tested snapshot on its test-run row 828ms
     ✓ a FAIL test-run row records each failing case as file and name 766ms
     ✓ a PASS test-run row records no failed tests 1788ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 636ms
     ✓ without --file no row is written and the output carries row null 340ms
     ✓ preserves the formal result when local evidence capture is unavailable 1951ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 2271ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1544ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2739ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1786ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 1222ms
     ✓ --since-pass-of needs --file, --workflow and --changed-since 356ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 1055ms
     ✓ changed-since refuses a sha that names no commit 452ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 1093ms
     ✓ a deleted file that no file mentions passes and the log says so 840ms
     ✓ a failed importer search runs the whole check 1175ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1228ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 359ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 880ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 738ms
     ✓ a failing required push gate leaves the failed marker 662ms
     ✓ uncommitted code blocks the receipt until it is committed 1205ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 779ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 638ms
     ✓ a planned test absent from a loaded report is a missing gap 563ms
     ✓ a file that fails to load is a red of kind red-not-loaded 831ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 677ms
     ✓ no bkit:test:file script exits 3 and still records the blobs with enforced false 376ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 1094ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 533ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 535ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1733ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 716ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 687ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 1000ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 982ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 1136ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 1160ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 590ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 1144ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 787ms
     ✓ green: lists each gap kind, with the runner output 902ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1470ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 609ms
       ✓ green clears an exception-only task from a human commit 427ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 827ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 672ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 579ms
     ✓ refuses tests red when a merge-union duplicate or older build-plan-tests row appears after build-tests-red in file order 334ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 587ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 596ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 584ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 664ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 643ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 80361ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 820ms
     ✓ names each net-new and worsened finding in the log and the JSON 663ms
     ✓ fails on a net score rise with no net count change 628ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 694ms
     ✓ treats a net score at or below 0.001 as float noise 597ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 704ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 387ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 651ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 662ms
     ✓ exits 4 on a dropped net field instead of silently passing 626ms
     ✓ exits 4 on no summary instead of silently passing 688ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 9144ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2969ms
     ✓ a genuinely new finding fails the gate 1529ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 2303ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1566ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 684ms
     ✓ explicit globs can select ignored prose and nested checkout files 335ms
     ✓ exits 6 on a vale runtime error 303ms
   ✓ bkit ci prose — write-good restore (3)
     ✓ copies write-good from the main worktree into a linked one, without vale sync 362ms
     ✓ fails when vale sync cannot restore the required styles 320ms
   ✓ bkit ci skip-token (3)
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 595ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 395ms
     ✓ is a usage error when the commit cannot be read 336ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 409ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 524ms
     ✓ exits 1 naming the files outside, whatever the commit message says 1050ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 1202ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 592ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 456ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ refuses an audit template that gains a second bkit:end line, beside one changed only below its bkit:end 1203ms
     ✓ refuses docs/templates/bkit-plan.md changed only below its bkit:end, beside an audit template changed only below 624ms
     ✓ refuses docs/templates/sub/bkit-audit-x.md changed only below its bkit:end, beside an audit template changed only below 516ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 595ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 596ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 633ms
     ✓ --target=main refuses a change to an audit template's project section only 832ms
     ✓ --target=main accepts a plans-only range 543ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 724ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 609ms
     ✓ --target=main is not proven a min push when origin/main does not resolve 409ms
     ✓ without --target, an audit-only range is still a min push 406ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 581ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 459ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 616ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 547ms
     ✓ --target=main refuses a new audit template with no bkit markers even when minPushPaths matches docs/** 423ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 534ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 531ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 558ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 486ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 562ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 468ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 437ms
     ✓ --target=main is not proven a min push when only a local branch named origin/main exists 349ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 762ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 838ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (204 tests) 46794ms
   ✓ bkit decisions skip (9)
     ✓ decisions skip exits 0 when all five conditions hold 302ms
     ✓ decisions skip exits 1 when an item is not Accept 309ms
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 478ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun true and rerunFrom for a pause that only asks about a red gate 361ms
     ✓ counts prints gateRerun false when an item stands beside the loop question 455ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 550ms
     ✓ recommends Decide when the last round changed no source 481ms
     ✓ recommends Try again when the last round made progress 609ms
     ✓ writes Source changed and Gate into the engine file for a verify pause with no loop 487ms
     ✓ Try again is offered for every base verdict 1008ms
     ✓ base check prints how many failing tests are also red on base 305ms
   ✓ decision provenance on new pauses (6)
     ✓ strict new recommendation checks preserve both historical pause layouts 329ms
     ✓ new recommendations reject invalid steps and preserve unresolved blockers 483ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 977ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 589ms
   ✓ bkit decisions route (8)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 4866ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 2690ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 3360ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1873ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 2162ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1332ms
     ✓ TESTS_LOOP decision file allows Sensitive files items and routes Fix now 666ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 2524ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 806ms
   ✓ bkit decisions counts --loop for the debug fix and soak loops (2)
     ✓ decisions counts --loop=fix and --loop=soak return askNow false on closing progress including attempt equals max and render Q1 with Stop first and zero strategy lines when stuck or worse 470ms
 ✓ .bkit/core/engine/audits/templates/husky-pre-push.integration.test.ts (156 tests) 267247ms
   ✓ .husky/pre-push delete-only push (6)
     ✓ .bkit/templates/.husky/pre-push: a delete mixed with an update → gates still run 491ms
     ✓ .bkit/templates/.husky/pre-push: empty stdin → gates still run 397ms
     ✓ .husky/pre-push: a delete mixed with an update → gates still run 696ms
     ✓ .husky/pre-push: empty stdin → gates still run 471ms
   ✓ .husky/pre-push log (8)
     ✓ .bkit/templates/.husky/pre-push: first and last lines name the log 358ms
     ✓ .husky/pre-push: first and last lines name the log 375ms
     ✓ .husky/pre-push: the hook body runs once 507ms
   ✓ .husky/pre-push already-tested push (bkit repo only) (12)
     ✓ annotated tag on a commit origin holds → exits 0 without running a gate 662ms
     ✓ tag delete alongside that tag → still skipped 647ms
     ✓ tag on a commit no origin branch holds → gates run 1077ms
     ✓ tag pushed with a branch → gates run 973ms
     ✓ release branch with the files of origin/dev → exits 0 without running a gate 661ms
     ✓ release branch and a tag, both already tested → still skipped 764ms
     ✓ branch with files no origin dev / main tip has → gates run 944ms
     ✓ dev push with the files origin/dev already has → gates run 926ms
     ✓ main push with the files origin/main already has → gates run 1009ms
     ✓ no origin dev / main ref fetched → a branch push gates 1166ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a release branch push 925ms
     ✓ .bkit/templates/.husky/pre-push: the shipped hook gates a tag-only push 913ms
   ✓ .husky/pre-push CI-suppressor guard (16)
     ✓ .bkit/templates/.husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 958ms
     ✓ .bkit/templates/.husky/pre-push: the open-PR block names bkit branches push, not a raw git push 975ms
     ✓ .bkit/templates/.husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 957ms
     ✓ .bkit/templates/.husky/pre-push: HEAD without a token → the gates run 1316ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2182ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 2219ms
     ✓ .bkit/templates/.husky/pre-push: no integration gate declared → the unit gate runs 1673ms
     ✓ .bkit/templates/.husky/pre-push: integration gate declared → it runs in place of the unit gate 1224ms
     ✓ .husky/pre-push: HEAD carrying [skip ci] with an open PR → blocked before any gate 1662ms
     ✓ .husky/pre-push: the open-PR block names bkit branches push, not a raw git push 1189ms
     ✓ .husky/pre-push: the full-page PR lookup block names bkit branches push, not a raw git push 1411ms
     ✓ .husky/pre-push: HEAD without a token → the gates run 1274ms
     ✓ .husky/pre-push: [skip ci] bookkeeping only on top of the remote head, open PR → allowed, gates run 2129ms
     ✓ .husky/pre-push: [skip ci] head that also changes code, open PR → blocked before any gate 1839ms
     ✓ .husky/pre-push: no integration gate declared → the unit gate runs 1279ms
     ✓ .husky/pre-push: integration gate declared → it runs in place of the unit gate 1115ms
   ✓ .husky/pre-push tmp/ prune (6)
     ✓ .bkit/templates/.husky/pre-push: adopted script → old tmp/ files go, then the gates run 707ms
     ✓ .bkit/templates/.husky/pre-push: no adopted script → tmp/ untouched, gates still run 579ms
     ✓ .bkit/templates/.husky/pre-push: failing prune → warns, push not blocked 540ms
     ✓ .husky/pre-push: adopted script → old tmp/ files go, then the gates run 691ms
     ✓ .husky/pre-push: no adopted script → tmp/ untouched, gates still run 604ms
     ✓ .husky/pre-push: failing prune → warns, push not blocked 649ms
   ✓ .husky/pre-push disk prune (6)
     ✓ .bkit/templates/.husky/pre-push: every gate passes → the disk prune is the last call 540ms
     ✓ .bkit/templates/.husky/pre-push: a gate fails → no disk prune 545ms
     ✓ .bkit/templates/.husky/pre-push: the disk prune fails → warns, push not blocked 702ms
     ✓ .husky/pre-push: every gate passes → the disk prune is the last call 636ms
     ✓ .husky/pre-push: a gate fails → no disk prune 994ms
     ✓ .husky/pre-push: the disk prune fails → warns, push not blocked 598ms
   ✓ .husky/pre-push template fast checks (6)
     ✓ the register runs before any gate, with the pushed dev commit 665ms
     ✓ a stale register stops the push before any gate runs 592ms
     ✓ bkit check fails → the push stops before any gate runs 460ms
     ✓ the dependency audit runs before any gate, when its script is present 727ms
     ✓ no dependency-audit script → skipped, the gates still run 577ms
     ✓ no register script → skipped, the gates still run 458ms
   ✓ .husky/pre-push slop base (8)
     ✓ .bkit/templates/.husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1024ms
     ✓ .bkit/templates/.husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 742ms
     ✓ .bkit/templates/.husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 951ms
     ✓ .bkit/templates/.husky/pre-push: no resolver adopted → the gate keeps the default base 748ms
     ✓ .husky/pre-push: dev push → resolver in local mode on the pushed commit; the gate gets its base 1121ms
     ✓ .husky/pre-push: non-dev push → no resolver call, the gate keeps the default base 987ms
     ✓ .husky/pre-push: failed run lookup → loud warning, origin/dev as the base, push goes on 1087ms
     ✓ .husky/pre-push: no resolver adopted → the gate keeps the default base 839ms
   ✓ graphify register pre-push gate (18)
     ✓ push to another branch → no check, push goes on 835ms
     ✓ revert push to dev → no check, push goes on 430ms
     ✓ branch with an open PR into dev, register stale → blocked, check-at on the pushed commit 338ms
     ✓ branch with an open PR into dev, register current → push goes on 322ms
     ✓ branch with no open PR → no check, push goes on 690ms
     ✓ branch push, gh not installed → loud NOT-checked warning, push goes on 381ms
     ✓ branch push, gh installed but pr list fails → loud NOT-checked warning, push goes on 622ms
     ✓ a push that does not update the checked-out branch → no PR lookup, no check 512ms
     ✓ revert push of a branch with an open PR → no check 439ms
     ✓ an older hook copy (no BRANCH / PUSH_BRANCH_SHA) → the checked-out branch and HEAD stand in 929ms
     ✓ .husky/pre-push: push to dev → the register gate checks the pushed commit and blocks 963ms
     ✓ .husky/pre-push: push to a feature branch → the register gate does not run 1042ms
     ✓ .husky/pre-push: push of the checked-out branch with an open PR → the gate checks the pushed commit 1266ms
   ✓ .husky/pre-push min push (42)
     ✓ .bkit/templates/.husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 5307ms
     ✓ .bkit/templates/.husky/pre-push: a checked empty trigger uses minimum validation 5311ms
     ✓ .bkit/templates/.husky/pre-push: a remote code head without checked evidence still runs the full gate 3175ms
     ✓ .bkit/templates/.husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 8121ms
     ✓ .bkit/templates/.husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 3174ms
     ✓ .bkit/templates/.husky/pre-push: a code file in the push → the full gate 3076ms
     ✓ .bkit/templates/.husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 3075ms
     ✓ .bkit/templates/.husky/pre-push: the dev-push block names bkit branches push, not a raw git push 3203ms
     ✓ .bkit/templates/.husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 3734ms
     ✓ .bkit/templates/.husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 3953ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 4944ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 4282ms
     ✓ .bkit/templates/.husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 4134ms
     ✓ .bkit/templates/.husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 4102ms
     ✓ .bkit/templates/.husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 3534ms
     ✓ .bkit/templates/.husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 3146ms
     ✓ .bkit/templates/.husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 3499ms
     ✓ .bkit/templates/.husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 3025ms
     ✓ .bkit/templates/.husky/pre-push: code to dev with a clean head → not blocked, full gate 3358ms
     ✓ .husky/pre-push: checked code followed by bookkeeping runs only the minimum gate 5538ms
     ✓ .husky/pre-push: a checked empty trigger uses minimum validation 6728ms
     ✓ .husky/pre-push: a remote code head without checked evidence still runs the full gate 3115ms
     ✓ .husky/pre-push: code on another outgoing ref prevents a bookkeeping shortcut 7983ms
     ✓ .husky/pre-push: plan logs and ledgers only → bkit:gate:min, not the full gate 3915ms
     ✓ .husky/pre-push: a code file in the push → the full gate 2867ms
     ✓ .husky/pre-push: code to dev under a [skip ci] head → blocked before any gate 3193ms
     ✓ .husky/pre-push: the dev-push block names bkit branches push, not a raw git push 3441ms
     ✓ .husky/pre-push: min push to dev under a [skip ci] head → allowed, light gate 4570ms
     ✓ .husky/pre-push: audit report to dev under a [skip ci] head → allowed, light gate 3412ms
     ✓ .husky/pre-push: audit-template project section to dev under a [skip ci] head → allowed, light gate 4901ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → blocked before any gate 2736ms
     ✓ .husky/pre-push: audit-template project section to main under a [skip ci] head → blocked before any gate 3031ms
     ✓ .husky/pre-push: plans-only change to main under a [skip ci] head → allowed, light gate 2914ms
     ✓ .husky/pre-push: one push updating dev and main with an audit-only [skip ci] head → blocked before any gate 2388ms
     ✓ .husky/pre-push: audit report to main under a [skip ci] head → the dev-only audit sentence is printed 2247ms
     ✓ .husky/pre-push: code to main under a [skip ci] head → blocked, no claim that audit files were named 2385ms
     ✓ .husky/pre-push: [skip ci] push to main with no origin/main → blocked, no claim that audit files were named 2107ms
     ✓ .husky/pre-push: code to dev with a clean head → not blocked, full gate 2560ms
     ✓ .husky/pre-push: a min push skips bkit's dist and actionlint checks 1976ms
     ✓ .husky/pre-push: a code push still runs them 2002ms
     ✓ .husky/pre-push: a push to dev checks the commit pushed to dev, which wins over the branch commit 2892ms
     ✓ .husky/pre-push: a push with no dev or branch commit runs the dist check with no argument 2306ms
   ✓ .husky/pre-push direnv (11)
     ✓ trusted .envrc → the gate sees its variables 998ms
     ✓ untrusted .envrc → blocked before bkit check, names direnv allow 351ms
     ✓ trusted .envrc that fails to load prints the cause, not "not trusted" 392ms
     ✓ untrusted .envrc still prints the direnv allow line 430ms
     ✓ no .envrc → no direnv call 643ms
     ✓ direnv not on PATH → gates run, no warning 1786ms
     ✓ CI set → no direnv call 681ms
     ✓ delete-only push through direnv exec → exit 0, no gate 547ms
     ✓ trusted .envrc → .bkit/.env tooling keys do not reach the gate 1036ms
     ✓ trusted .envrc → spaced and colon .bkit/.env keys do not reach the gate 994ms
     ✓ no .bkit/.env, BKIT_GH_TOKEN exported by the pushing shell → the gate does not see it 1787ms
   ✓ the gate's vitest run (1)
     ✓ the gate's vitest run does not inherit BKIT_PRE_PUSH_LOGGED 3159ms
   ✓ .husky/pre-push PR conflict (16)
     ✓ open PR whose base conflicts → blocked before bkit check, names the file 2094ms
     ✓ open PR that merges cleanly → gates run, no message 2286ms
     ✓ no open PR → no fetch, gates run 1983ms
     ✓ gh not on PATH → warns, gates run 1643ms
     ✓ gh not on PATH → warns, gates run for both hook copies 1713ms
     ✓ base fetch fails → warns, gates run 1976ms
     ✓ dev push → no PR lookup 1528ms
     ✓ min push of a conflicting PR → blocked 2055ms
     ✓ BKIT_PR_CONFLICT_CHECK=false on a conflicting PR → no fetch, off line, gates run 1884ms
     ✓ open PR whose only conflict is a merge=union ledger → blocked 2988ms
     ✓ single-branch fetch refspec → checks the fetched base, no false block 2170ms
     ✓ fork PR with the same head branch name → ignored, gates run 1935ms
     ✓ shallow clone → no base fetch, warns, gates run 2419ms
     ✓ fork contributor's own PR with a skip-ci head → blocked by the CI-suppressor guard 1946ms
     ✓ full page of fork PRs with a skip-ci head → CI-suppressor guard does not read it as no open PR 1760ms
     ✓ fork PRs past gh's page limit → same-repo PR still found, conflict blocked 2110ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 39902ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 413ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 336ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 347ms
     ✓ path containing a space is staged and committed 307ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 356ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 342ms
     ✓ --mode=stage stages the sweep but creates no commit 368ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 1043ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 555ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 522ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 431ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 435ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 398ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 488ms
     ✓ commits a deleted literal file and a filename beginning with two dots 600ms
     ✓ commits a new dangling symlink as one file 415ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 363ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 348ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 513ms
     ✓ --path records its commit on the run's record, like every other commit mode 744ms
     ✓ a recorded ledger commits only the rows the run appended 716ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 947ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 720ms
     ✓ commitBookkeeping refuses when a recorded path changed 480ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 530ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 587ms
     ✓ under --mode=commit counts the squashed paths as something to commit 521ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 326ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 324ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 328ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 426ms
     ✓ a source file in the range: exit 7, path listed 302ms
     ✓ another FID's plan file in the range: exit 7 343ms
     ✓ from not an ancestor of to: exit 7 303ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 3573ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 671ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 324ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 384ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 397ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 597ms
     ✓ real ledger append refuses supplied attribution without changing bytes 584ms
     ✓ an agent revision of an owner decision key is refused before any write 317ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 895ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-parity.integration.test.ts (386 tests) 50107ms
   ✓ codex gateguard — complete patches and shell (1)
     ✓ routes Codex complete patches and initial shell commands 800ms
   ✓ gateguard parity — rendered shell advice (3)
     ✓ keeps rendered classification advice and acknowledgement equivalent 2765ms
     ✓ keeps a fetch-plus-edit command advised within each host budget 568ms
     ✓ bounds rendered cold-start time and complete response size 1982ms
   ✓ edit tiers › a live hook or permission file edit is a hard deny on all five hosts 1234ms
   ✓ edit tiers › an edit to the Antigravity hooks.json or a Codex rules file is a hard deny 1266ms
   ✓ edit tiers › an edit to bkit's own hook sources, shipped settings or a template copy is not a live file 2053ms
   ✓ edit tiers › a ledger hand edit is a hard deny 1221ms
   ✓ edit tiers › a .github/workflows edit is refused once, then runs 1457ms
   ✓ edit tiers › a write in a system temp folder is refused once, then runs with no checklist 1530ms
   ✓ edit tiers › a write outside the repo and outside the system temp folders is refused once, then its retry carries the checklist 1605ms
   ✓ scratch › an edit or create under the repo-root tmp/ gets no checklist on all five hosts, while src/tmp/ still does 1163ms
   ✓ scratch › a docs, agent-read or gate-config path under tmp/ gets no advisory on all five hosts 997ms
   ✓ scratch › BKIT_GATEGUARD=deny does not deny a tmp/ write on any host 386ms
   ✓ edit tiers › an edit-tier hold and a checklist hold on one file neither release nor repeat each other 1246ms
   ✓ edit tiers › an absolute path to a ledger or live file is a hard deny from a subfolder 1189ms
   ✓ shell advice › a shell edit from a subfolder acknowledges the file the edit tools name 1098ms
   ✓ scratch › a shell write to tmp/ in a git repository prints no advisory and no checklist on the four shell hosts 1014ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 27635ms
   ✓ changedFiles (3)
     ✓ adds files changed in commits since the base, and drops one a later commit deleted 485ms
   ✓ snapshotTree / changedBetween (6)
     ✓ the tested snapshot holds uncommitted and untracked files 327ms
     ✓ snapshotting leaves the index and working tree as they were 427ms
     ✓ changedBetween lists the existing files that differ from a snapshot, and the deleted ones apart 450ms
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 502ms
   ✓ deletedFiles (2)
     ✓ deletedFiles lists a file removed since the base 393ms
   ✓ importersOf (7)
     ✓ importersOf lists the unchanged files that import or reference a deleted file's path 313ms
     ✓ importersOf ignores bare common stems like config or user while finding real importers 304ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 1059ms
     ✓ counts files committed since --base 595ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 933ms
     ✓ runs nothing and exits 0 when no file changed 466ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 506ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 714ms
     ✓ runs the --fallback gate even when no file changed, as it did before 728ms
     ✓ exits 3 when neither bkit:gate:changed nor the --fallback gate is declared 479ms
     ✓ exits 4 when the gate could not run 866ms
     ✓ changed-since exits 81 with the holder read from the status file 869ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 801ms
     ✓ exits 1 when the gate exits 75 and writes no status file 1075ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 899ms
     ✓ tests changed prints the waiting-for-room note while it waits 830ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 1851ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 2317ms
     ✓ lists a file the subagent committed after the last step-done commit 824ms
     ✓ lists the same file when it is left uncommitted 673ms
     ✓ leaves out a file only the previous step's own commit touched 768ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 741ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 976ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 768ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 992ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 1061ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 20799ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 665ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 802ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 496ms
     ✓ keeps invocation events and engine-call rows inside the issuing worktree after receipt loss 394ms
     ✓ completes missing subagent attribution before a real append 393ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 457ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2549ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 697ms
     ✓ resolves a pending ledger intent after its invocation is stale 577ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 369ms
     ✓ receipts a lost-response block that a rebase moved behind upstream rows instead of appending it again 309ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 6828ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 1178ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 1649ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 344ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 1155ms
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.integration.test.ts (54 tests) 37928ms
   ✓ context › inherited GIT_DIR, GIT_WORK_TREE and GIT_INDEX_FILE are stripped before git runs 400ms
   ✓ retry log › two processes appending at once never interleave lines 313ms
   ✓ lost work › reset --hard over uncommitted work is a hard deny 513ms
   ✓ lost work › a failed or timed-out git status check counts as at risk 8355ms
   ✓ lost work › branch -D is hard unless merged or pushed, then refused once 442ms
   ✓ lost work › single-file restore of a modified path is a hard deny 406ms
   ✓ lost work › a single-file restore or checkout counts as at risk when git status fails or times out 8329ms
   ✓ main checkout › a branch switch, stash push and plain reset, restore and clean are refused once 379ms
   ✓ lost work › worktree remove --force of a dirty linked worktree is a hard deny from a clean main checkout 325ms
   ✓ lost work › git -C into a dirty worktree keeps reset --hard a hard deny 476ms
   ✓ lost work › a cd, pushd or GIT_DIR into a dirty main checkout keeps reset --hard and restore . a hard deny 386ms
   ✓ lost work › a cd into a clean worktree checks that worktree, not the call's own 377ms
   ✓ lost work › a cd that may not take effect checks the folder before it as well as its target 2147ms
   ✓ lost work › a command chained by && after a cd runs only in the cd's folder 642ms
   ✓ lost work › cd - and popd go back to a folder the command moved from 526ms
   ✓ lost work › a git command in a folder the command makes is judged by the checkout that holds it 303ms
   ✓ lost work › a cd to ~ or ~/x resolves with the home folder 312ms
   ✓ edit tiers › a cd that may not take effect keeps a ledger or live-file write a hard deny 319ms
   ✓ edit tiers › a ledger or live-file write through a symlinked folder is a hard deny 406ms
   ✓ edit tiers › a project in a subfolder of a bigger repository keeps its own ledgers and live files 368ms
   ✓ lost work › a cd to the checkout's own top folder resolves; an unresolved target says how to name it 523ms
   ✓ edit tiers › deleting a folder is a hard deny only when it holds a ledger or live file 393ms
   ✓ edit tiers › from a worktree or a nested project the protected files stay protected 323ms
   ✓ production › a push of HEAD or a remote-only push from the default branch is production 318ms
   ✓ lost work › checkout without --, a forced switch and a forced branch delete keep their lost-work tier 920ms
   ✓ lost work › checkout or restore --theirs/--ours of a conflicted path is not denied 897ms
   ✓ lost work › fixture rows for --theirs/--ours split on the unmerged state of every path under them 1460ms
   ✓ context › decisions apply --by owner in the space form is a hard deny in a managed run 410ms
   ✓ context › a worktree named for a Linear, Jira or issue-less FID with a live lock is workflow context 400ms
   ✓ lost work › an exported GIT_DIR is not followed: reset --hard is judged by the clean folder it starts in 707ms
 ✓ .bkit/core/engine/commands/workflow/open-decision.test.ts (73 tests) 4642ms
   ✓ pause settlement and live source change (9)
     ✓ sourceChangedSinceVerify and skipProblem refuse continue when the decision header says Source changed false while git diff shows modified or untracked source 524ms
     ✓ sourceChangedSinceVerify keeps missing applicable verification rows and unresolved commits unknown despite saved false headers 438ms
     ✓ sourceChangedSinceVerify reads false for a non-ignored file the verify step's own commit added after its parentSha 305ms
     ✓ sourceChangedSinceVerify ignores untracked and uncommitted files and reads true for a code file committed after the verify step's commit 387ms
     ✓ sourceChangedSinceVerify measures from the commit holding the same verification's gate row, so gate output is no source change 913ms
     ✓ sourceChangedSinceVerify finds the rebased copy of the verify step's commit when the row's parentSha left HEAD's history 628ms
     ✓ resolveGroupStartSha keeps an ancestor parentSha, maps a rebased or pruned one to the holding commit's parent, and falls back gracefully 1006ms
 ✓ .bkit/core/engine/audits/hooks/gateguard-dogfood.integration.test.ts (39 tests) 7970ms
   ✓ dogfood authoring advisories — each file gets the sections whose scope names it (27)
     ✓ claude: doc gets § All Agent-Read Files, § Docs 664ms
     ✓ claude: agent-read file gets § All Agent-Read Files 414ms
     ✓ claude: files no agent reads get no authoring advisory 439ms
     ✓ cursor: doc gets § All Agent-Read Files, § Docs 656ms
     ✓ cursor: agent-read file gets § All Agent-Read Files 416ms
     ✓ cursor: files no agent reads get no authoring advisory 447ms
     ✓ codex: doc gets § All Agent-Read Files, § Docs 709ms
     ✓ codex: agent-read file gets § All Agent-Read Files 440ms
     ✓ codex: files no agent reads get no authoring advisory 464ms
     ✓ opencode: doc gets § All Agent-Read Files, § Docs 707ms
     ✓ opencode: agent-read file gets § All Agent-Read Files 457ms
     ✓ opencode: files no agent reads get no authoring advisory 482ms
 ✓ .bkit/core/engine/commands/workflow/plans.test.ts (25 tests) 1093ms
 ✓ .bkit/core/engine/audits/workflows/ship-verdict.integration.test.ts (11 tests) 25891ms
   ✓ Step 6 SHIPPED row via bkit roadmap feature --strict (#380, matrix row 10) (3)
     ✓ exits 0, and the SHIPPED row lands in the worktree ledger (not the cwd) 576ms
     ✓ stops the step when the ledger could not be written (fail-open append, appended=false) 345ms
   ✓ deferred landing of a held build (ship, matrix: held → landed) (2)
     ✓ ship pushes the held branch and opens a dev PR 2232ms
     ✓ ship gates on CI and merges the pinned head 3786ms
   ✓ choices taken without the owner reach the summary (headless, built CLI) (6)
     ✓ the build, debug and design lines end in summaries listing every choice 4297ms
     ✓ the comment body and the final message carry the same section 3050ms
     ✓ ship rolls up a design grill assumption and a build assumed accept 4429ms
     ✓ CLI decision provenance survives persistence and resume 4518ms
     ✓ an agent decision row is attributed by the built CLI and listed in its own run summary 1889ms
     ✓ a status file written before the change still produces a summary 652ms
(node:75875) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (61 tests) 1428ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (139 tests) 573ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (75 tests) 582ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 597ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 489ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 537ms
 ✓ .bkit/core/engine/audits/repo/shipped-docs-refs.test.ts (309 tests) 390ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 352ms
 ✓ .bkit/core/engine/audits/templates/telemetry-gitattributes.integration.test.ts (18 tests) 234ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (120 tests) 163ms
 ✓ .bkit/core/engine/audits/workflows/counter-prose-audit.test.ts (80 tests) 157ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 44ms
 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 32ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (268 tests) 386721ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 478ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 2478ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 587ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 873ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 485ms
     ✓ writes no limits for a workflow with no ask point 434ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 507ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 500ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 794ms
       ✓ a new run in the same chat gets its own session row 459ms
       ✓ names the host with no session field when the host sets no chat-id variable 478ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 712ms
       ✓ workflows start writes a session row with platform unknown when no host is found 765ms
       ✓ a run resumed in another host gets a second session row naming that host 972ms
     ✓ opens the next run after a finished one, and after another workflow's run 550ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 625ms
     ✓ design / plan / build / debug book in the current worktree 623ms
     ✓ refuses when the lock is live, writing no row 416ms
     ✓ --lock-held checks the lock is ours 639ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 542ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 855ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 503ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 468ms
     ✓ an OPEN decision of an earlier run never resurfaces 575ms
     ✓ an OPEN decision mid-build prints its header fields 421ms
     ✓ openDecision carries the Gate header 419ms
     ✓ openDecision carries the Source changed header 456ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 412ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 1027ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 491ms
     ✓ openDecision gate is null without the header 446ms
     ✓ openDecision gate ignores a Gate line below the header 433ms
     ✓ reads Test attempt from a tests pause 422ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2747ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 567ms
     ✓ merged ship failure preserves label order while replacing stale next labels 419ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 892ms
     ✓ writes no row when status.jsonl does not exist 577ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 512ms
     ✓ aborts a rebase only when one is in progress 1018ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1045ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1220ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 682ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2088ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 592ms
     ✓ --max-exceeded says a handover is due without any sentinel 551ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 521ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 553ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 683ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 301ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 320ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 475ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 461ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 644ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 513ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 444ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 385ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 460ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 459ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1991ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2047ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1224ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1038ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1023ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 908ms
     ✓ skips an error file in the log folder that is a directory 902ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1028ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 950ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1023ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 472ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 508ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 468ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 549ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 518ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 503ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 407ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 586ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 815ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 526ms
     ✓ bkit workflows fail treats an empty --next-step as absent 423ms
     ✓ a debug run in SOAK mode always needs a handover 515ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 1335ms
       ✓ counts subagents of an earlier chat the run's session rows name 1257ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 1237ms
       ✓ records no context block, and still closes, outside a Claude Code session 1177ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 1143ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 1190ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1808ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 1227ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 1206ms
     ✓ records ending held and publish false on the workflow-done row 1156ms
     ✓ defaults the close row to ending done 1302ms
     ✓ refuses an unknown ending 391ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 1157ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 1250ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 1149ms
     ✓ always writes the telemetry, whatever the runtime 1173ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 996ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 1114ms
     ✓ an unwritable stats path is logged and never fails the close 1228ms
     ✓ appends the completeness row before the workflow-done row 1424ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1073ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 1292ms
     ✓ writes one completeness row per close 2114ms
     ✓ leaves out the previous run's rows that share a second with this run's start 1129ms
     ✓ still closes when the completeness check throws 1391ms
     ✓ still closes when the completeness row write throws 1253ms
     ✓ refuses without status.jsonl and writes nothing 304ms
     ✓ ship: run.pr, size of the squash commit, and coverage 1371ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1893ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 1110ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 1163ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 1487ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 1446ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 1544ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 1358ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 1317ms
     ✓ --record-step writes the close step's row before workflow-done 969ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 1177ms
     ✓ --number without --outbox is a usage error 1185ms
     ✓ --flush is ship only 465ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 1363ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 1293ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1393ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1304ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 985ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 518ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 526ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3232ms
     ✓ --flush with nothing to record commits and pushes nothing 1692ms
     ✓ --flush carries the named worktree's logs into the dev commit 3066ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3818ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3850ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3886ms
     ✓ closePr titles the PR by the record it carries 3607ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 18207ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 6453ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 6911ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3806ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3527ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 4449ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3422ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 4237ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5562ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14787ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2837ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2769ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4152ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3134ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3072ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3364ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3265ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2904ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2612ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3050ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2805ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3806ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4119ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4146ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3015ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2875ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3774ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2619ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2656ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 737ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 536ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 771ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 720ms
       ✓ --ref, no push → route stop, no message 424ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 561ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2136ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2352ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1817ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2296ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2517ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2072ms
     ✓ --push on dev never carries a row whose references name another feature 2080ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1993ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3959ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1878ms
     ✓ --push commits in the named worktree, not the checkout it runs from 994ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2565ms
     ✓ preserves unlanded file deletions and ledger additions on close 5140ms
     ✓ preserves dirty work and uncertain branch evidence during close 5559ms
     ✓ preserves a local feature ref changed after its cleanup proof 5024ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2678ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1969ms
     ✓ a close that landed releases the lock 2466ms
     ✓ removes the worktree before it releases the lock 2418ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2946ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14458ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 4965ms
       ✓ closePr refuses when the PR base is unknown 2414ms
     ✓ leaves a worktree no workflow created, and its branch, in place 2538ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 302ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 644ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 716ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 361ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1112ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 465ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 444ms
     ✓ a second run's record does not let this FID's close commit 499ms
     ✓ record is present after workflows close and before the push 1029ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2214ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2371ms
       ✓ a run closed by workflow-failed keeps no parked copy 2143ms
       ✓ a run closed by workflow-done keeps no parked copy 2636ms
       ✓ a FAILED run gets no row 2361ms
       ✓ a DONE run gets no row 1765ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1617ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 355ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 361ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 818ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 629ms
     ✓ puts each --line after the summary, in flag order 600ms
     ✓ --summary prints the file and keeps a copy in --outbox 568ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 596ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 398ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 306ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1227ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (332 tests) 404574ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 661ms
     ✓ rejects missing explicit and ambiguous existing branch selections 899ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1157ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1197ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 795ms
     ✓ a refused --continue carries git's own reason 1044ms
     ✓ --file records nothing for a refused rebase 819ms
     ✓ refuses a code conflict and aborts the rebase on the spot 714ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 998ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 793ms
     ✓ produces byte-identical output to merge=union 1839ms
     ✓ restores a trailing newline so the next append starts on its own line 1141ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1192ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1496ms
     ✓ refuses a union that leaves a line which is not JSON 924ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1194ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1373ms
     ✓ refuses a lockfile whose regenerate command fails 1071ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1608ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1685ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1479ms
     ✓ refuses and aborts when both sides changed the hand-written region 1111ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1272ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1290ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1977ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1171ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1206ms
     ✓ refuses and aborts when a side deleted the install record 1112ms
     ✓ refuses a conflicted doc the repo's script does not list 882ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 782ms
     ✓ removes a stale sentinel when the rebase succeeds 1168ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1476ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1452ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1132ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1543ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1700ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1485ms
     ✓ refuses another feature's plan log and names the rule in the reason 1002ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 1136ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1580ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1419ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 1000ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1384ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 1124ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1335ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 945ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1355ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1228ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1434ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1907ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 817ms
       ✓ skips (12) with no anchor 704ms
       ✓ skips (12) when the base is unreachable in this clone 833ms
       ✓ skips (12) when nothing landed since the base 807ms
       ✓ runs (0) with the landed path count once dev moved 1517ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 805ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 1106ms
         ✓ compares with origin/dev when local dev is behind it 1513ms
         ✓ names the ref it skipped on when local dev and origin/dev match 782ms
         ✓ errors (2) when --against is given as well 742ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 1615ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 922ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 1281ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1645ms
     ✓ runs exactly one git push 1368ms
     ✓ --set-upstream records the upstream 1168ms
     ✓ refuses with no branch checked out 835ms
     ✓ --mode=dev refuses a feature checkout 966ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 2026ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 3303ms
     ✓ --require-ci pushes as-is when dev has not moved 1351ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 2558ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 3271ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 921ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 1069ms
     ✓ --mode=abort pushes when the branch has no open PR 1196ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 906ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 782ms
     ✓ --open-pr carries the MCP answer and skips gh 1079ms
     ✓ --mode=abort on dev pushes plainly without probing 1157ms
     ✓ rejects an unknown mode 755ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 3305ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1997ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 2304ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 3735ms
     ✓ skip-ci HEAD on the replay is refused 1333ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 3669ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 3811ms
     ✓ a level local dev is a plain push, recording nothing extra 1952ms
     ✓ a record with no commits pushes nothing 1252ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 817ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 1495ms
     ✓ a rewritten branch is refused, never forced 1226ms
     ✓ refuses dev and main with exit 21 and pushes nothing 759ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1954ms
     ✓ refuses a detached HEAD (exit 5) 842ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1687ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 1652ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1630ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1984ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 872ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1852ms
     ✓ an up-to-date branch is a no-op 1274ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 2024ms
     ✓ a fetch that fails exits 10 804ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 944ms
     ✓ scan-diff still reports a new skip when its test … 938ms
     ✓ scan-diff reports a skip moved onto a different t… 1125ms
     ✓ scan-diff does not cancel a skip moved between am… 1170ms
     ✓ scan-diff does not spend an unchanged duplicate t… 1062ms
     ✓ scan-diff recognizes a renamed test file 1006ms
     ✓ scan-diff recognizes a suite moved into a differe… 1282ms
     ✓ scan-diff does not let unrelated additions hide a… 1094ms
     ✓ scan-diff attributes deletion to its old test ins… 980ms
     ✓ scan-diff consumes each moved assertion once and … 1125ms
     ✓ scan-diff does not match identical assertions fro… 1102ms
     ✓ scan-diff does not match the same leaf test name … 1209ms
     ✓ scan-diff does not match a same-named test with d… 1062ms
     ✓ scan-diff does not match a same-named test with c… 1197ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 1261ms
     ✓ --paths with no match exits 1 983ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 867ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1353ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1568ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 1222ms
     ✓ --marker reads a diff over 1 MiB 1003ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 1199ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 1102ms
     ✓ scan-diff finds an added skip 1155ms
     ✓ scan-diff ignores a skip predating the base 1074ms
     ✓ scan-diff reports a disabled test with its line 1069ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 1168ms
     ✓ scan-diff ignores a removed comment in a test file 1246ms
     ✓ scan-diff ignores an assertion moved within the file 1124ms
     ✓ scan-diff still reports a removed assertion 1651ms
     ✓ scan-diff reports an assertion re-added only outside the test file 1139ms
     ✓ scan-diff finds an added pytest mark skip 1086ms
     ✓ scan-diff finds an added unittest skip 983ms
     ✓ scan-diff finds an added bare skip call 1008ms
     ✓ scan-diff ignores a quoted skip in a documentation file 981ms
     ✓ scan-diff ignores a marker literal in a non-test source file 1064ms
     ✓ scan-diff ignores an assertion whose expectation changed 1147ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 1128ms
     ✓ scan-diff reports a deleted test file 1660ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 791ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1669ms
     ✓ a title that already carries the marker is left alone 1168ms
     ✓ with no open PR: pushes the marker commit and edits no title 1305ms
     ✓ a re-run is deduped: no second marker commit 1447ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1653ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 576ms
     ✓ --title-set skips gh entirely 905ms
     ✓ refuses dev and main (exit 21) 473ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1868ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3184ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1913ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4158ms
     ✓ continues only the explicitly recorded target through the public merge command 2831ms
     ✓ fetches the unseen feature head before classifying the base 1926ms
     ✓ fast forwards the feature before either base path is chosen 4554ms
     ✓ merges divergent feature tips without rebasing either side 2618ms
     ✓ continues the feature merge before starting a dev merge 4239ms
     ✓ publishes local code with a CI running head before bookkeeping 4570ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 5351ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3757ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 2386ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1715ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3121ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1713ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1998ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3067ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1818ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 2216ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1260ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1326ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 667ms
     ✓ Path B once dev moved; --head checks a given commit 1067ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 971ms
     ✓ --merge-docs merges dev when docs/ is behind 1193ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1101ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1662ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1666ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1314ms
     ✓ --merge-docs skips an empty bkit:generate script 1234ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1000ms
     ✓ --merge-docs never merges on dev itself 937ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1406ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1359ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1226ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1182ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 645ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1676ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1725ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2244ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1500ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1661ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2271ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1543ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 2154ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1203ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 621ms
     ✓ exits 10 when the fetch fails 597ms
     ✓ refuses --merge-docs with --head, and an unknown --head 613ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1492ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1456ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1346ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1227ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1287ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1455ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 723ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 744ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 4196ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 1086ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1085ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1448ms
     ✓ a failed install stops ship (16) 1125ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1248ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1129ms
     ✓ exits 10 when the fetch fails 829ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 618ms
     ✓ preserves unlanded file type changes in the shared landed comparison 599ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 1317ms
     ✓ names only the file whose branch version never reached dev 1311ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 1301ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1505ms
     ✓ a path under a directory named : that dev never touched is not reported landed 609ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 427ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 590ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 2800ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 2227ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 2065ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2115ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 4781ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 6095ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 952ms
     ✓ local: names unpushed dev as the cause when the branch carries it 1156ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 1674ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 2448ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 2272ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1614ms
     ✓ uses tree entry equivalence for design and plan land cleanup 7928ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 2705ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2209ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1995ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 851ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2958ms
     ✓ land removes the worktree when only the copied .env is untracked 2420ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1977ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 2090ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 3177ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 2151ms
     ✓ landPr refuses a main-based PR without retrying 621ms
     ✓ landPr refuses when the PR base is unknown 673ms
     ✓ PR not open (closed): stops (17) at once, no retry 1082ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 874ms
     ✓ --attempt names the merge round in a fix commit 692ms
     ✓ commits a rewritten and a deleted tracked file 809ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 704ms
     ✓ reports undeclared and runs nothing with no scripts 489ms
     ✓ reports undeclared and runs nothing with an empty script 483ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 644ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 783ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 520ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 686ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 616ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 652ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 774ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1885ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 324ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 378ms

 Test Files  27 passed (27)
      Tests  3085 passed (3085)
   Start at  20:31:11
   Duration  405.36s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797415736241-55656-f81653e0bb2f-hmZKKU/reports/vitest-42669.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/decisions.test.ts .bkit/core/engine/commands/workflow/decisions.ts .bkit/core/engine/commands/workflow/open-decision.test.ts .bkit/core/engine/commands/workflow/open-decision.ts .bkit/core/engine/commands/workflow/plans.test.ts .bkit/core/engine/commands/workflow/plans.ts .bkit/core/engine/commands/workflow/summary.test.ts .bkit/core/engine/commands/workflow/summary.ts dist/commands/workflow/decisions.js dist/commands/workflow/open-decision.js dist/commands/workflow/plans.js dist/commands/workflow/summary.js
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/909-build-ignores-plan
> tsc -p tsconfig.test.json


[bkit:gate:changed] failed: related
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2337 of 3937 lines (191 KB of 318 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
