
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts


[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (81 tests) 63614ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 1400ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 549ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 884ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 668ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 782ms
       ✓ label removed gives label-absent, skip and a summary row 802ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 839ms
       ✓ jira marker AB2-12 dispatches 491ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 463ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 482ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 799ms
       ✓ %s fetch output is unreadable reason=output-unparseable 784ms
       ✓ feat branch with no marker and no feature row gives no-issue 493ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 1455ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 732ms
       ✓ dev subject naming several issues is a no-FID no-op 783ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 1030ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 1093ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 1662ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 1161ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 451ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 853ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 626ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 1184ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 375ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 392ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 622ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 377ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 377ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 390ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 379ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 621ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 722ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 695ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 703ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 703ms
       ✓ a branch with no status.jsonl dispatches as before 604ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 778ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 1007ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 794ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 786ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 770ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 555ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 614ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 602ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (10)
     ✓ both CI triggers skip an unanswered build and report waiting 1794ms
     ✓ CI success routes ship to the answered build 2748ms
     ✓ CI failure routes debug to the answered build 2681ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 9395ms
     ✓ recent activity permits only a released and answered build to resume 3849ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 1818ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 2164ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 2011ms
     ✓ bkit_gate routes an answered debug wait on green CI to debug instead of ship 1321ms
     ✓ answered debug wait dispatched on green CI succeeds through runs context without exit 8 1658ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (208 tests) 109996ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 449ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 329ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 367ms
       ✓ workflows start writes a session row with platform unknown when no host is found 363ms
       ✓ a run resumed in another host gets a second session row naming that host 575ms
   ✓ waiting question handovers (9)
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 662ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 359ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1463ms
   ✓ unattended workflow waiting (23)
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 453ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1127ms
     ✓ waiting locates the feature build from main for ship and debug 541ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 398ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 425ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 568ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 401ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 307ms
   ✓ bkit workflows handover (62)
     ✓ handover --push commits the record when a copy entry points outside the checkout 315ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 328ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 778ms
     ✓ --flush with nothing to record commits and pushes nothing 372ms
     ✓ --flush carries the named worktree's logs into the dev commit 609ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 693ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 949ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 941ms
     ✓ closePr titles the PR by the record it carries 916ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11796ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1317ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1482ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 818ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 900ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 924ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 933ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 954ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1527ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11462ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 825ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 904ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1334ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 935ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 899ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1028ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1016ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1015ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1030ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 934ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 802ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1365ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1411ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1449ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 873ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 801ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1354ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 851ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 798ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 624ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 735ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 602ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 724ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 637ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 751ms
     ✓ --push on dev never carries a row whose references name another feature 735ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 797ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1469ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1932ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1099ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5506ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 383ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 565ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 453ms
     ✓ record is present after workflows close and before the push 446ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 864ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 867ms
       ✓ a run closed by workflow-failed keeps no parked copy 870ms
       ✓ a run closed by workflow-done keeps no parked copy 853ms
       ✓ a FAILED run gets no row 911ms
       ✓ a DONE run gets no row 816ms
     ✓ failed handover from dev removes the record and keeps recorded paths 722ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 613ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 433ms
     ✓ puts each --line after the summary, in flag order 439ms
     ✓ --summary prints the file and keeps a copy in --outbox 347ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 305ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 509ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 473ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 604ms

 Test Files  2 passed (2)
   Affected  2 of 280 test files (related to 2 files)
      Tests  289 passed (289)
   Start at  10:02:23
   Duration  110.21s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798416142576-24397-1dc94556294d-5BA9gD/reports/vitest-24659.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/audits/workflows/generated-marker.test.ts .bkit/core/engine/audits/workflows/ship-invariants.test.ts .bkit/core/engine/commands/workflow/workflows-close.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts

 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ✓ .bkit/core/engine/audits/workflows/ship-invariants.test.ts (79 tests) 51ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 34ms
stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 83305ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1534ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 354ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 370ms
     ✓ aborts a rebase only when one is in progress 380ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 312ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 414ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 315ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 418ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 816ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 363ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1052ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1037ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 556ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 488ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 468ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 499ms
     ✓ skips an error file in the log folder that is a directory 485ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 483ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 490ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 484ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 458ms
     ✓ a debug run in SOAK mode always needs a handover 343ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 663ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 739ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3994ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 575ms
       ✓ counts subagents of an earlier chat the run's session rows name 478ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 945ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 450ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1038ms
       ✓ records no context block, and still closes, outside a Claude Code session 491ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 451ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 459ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 465ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 444ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 694ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 485ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 497ms
     ✓ records ending held and publish false on the workflow-done row 455ms
     ✓ defaults the close row to ending done 462ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 484ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 465ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 472ms
     ✓ always writes the telemetry, whatever the runtime 416ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 373ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 414ms
     ✓ an unwritable stats path is logged and never fails the close 399ms
     ✓ appends the completeness row before the workflow-done row 460ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 433ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 456ms
     ✓ writes one completeness row per close 742ms
     ✓ leaves out the previous run's rows that share a second with this run's start 436ms
     ✓ still closes when the completeness check throws 464ms
     ✓ still closes when the completeness row write throws 425ms
     ✓ ship: run.pr, size of the squash commit, and coverage 453ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 634ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 412ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 389ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 790ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 359ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 706ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 405ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 387ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 417ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 378ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 404ms
     ✓ --record-step writes the close step's row before workflow-done 329ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 397ms
     ✓ --number without --outbox is a usage error 376ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1663ms
     ✓ preserves unlanded file deletions and ledger additions on close 3220ms
     ✓ preserves dirty work and uncertain branch evidence during close 3488ms
     ✓ preserves a local feature ref changed after its cleanup proof 2976ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1649ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1122ms
     ✓ a close that landed releases the lock 1485ms
     ✓ removes the worktree before it releases the lock 1506ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1980ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12698ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2757ms
       ✓ closePr refuses when the PR base is unknown 1592ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1114ms
 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (81 tests) 99609ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 1968ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 935ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 993ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 819ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 1038ms
       ✓ label removed gives label-absent, skip and a summary row 1344ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 1306ms
       ✓ jira marker AB2-12 dispatches 787ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 772ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 796ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 1362ms
       ✓ %s fetch output is unreadable reason=output-unparseable 1309ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 340ms
       ✓ feat branch with no marker and no feature row gives no-issue 791ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 2239ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 1133ms
       ✓ dev subject naming several issues is a no-FID no-op 1168ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 1538ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 1593ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 3132ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 1900ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 647ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 1538ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1303ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 2533ms
     ✓ fix/** is not a routed surface (3)
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 747ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 759ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1253ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 754ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 756ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 747ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 683ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1118ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 1278ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 1109ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 1104ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1193ms
       ✓ a branch with no status.jsonl dispatches as before 1197ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 1612ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 2040ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 1544ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 1961ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 1591ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 1024ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 1127ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 1211ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (10)
     ✓ both CI triggers skip an unanswered build and report waiting 3467ms
     ✓ CI success routes ship to the answered build 5204ms
     ✓ CI failure routes debug to the answered build 3431ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 11779ms
     ✓ recent activity permits only a released and answered build to resume 4603ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 2375ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 3059ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 3333ms
     ✓ bkit_gate routes an answered debug wait on green CI to debug instead of ship 1501ms
     ✓ answered debug wait dispatched on green CI succeeds through runs context without exit 8 1690ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (208 tests) 141089ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 979ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 369ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 393ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 355ms
       ✓ workflows start writes a session row with platform unknown when no host is found 347ms
       ✓ a run resumed in another host gets a second session row naming that host 584ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 311ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 366ms
   ✓ waiting question handovers (9)
     ✓ handover --post --question sets bkit:question and prints label transition 354ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 378ms
     ✓ fail --post drops bkit:question when adding bkit:failed 310ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1123ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 420ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 619ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2422ms
   ✓ unattended workflow waiting (23)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 378ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 744ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1844ms
     ✓ waiting locates the feature build from main for ship and debug 814ms
     ✓ waiting exits 0 for a completed or failed run 324ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 560ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 522ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 904ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 373ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 390ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 696ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 396ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 612ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 526ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 539ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 529ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 545ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 433ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1273ms
     ✓ --flush with nothing to record commits and pushes nothing 657ms
     ✓ --flush carries the named worktree's logs into the dev commit 1275ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1419ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1735ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1849ms
     ✓ closePr titles the PR by the record it carries 1658ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13167ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2782ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2493ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1468ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1557ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1458ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1570ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1501ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2227ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12306ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1335ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1354ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1893ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1058ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 963ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1073ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1133ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1098ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1075ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1425ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1400ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2204ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2325ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1686ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1026ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 850ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1361ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1058ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1387ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 357ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 314ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 622ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 375ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 320ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 827ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 907ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 767ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 917ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 817ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 816ms
     ✓ --push on dev never carries a row whose references name another feature 891ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 958ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1856ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1027ms
     ✓ --push commits in the named worktree, not the checkout it runs from 634ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3152ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 376ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 683ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 641ms
     ✓ a second run's record does not let this FID's close commit 315ms
     ✓ record is present after workflows close and before the push 644ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1465ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1512ms
       ✓ a run closed by workflow-failed keeps no parked copy 1536ms
       ✓ a run closed by workflow-done keeps no parked copy 1367ms
       ✓ a FAILED run gets no row 1300ms
       ✓ a DONE run gets no row 1242ms
     ✓ failed handover from dev removes the record and keeps recorded paths 952ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 323ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 438ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 380ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 491ms

 Test Files  5 passed (5)
      Tests  517 passed (517)
   Start at  10:04:13
   Duration  141.53s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798416142576-24397-1dc94556294d-5BA9gD/reports/vitest-91560.xml

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
