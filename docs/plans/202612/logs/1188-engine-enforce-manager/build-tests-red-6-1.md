Enforced: true
Red: 7
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 25 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree" | red | failure: [bkit-workflows] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-workflows-4L8uXv/docs/plans/202607/logs/12-export-csv/status.jsonl does not exist — no workflow-failed row written : expected +0 to be 8 // Object.is equality |
| 26 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree" | red | failure: expected 'bkit counters grant --name=ESCALATE -…' to contain '--file=\'.worktrees/12-export-csv/doc…' |
| 26 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory" | red | failure: expected 'bkit counters grant --name=ESCALATE -…' to contain '--file=\'../docs/plans/202612/logs/11…' |
| 27 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log" | red | failure: expected 'Authorization: Bearer synth-bearer-to…' not to contain 'synth-bearer-token-9876543210' |
| 28 | `.bkit/core/engine/commands/workflow/status.test.ts` "refuses engine-only allowance-granted row type via status row" | red | failure: expected +0 to be 2 // Object.is equality |
| 29 | `.bkit/core/engine/ledgers/status.test.ts` "activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps" | red | failure: expected { episode: 'ep-order', rows: 2, …(9) } to match object { episode: 'ep-order', …(3) } (7 matching properties omitted from actual) |
| 29 | `.bkit/core/engine/commands/workflow/counters.test.ts` "counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer" | red | failure: expected +0 to be 1 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 271ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (277 tests | 2 failed) 252346ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 245ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 945ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 255ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 416ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 204ms
     ✓ writes no limits for a workflow with no ask point 205ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 219ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 239ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 416ms
       ✓ a new run in the same chat gets its own session row 197ms
       ✓ names the host with no session field when the host sets no chat-id variable 164ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 390ms
       ✓ workflows start writes a session row with platform unknown when no host is found 403ms
       ✓ a run resumed in another host gets a second session row naming that host 635ms
     ✓ opens the next run after a finished one, and after another workflow's run 203ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 213ms
     ✓ design / plan / build / debug book in the current worktree 232ms
     ✓ refuses when the lock is live, writing no row 118ms
     ✓ --lock-held checks the lock is ours 219ms
     ✓ rejects an unknown workflow 94ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 184ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 330ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 168ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 177ms
     ✓ an OPEN decision of an earlier run never resurfaces 212ms
     ✓ an OPEN decision mid-build prints its header fields 178ms
     ✓ openDecision carries the Gate header 179ms
     ✓ openDecision carries the Source changed header 170ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 175ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 351ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 172ms
     ✓ openDecision gate is null without the header 180ms
     ✓ openDecision gate ignores a Gate line below the header 184ms
     ✓ reads Test attempt from a tests pause 175ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1145ms
     ✓ workflows fail before the lock keeps the waiting next label 110ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 348ms
     ✓ merged ship failure preserves label order while replacing stale next labels 143ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 263ms
     ✓ writes no row when status.jsonl does not exist 191ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 188ms
     ✓ aborts a rebase only when one is in progress 393ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 310ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 353ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 230ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 788ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 278ms
     ✓ --max-exceeded says a handover is due without any sentinel 213ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 290ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 318ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 352ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 231ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 178ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 234ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 230ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 204ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 268ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 254ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 272ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 250ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 331ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 253ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 318ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 286ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1022ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1190ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 505ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 417ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 383ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 427ms
     ✓ skips an error file in the log folder that is a directory 437ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 441ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 454ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 458ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 232ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 241ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 262ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 222ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 204ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 254ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 209ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 232ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 392ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 224ms
     ✓ bkit workflows fail treats an empty --next-step as absent 197ms
     ✓ a debug run in SOAK mode always needs a handover 240ms
   ✓ bkit workflows close (33)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 563ms
       ✓ counts subagents of an earlier chat the run's session rows name 560ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 513ms
       ✓ records no context block, and still closes, outside a Claude Code session 593ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 738ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 480ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 714ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 478ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 523ms
     ✓ records ending held and publish false on the workflow-done row 545ms
     ✓ defaults the close row to ending done 550ms
     ✓ refuses an unknown ending 233ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 493ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 660ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 617ms
     ✓ always writes the telemetry, whatever the runtime 539ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 344ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 439ms
     ✓ an unwritable stats path is logged and never fails the close 407ms
     ✓ appends the completeness row before the workflow-done row 444ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 425ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 426ms
     ✓ writes one completeness row per close 698ms
     ✓ leaves out the previous run's rows that share a second with this run's start 405ms
     ✓ still closes when the completeness check throws 417ms
     ✓ still closes when the completeness row write throws 425ms
     ✓ refuses without status.jsonl and writes nothing 118ms
     ✓ ship: run.pr, size of the squash commit, and coverage 547ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 755ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 484ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 482ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1276ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 527ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 621ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 617ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 604ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 533ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 619ms
     ✓ --record-step writes the close step's row before workflow-done 407ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 459ms
     ✓ --number without --outbox is a usage error 425ms
     ✓ --flush is ship only 163ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 571ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 576ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 742ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 692ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 586ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 241ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 209ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1380ms
     ✓ --flush with nothing to record commits and pushes nothing 694ms
     ✓ --flush carries the named worktree's logs into the dev commit 1397ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1606ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2226ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1957ms
     ✓ closePr titles the PR by the record it carries 1855ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15611ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2959ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3078ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1908ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1867ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1904ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1896ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1982ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2689ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13122ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2889ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2660ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3673ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2609ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2404ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3149ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3086ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3120ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2664ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2944ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2319ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3115ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3299ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3203ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2187ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2059ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2733ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1840ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1791ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 534ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 399ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 563ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 517ms
       ✓ --ref, no push → route stop, no message 306ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 653ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1489ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1823ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1281ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1463ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1325ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1264ms
     ✓ --push on dev never carries a row whose references name another feature 1437ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1322ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2249ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1178ms
     ✓ --push commits in the named worktree, not the checkout it runs from 601ms
     ✓ rejects --push with --flush, and --flush outside ship 114ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1624ms
     ✓ preserves unlanded file deletions and ledger additions on close 3097ms
     ✓ preserves dirty work and uncertain branch evidence during close 3119ms
     ✓ preserves a local feature ref changed after its cleanup proof 3298ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1876ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1395ms
     ✓ a close that landed releases the lock 2586ms
     ✓ removes the worktree before it releases the lock 3007ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3629ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14866ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3803ms
       ✓ closePr refuses when the PR base is unknown 1813ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1447ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 111ms
     ✓ exits 12 when there is no versioned draft 102ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 114ms
     ✓ stamps the anchor from the runtime-resolved base commit 142ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 167ms
     ✓ promote copies the plan only 113ms
     ✓ rejects a workflow other than design or plan 100ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 194ms
     ✓ names the branch, not the remote-tracking ref, in each URL 190ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 500ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 239ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 224ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 189ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 551ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 282ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 924ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 369ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 329ms
     ✓ a second run's record does not let this FID's close commit 384ms
     ✓ record is present after workflows close and before the push 818ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1450ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1432ms
       ✓ a run closed by workflow-failed keeps no parked copy 1452ms
       ✓ a run closed by workflow-done keeps no parked copy 1584ms
       ✓ a FAILED run gets no row 1432ms
       ✓ a DONE run gets no row 1438ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1332ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 155ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 165ms
     ✓ a run with no issue holds the prompt alone 168ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 420ms
     ✓ --plan is appended when the file exists and skipped when it does not 245ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 375ms
     ✓ a missing prompt file exits 13 176ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 200ms
     ✓ a grill file that was never appended is appended once, after a blank line 160ms
     ✓ a workflow with no grill file writes exactly the sections 164ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 683ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 566ms
     ✓ puts each --line after the summary, in flag order 497ms
     ✓ refuses --final-return without --summary-file 113ms
     ✓ --summary prints the file and keeps a copy in --outbox 467ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 460ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 115ms
     ✓ a missing summary file exits 13 before anything is written 118ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 149ms
     ✓ a folder outside the outbox sessions folder is kept 142ms
     ✓ without --session-dir prints no sessionRemoved 131ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 35ms
     ✓ lists ship-failure rows from a run started before their removal 14ms
     ✓ counts an assumed item in an engine file once 34ms
     ✓ summary is FAIL when a plan task is not done 14ms
     ✓ summary is CONCERNS when a deferral was written 18ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 15ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 15ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 16ms
     ✓ summary recommends /bkit-debug on FAIL 25ms
     ✓ summary reports the last attempt 13ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 16ms
     ✓ a design summary carries the organised design's open questions 15ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 17ms
     ✓ ship rolls up choice rows written after a resumed ship run started 14ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 227ms
     ✓ a resumed start with another session keeps the run's first link 304ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 237ms
   ❯ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (9)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 381ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 630ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 300ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 656ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 265ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 200ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 320ms
     × workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 330ms
     × workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 247ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start & fail — manager escalate limits and Failure Path hand-off > workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree
AssertionError: [bkit-workflows] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-workflows-4L8uXv/docs/plans/202607/logs/12-export-csv/status.jsonl does not exist — no workflow-failed row written
: expected +0 to be 8 // Object.is equality

- Expected
+ Received

- 8
+ 0

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:6750:39
    6749|     expect(handoff.json).toMatchObject({
    6750|       handoff: "manager",
    6751|       route: "manager-handoff",
       |             ^
    6752|       used: 0,
    6753|       max: 2,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start & fail — manager escalate limits and Failure Path hand-off > workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree
AssertionError: expected 'bkit counters grant --name=ESCALATE -…' to contain '--file=\'.worktrees/12-export-csv/doc…'

Expected: "--file='.worktrees/12-export-csv/docs/plans/202607/logs/12-export-csv/status.jsonl'"
Received: "bkit counters grant --name=ESCALATE --file='docs/plans/202607/logs/12-export-csv/status.jsonl' --workflow=build --point=build.escalate --value=1"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:6797:26
    6796|     expect(grantCommand).not.toContain(cwd);
    6797|
    6798|     // Record owner-pause (escalate) and owner-answer (by=owner) after…
       |                         ^
    6799|     const tPause = new Date(Date.now() + 2_000).toISOString();
    6800|     const tAnswer = new Date(Date.now() + 3_000).toISOString();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 275 passed (277)
   Start at  00:07:41
   Duration  252.92s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-HxpyC5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/counters.test.ts

Found 0 warnings and 0 errors.
Finished in 239ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/counters.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/counters.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts (106 tests | 2 failed) 2319ms
   ✓ bkit counters derive (12)
     ✓ next = count + 1, current = count, count = count 5ms
     ✓ current refuses 0 (the step's own row is missing); count allows it 2ms
     ✓ counts only the active run: a fresh run starts at attempt 1 1ms
     ✓ counters isolate by group 1ms
     ✓ rejects an empty or non-integer --group instead of silently counting every group 1ms
     ✓ a decision row never resets the count, and --since is refused 1ms
     ✓ de-dupes: distinct parentSha = two attempts, byte-identical replay = one 2ms
     ✓ treats a step name with shell metacharacters as data 1ms
     ✓ exits 3 on a missing file and 2 on an unknown position 1ms
     ✓ counts only DONE rows: a FAILED row is not an attempt 2ms
     ✓ a build resumed after an interleaved finished debug run keeps its run and its budget 2ms
     ✓ a paused run keeps counting after another workflow's run interleaves 1ms
   ✓ bkit counters run (6)
     ✓ is 1 before any run, and stays the same across the run's own start row 2ms
     ✓ is n+1 after a finished run, and a resume keeps its number 2ms
     ✓ an interleaved debug run leaves the paused build run in progress 1ms
     ✓ is n+1 after a FAILED run too 1ms
     ✓ counts only this workflow's runs; a union-merge duplicate is one run 1ms
     ✓ exits 3 on a missing file 0ms
   ✓ bkit counters route (10)
     ✓ continues at the cap and below 0ms
     ✓ exits 1 one over the cap, naming the counter on stderr 0ms
     ✓ a max of 0 lets value 0 through and stops value 1 0ms
     ✓ refuses value "" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "abc" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "1.5" (exit 2, nothing on stdout) 0ms
     ✓ refuses value "-1" (exit 2, nothing on stdout) 0ms
     ✓ refuses an empty or non-integer max with nothing on stdout 0ms
     ✓ takes the max from an ask point with --point 10ms
     ✓ needs exactly one of --max and --point 0ms
   ✓ bkit counters route --of (6)
     ✓ derives the value from the active run's DONE rows of the step 2ms
     ✓ counts one group's rows with --group 1ms
     ✓ exits 4 when :current finds the step's own row missing 1ms
     ✓ sums the DONE rows of several steps with <step>,<step>:count 1ms
     ✓ refuses a step list off :count, a repeated step, or an empty list entry 1ms
     ✓ needs exactly one of --value and --of, and --file with --workflow for --of 1ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 251ms
     ✓ reads ask and the limit from bkit.workflows 27ms
     ✓ an invalid limit or ask takes its default 10ms
     ✓ takes the limit the run froze at its start, not package.json's live value 2ms
     ✓ reads package.json when the run froze no limit for the point 21ms
     ✓ holistic fix rounds count within the run without a reset 41ms
     ✓ build.holistic falls back to the package.json setting when the run's frozen limits lack it 18ms
     ✓ max --point takes the run's frozen limit with --file and --workflow, else package.json 20ms
     ✓ a headless run never asks 34ms
   ✓ bkit counters grant (6)
     ✓ grants one more full allowance at the used-up limit, and route counts it 81ms
     ✓ grants nothing below the limit, and nothing when nobody can agree 71ms
     ✓ grant gives the allowance for an owner answer at an ask:false pause 48ms
     ✓ grant at an ask:false debug or ship point needs an owner answer after the pause 108ms
     ✓ a grant raises only the loop it was given for 19ms
     ✓ counts grants of the active run only, unless --all-runs 19ms
   ✓ bkit counters progress (19)
     ✓ reports a falling count as closing and recommends another round 12ms
     ✓ loop progress prints the same nextStrategy as status route 13ms
     ✓ reports the same count as stuck and a rising count as worse 21ms
     ✓ leaves codeChanged null when git cannot compare the rounds 10ms
     ✓ judges codeChanged on source only, from the rounds' parent commits 258ms
     ✓ a round with no count reports unknown and no recommendation 12ms
     ✓ does not compare a CI round with a local gate round 2ms
     ✓ compares the last round with the earliest round of the same scope 12ms
     ✓ measures minutesPerRound over all rounds, not only the compared same-scope ones 15ms
     ✓ reports each round's scope 2ms
     ✓ judges codeChanged between the compared same-scope rounds 195ms
     ✓ trendLine names an unknown count instead of claiming no fewer failures 12ms
     ✓ trendLine says the rounds ran different tests 2ms
     ✓ a scope with a line break adds no line to the loop question 1ms
     ✓ trendLine for a fall without a code change says no source code changed 146ms
     ✓ trendLine for the same count states both counts 12ms
     ✓ trendLine prefers different scopes over a missing count 1ms
     ✓ --since-clean over unscoped holistic rounds still compares them 11ms
     ✓ exits 3 on a missing file 0ms
   ✓ loopProgress with a gate (7)
     ✓ adds the group gate's failing tests to each verify round 13ms
     ✓ a red gate row with no failure count makes the round unknown 1ms
     ✓ a red gate row with 0 counted failures makes the round unknown 1ms
     ✓ a verify round whose gate did not run adds no gate failures 1ms
     ✓ a not-run gate then a red gate has no trend 1ms
     ✓ a gate that ran and counted 0 reads 0 beside a not-run round that reads ? 1ms
     ✓ a red gate then a verify round with no gate run has no trend 1ms
   ✓ loopProgress with the holistic gate (4)
     ✓ holistic loop progress adds the holistic gate's failing tests to each round 11ms
     ✓ a clean holistic verify whose gate is red stays a round of the open loop 12ms
     ✓ a clean holistic verify with no gate row stays a round of the open loop 13ms
     ✓ a gate-mixed trend line names the holistic gate, not the group gate 1ms
   ✓ loopTrend (2)
     ✓ a fall without a code change is stuck, not closing 0ms
     ✓ a missing count is unknown, not stuck 0ms
   ✓ bkit counters max (2)
     ✓ returns one point's limit and ask setting, or every point as set 43ms
     ✓ refuses an unknown point 1ms
   ✓ bkit counters rows (5)
     ✓ counts rows of the type since the active run's workflow-started row 2ms
     ✓ an engine-action row between counted rows is not counted 1ms
     ✓ a resumed run does not inherit a crashed run's rows (no workflow-finished between) 1ms
     ✓ route --rows derives the value from typed rows of the active run 1ms
     ✓ starts at 1 on a fresh run, and refuses a bad position or a missing log 1ms
   ✓ bkit counters correction (2)
     ✓ shares correction budget across candidate operations and honors specific limits 4ms
     ✓ refuses a reused correction candidate id with different rows 3ms
   ✓ bkit counters --since-clean retired from route and grant (2)
     ✓ route refuses --since-clean as an unknown flag 1ms
     ✓ grant refuses --since-clean as an unknown flag 1ms
   ❯ bkit counters escalate and escalate grant (14)
     ✓ counters escalate exits 0 while distinct manager episodes remain under maxEscalate 25ms
     ✓ counters escalate scopes episodes by active run, prefers frozen limits over later package.json edits, and exits 3 on missing episode 14ms
     ✓ counters escalate exits 1 at cap with ask-owner question and grantCommand when ask is true 29ms
     ✓ counters escalate exits 1 with route fail when ask is false or headless 31ms
     ✓ counters escalate exits 5 loudly when maxEscalate setting is missing from package.json 10ms
     ✓ counters grant for escalate enforces owner-only escalate pause order on build and non-build workflows and raises maxEscalate 0 by 1 107ms
     ✓ counters grant for escalate rejects non-escalate pause answers after a prior grant or intervening pause and honors timestamp order 51ms
     ✓ counters escalate counts manager directed-fix rows appended via bkit status row with numeric episode 21ms
     ✓ counters grant for escalate refuses non-escalate owner-pause answers after a prior escalate pause or grant 153ms
     ✓ counters escalate shell-quotes --file in grantCommand against spaces and shell metacharacters 28ms
     ✓ counters escalate quotes status file paths containing spaces and metacharacters in grantCommand 35ms
     ✓ counters escalate emits checkout-relative --file path in grantCommand and question when status file is inside the checkout 59ms
     × counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory 61ms
     × counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer 21ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > bkit counters escalate and escalate grant > counters escalate emits a cwd-relative --file path in grantCommand that succeeds when run from a checkout subdirectory
AssertionError: expected 'bkit counters grant --name=ESCALATE -…' to contain '--file=\'../docs/plans/202612/logs/11…'

Expected: "--file='../docs/plans/202612/logs/1188-subdir/status.jsonl'"
Received: "bkit counters grant --name=ESCALATE --file='docs/plans/202612/logs/1188-subdir/status.jsonl' --workflow=build --point=build.escalate --value=1"

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:2434:26
    2432|
    2433|     const grantCommand = String(r.json.grantCommand);
    2434|     expect(grantCommand).toContain(`--file='../${relStatus}'`);
       |                          ^
    2435|     expect(grantCommand).not.toContain(root);
    2436|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/counters.test.ts > bkit counters escalate and escalate grant > counters grant for escalate rejects out-of-order owner-answer even when a row without at sits between pause and answer
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/counters.test.ts:2475:20
    2473|       cwd,
    2474|     );
    2475|     expect(r.code).toBe(1);
       |                    ^
    2476|     expect(r.json).toMatchObject({ granted: false, reason: "owner-answ…
    2477|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 104 passed (106)
   Start at  00:12:46
   Duration  2.90s (tests 85%, import 8%, transform 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-LL1xix/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 168ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (4 tests | 1 failed) 3434ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 465ms
   ❯ workflows summary documentation warnings (3)
     ✓ workflows summary lists unfilled project docs from disk and respects bkit.advisories.ignore 61ms
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1951ms
     × managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 955ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > workflows summary documentation warnings > managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log
AssertionError: expected 'Authorization: Bearer synth-bearer-to…' not to contain 'synth-bearer-token-9876543210'

- Expected
+ Received

- synth-bearer-token-9876543210
+ Authorization: Bearer synth-bearer-token-9876543210
+ https://ci:synth-url-pass-55555@example.com/repo
+ failed at /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-docwarn-Q8EhDu/src/app.ts and /Users/christian/private.txt
+

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:467:30
    465|     const scrubbedErr8 = fs.readFileSync(errFile8, "utf-8");
    466|     const scrubbedStderr8 = fs.readFileSync(stderrFile8, "utf-8");
    467|     expect(scrubbedErr8).not.toContain(bearerSecret);
       |                              ^
    468|     expect(scrubbedErr8).not.toContain(urlPassSecret);
    469|     expect(scrubbedErr8).not.toContain(cwd8);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 3 passed (4)
   Start at  00:12:51
   Duration  4.10s (tests 88%, import 6%, transform 5%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QyuBIq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/status.test.ts

Found 0 warnings and 0 errors.
Finished in 172ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/commands/workflow/status.test.ts (128 tests | 1 failed) 3971ms
   ✓ debug evidence state (5)
     ✓ persists atomic selections and preserves identical evidence generations 10ms
     ✓ resumes saved evidence and replaces it only on explicit new selection 48ms
     ✓ clears saved CI routing immediately for explicit local selection 26ms
     ✓ counts reproduction and fixes only in the active generation 33ms
     ✓ orders covering gates for red tiers and preserves live off 46ms
   ✓ bkit status path (2)
     ✓ returns the main checkout's path outside a worktree, and whether it exists 53ms
     ✓ rejects a month that is not YYYYMM 0ms
   ✓ the status fold (4)
     ✓ skips a row it does not model (no type, an unknown type) and folds the rest 2ms
     ✓ ignores a row type it does not know 2ms
     ✓ refuses a line that is not JSON rather than folding around it (exit 3) 1ms
     ✓ a command reading the log reports the malformed line with exit 3 1ms
   ✓ bkit status route (22)
     ✓ reads the last verdict and failures of a step in the active run, per group 1ms
     ✓ reads a build-plan-execute row written before the step rename as build-plan-tasks 1ms
     ✓ prints the parentSha of the step's last row in the active run, per group 20ms
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 854ms
     ✓ prints the source of the step's last row in the active run, else null 1ms
     ✓ counts absent failures as 0 when a verdict is present 1ms
     ✓ reads an absent failures count on FAIL as null: the count is unknown, not 0 1ms
     ✓ does not leak a completed run's verdict into a fresh run 2ms
     ✓ reads strategy across ALL runs; the previous label does not move the next one 1ms
     ✓ gives STANDARD when no strategy is recorded 1ms
     ✓ prefers the run-level debugMode over an older step value, and reads pushMode and debugAttempt 1ms
     ✓ fails a --require'd mode that is missing or invalid 1ms
     ✓ is a usage error to require a step field without --step 1ms
     ✓ exits 3 when status.jsonl is missing 0ms
     ✓ falls back to the last step carrying debugMode / pushMode when no workflow-meta sets it 1ms
     ✓ reports an invalid mode as null, never as a mode 1ms
     ✓ a previous PIVOT label alone gives STANDARD: no failing test repeats 1ms
     ✓ a previous FINAL label alone gives STANDARD: no failing test repeats 1ms
     ✓ fails a --require'd strategy outside the ladder 1ms
     ✓ fails a --require'd verdict when the last DONE row carries none 1ms
     ✓ reads strategy per group, from the step's last DONE row, within its own workflow 1ms
     ✓ a non-numeric debugAttempt reads as 0 1ms
   ✓ bkit status route fix label from repeated failing tests (11)
     ✓ nextStrategy is STANDARD when no failing test failed in an earlier attempt 1ms
     ✓ nextStrategy is STANDARD for a round with no failing tests after an earlier PIVOT round 1ms
     ✓ nextStrategy is PIVOT when a failing test failed in one earlier attempt 1ms
     ✓ nextStrategy is FINAL when a failing test failed in two earlier attempts 2ms
     ✓ repeats count distinct earlier attempts, not re-runs under one attempt 1ms
     ✓ repeats read the rows of earlier runs of the workflow 1ms
     ✓ a row without failedTests counts as no repeat 2ms
     ✓ a group's repeats read only that group's gate rows 1ms
     ✓ route prints repeatTests with the repeated tests only 1ms
     ✓ a group gate row from an older attempt gives STANDARD and no repeat tests 1ms
     ✓ a gate row from an earlier run gives STANDARD when the active run has no gate row 1ms
   ✓ bkit status resume gate re-run (11)
     ✓ status resume prints gateRerun true for an open red-gate pause with only the loop question undecided 16ms
     ✓ re-runs the gate of a red-gate pause laid out in two files 53ms
     ✓ status resume prints gateRerun false when another question is undecided 13ms
     ✓ status resume prints gateRerun false for a closed pause 12ms
     ✓ status resume prints rerunFrom holistic for a red holistic pause 12ms
     ✓ a pause after build-plan-verify written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 33ms
     ✓ a pause after build-holistic-gate written before decisions counts ran resumes where a run with no file does: Step 10, decision 1 again 32ms
     ✓ a pause after build-run-tests written before decisions counts ran resumes where a run with no file does: Step 12, decision 1 again 33ms
     ✓ a pause after build-plan-gaps-remediate written before decisions counts ran resumes where a run with no file does: Step 8, decision 1 again 31ms
     ✓ a pause after build-plan-gaps-remediate-holistic written before decisions counts ran resumes where a run with no file does: Step 7, decision 1 again 31ms
     ✓ status resume prints gateRerun false with no active run 12ms
   ✓ bkit status resume debug test round (4)
     ✓ a debug run stopped after Step 3 prints what counters derive and status route print for Step 3's round 11ms
     ✓ a debug run that resumes at Step 3 prints its last round, and one with no round prints null 21ms
     ✓ a debug run past Step 3 with no readable test round exits 4 11ms
     ✓ another workflow prints null test round fields 10ms
   ✓ bkit status route step fields (1)
     ✓ status route no longer prints cleanBase 1ms
   ✓ bkit status route --prompt-file (debug Step 1) (14)
     ✓ a fresh run: attempt 1, NORMAL, no repro, every gate 11ms
     ✓ a resumed run keeps its attempt number 10ms
     ✓ finished prior runs do not force SOAK and start with full budget 12ms
     ✓ a resumed run keeps its own fix count and remaining budget 22ms
     ✓ a resumed run that spent its fix limit enters SOAK 11ms
     ✓ the fix limit comes from bkit.workflows.debug.fix.maxAttempts 21ms
     ✓ [soak] and [repro] in the prompt 12ms
     ✓ a resumed run that soaked continues in SOAK 12ms
     ✓ soak rows of a finished run do not force SOAK on the next run 11ms
     ✓ an escalation recorded only in workflow-meta survives a resume 11ms
     ✓ [live=off] in the prompt drops the live gate; the issue body is not read 25ms
     ✓ finds status.jsonl from --fid and --month 91ms
     ✓ refuses --prompt-file for another workflow, and a missing --file without --fid 1ms
     ✓ a missing prompt file is a usage error 1ms
   ✓ bkit status route --workflow=build publish (7)
     ✓ lets the publish token override publish.local 19ms
     ✓ reads publish.local on LOCAL without a token 11ms
     ✓ coerces publish false to true on a non-LOCAL runtime 10ms
     ✓ accepts --prompt-file with --workflow=build 10ms
     ✓ ignores publish=maybe and falls through to config 11ms
     ✓ refuses publish without a runtime-resolved row 10ms
     ✓ prints publishSource for token, local, remote and coerced 40ms
   ✓ bkit status route --expect (4)
     ✓ passes when every field holds the expected value 1ms
     ✓ exits 4 naming a field that holds another value 1ms
     ✓ an expected field is also required: missing exits 4 1ms
     ✓ checks a step field with --step, and refuses an unknown field 1ms
   ✓ bkit status meta (9)
     ✓ appends a workflow-meta row the route read then sees 1ms
     ✓ records openedPr, and refuses the removed --soak-entry and --decision 1ms
     ✓ --debug-attempt=run records the active run's number 1ms
     ✓ meta refuses --plan-source 1ms
     ✓ rejects ["--debug-mode=TURBO"] 1ms
     ✓ rejects ["--push-mode=REMOTE"] 1ms
     ✓ rejects ["--debug-attempt=0"] 1ms
     ✓ rejects [] 1ms
     ✓ never starts a log 1ms
   ❯ bkit status row (13)
     ✓ appends a typed row with fields parsed as JSON where they are JSON 2ms
     ✓ refuses the engine-only types decision-counts and decision-answer 1ms
     × refuses engine-only allowance-granted row type via status row 12ms
     ✓ refuses --type=auto-decision and names bkit decisions record 1ms
     ✓ refuses ["--type=step-done"] 1ms
     ✓ refuses ["--type=Ship_Gate"] 1ms
     ✓ refuses ["--type=x","--field=at=now"] 1ms
     ✓ refuses ["--type=x","--field=Bad=1"] 1ms
     ✓ never starts a log (exit 3) 1ms
     ✓ bkit status row refuses manager-directed-fix and lists the allowed names 1ms
     ✓ bkit status row refuses a directed-fix missing episode and names it 1ms
     ✓ bkit status row appends a complete directed-fix exactly as given 1ms
     ✓ bkit status row accepts owner-answer with and without by 1ms
   ✓ bkit status row owner-pause friction (6)
     ✓ status row owner-pause appends one human-confirm friction row 50ms
     ✓ status row owner-pause skips the friction row when no step-done follows the last owner-pause with the same reason 49ms
     ✓ status row owner-pause with a new reason appends its own row with no step-done in between 75ms
     ✓ status row owner-pause in a later pause appends a same-key recurrence 69ms
     ✓ status row writes no friction row for other types or with BKIT_ENGINE_JOURNAL=off 23ms
     ✓ status row owner-pause keeps the status row and exits 4 when the friction row cannot be written 41ms
   ✓ bkit status invocation (10)
     ✓ issues invocation metadata from an explicit run and registered step 111ms
     ✓ refuses to issue an invocation into a status file outside the issuing checkout 83ms
     ✓ refuses a status file inside a worktree nested under the issuing checkout 65ms
     ✓ still accepts a status file named through a linked alias of the checkout 49ms
     ✓ issues an invocation for a status file that is a link inside the checkout, and the invocation resolves 52ms
     ✓ writes no absolute checkout path into the run's committed invocation event 107ms
     ✓ records the issued invocation in the run status log and rebuilds a deleted receipt 133ms
     ✓ binds group and attempt and registers setup, remediation and ship steps 195ms
     ✓ a standalone invocation named for a shipped subagent without --agent is refused 35ms
     ✓ registers the no-plan conversion step 49ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume routes gateRerun=true rerunFrom=holistic to Step 7 when a takeover task is unticked including after build-tests-red 65ms
     ✓ status resume routes a recorded build-decision row with route=continue or holistic to Step 7 while a takeover task is unticked 95ms
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 716ms
   ✓ bkit status resume after build-plan-tasks HANDOVER (2)
     ✓ routes HANDOVER to build-plan-verify (Step 8, same group) when every task in the group is logged DONE or BLOCKED 26ms
     ✓ keeps build-plan-tasks (Step 7, same group) on HANDOVER when at least one task in the group is still open 23ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/status.test.ts > bkit status row > refuses engine-only allowance-granted row type via status row
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/status.test.ts:1771:20
    1769|       "--field=value=2",
    1770|     ]);
    1771|     expect(r.code).toBe(2);
       |                    ^
    1772|     expect(`${JSON.stringify(r.json)}${r.err}`).toMatch(/counters gran…
    1773|     expect(fs.readFileSync(file, "utf-8")).toBe(before);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 127 passed (128)
   Start at  00:12:57
   Duration  4.52s (tests 91%, import 5%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-tJ06zg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/ledgers/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/ledgers/status.test.ts

Found 0 warnings and 0 errors.
Finished in 184ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/ledgers/status.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/ledgers/status.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/ledgers/status.test.ts (37 tests | 1 failed) 84ms
   ✓ CI evidence selection contract (3)
     ✓ validates atomic CI and local selections with stable evidence identities 3ms
     ✓ validates failedJobCount as a positive whole number outside the identity 0ms
     ✓ validates failedJobs as an array of job names outside the identity 0ms
   ✓ testRunProblem (3)
     ✓ testRunProblem rejects a tested value that is not a full commit sha 0ms
     ✓ testRunProblem rejects a failedTests that is not an array of strings 0ms
     ✓ validates optional local evidence references without rejecting older rows 2ms
   ✓ fold — event log → run array (8)
     ✓ folds a single run, step-done appends to the open run 1ms
     ✓ carries the workflow-started progress link onto its run 0ms
     ✓ preserves multiple phase runs in one log (design → plan → build) 0ms
     ✓ attaches step-done to the latest run of its workflow across two runs of the same phase 0ms
     ✓ de-dupes identical lines (union duplication) — keeps one 0ms
     ✓ orders interleaved (union-shuffled) lines by `at` 0ms
     ✓ fold reads an old subPlan row as its group 1ms
     ✓ merges workflow-meta onto the run (debugAttempt) 0ms
   ✓ appendLine (1)
     ✓ serializes one event as a newline-terminated JSON line 0ms
   ✓ engine-action rows (5)
     ✓ key joins its parts with /, an absent part as -; hash is sha256 hex 1ms
     ✓ records a row and finds it only by the same key and hash 2ms
     ✓ actionHistory returns matching engine-action rows in order while keeping alreadyDone unchanged 1ms
     ✓ skips malformed lines 1ms
     ✓ the fold ignores them 1ms
   ✓ ledger operation receipts (1)
     ✓ preserves tracker changed-hash actions while rejecting ledger operation collisions 2ms
   ✓ ledger operation effect (1)
     ✓ the row block is stored once per operation 53ms
   ✓ CI handoff events (1)
     ✓ preserves handoff events across status folding and rejects stale CI selection 2ms
   ❯ directed status rows (14)
     ✓ DIRECTED_ROW_TYPES holds exactly directed-fix, directed-signoff and directed-change 0ms
     ✓ directedRowProblems refuses each old owner and manager row name 1ms
     ✓ directedRowProblems refuses an unlisted directed- name 0ms
     ✓ directedRowProblems refuses a manage- row 0ms
     ✓ directedRowProblems passes owner-pause, owner-answer and free types 0ms
     ✓ directedRowProblems names every missing directed-fix field 0ms
     ✓ directedRowProblems requires via when by is owner 0ms
     ✓ directedRowProblems requires the raise fields when by is manager 0ms
     ✓ directedRowProblems refuses by and via values outside their sets 0ms
     ✓ directedRowProblems refuses an owner-answer by outside owner and manager 0ms
     ✓ managerUnstickEpisodes groups multiple directed-fix commits by episode, ignores owner rows, and throws in strict mode on missing episode 1ms
     ✓ managerUnstickEpisodes captures first effortBefore/modelBefore, last effortAfter/modelAfter, and string or array files across commits 0ms
     ✓ managerUnstickEpisodes preserves numeric episode and all-digit commit values written via status row and tracks row counts 0ms
     × activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/ledgers/status.test.ts > directed status rows > activeRunStatusRows and managerUnstickEpisodes keep chronological order across rows lacking or carrying unparseable timestamps
AssertionError: expected { episode: 'ep-order', rows: 2, …(9) } to match object { episode: 'ep-order', …(3) }
(7 matching properties omitted from actual)

- Expected
+ Received

  {
    "commits": [
+     "bbb2222",
      "aaa1111",
-     "bbb2222",
    ],
-   "effortAfter": "xhigh",
-   "effortBefore": "medium",
+   "effortAfter": "high",
+   "effortBefore": "high",
    "episode": "ep-order",
  }

 ❯ .bkit/core/engine/ledgers/status.test.ts:1213:25
    1211|     const episodes = managerUnstickEpisodes([laterFix, noAtRow, earlie…
    1212|     expect(episodes).toHaveLength(1);
    1213|     expect(episodes[0]).toMatchObject({
       |                         ^
    1214|       episode: "ep-order",
    1215|       commits: ["aaa1111", "bbb2222"],

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 36 passed (37)
   Start at  00:13:03
   Duration  460ms (transform 37%, tests 29%, import 23%, setup 10%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-S38W0l/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
