Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail rejects path-traversal --fid before resolving worktree or escalate settings" | red | failure: [bkit-workflows] Managed run hand-off: 9 of 9 manager unstick episodes remain for build. Lock and session stay open; report the failing step and error to the manager (re-run with --escalate-declined if the manager declines). : expected 8 to be 2 // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows" | red | failure: expected '\n\nEpisodes: 2 (4 commit rows).\n\n\|…' to contain 'Episodes: 2 (3 commit rows).' |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories" | red | failure: expected false to be true // Object.is equality |
| 18 | `.bkit/core/engine/commands/analysis.test.ts` "computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals" | red | failure: Cannot read properties of null (reading 'episodes') |
| 19 | `.bkit/core/engine/shared/settings.test.ts` "invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate" | red | failure: expected [] to deeply equal [ 'plan.escalate.maxEscalate', …(3) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 334ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (275 tests | 3 failed) 295859ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 307ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1076ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 224ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 422ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 218ms
     ✓ writes no limits for a workflow with no ask point 212ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 218ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 261ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 509ms
       ✓ a new run in the same chat gets its own session row 264ms
       ✓ names the host with no session field when the host sets no chat-id variable 218ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 442ms
       ✓ workflows start writes a session row with platform unknown when no host is found 449ms
       ✓ a run resumed in another host gets a second session row naming that host 700ms
     ✓ opens the next run after a finished one, and after another workflow's run 278ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 286ms
     ✓ design / plan / build / debug book in the current worktree 288ms
     ✓ refuses when the lock is live, writing no row 151ms
     ✓ --lock-held checks the lock is ours 299ms
     ✓ rejects an unknown workflow 130ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 265ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 449ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 256ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 234ms
     ✓ an OPEN decision of an earlier run never resurfaces 273ms
     ✓ an OPEN decision mid-build prints its header fields 231ms
     ✓ openDecision carries the Gate header 226ms
     ✓ openDecision carries the Source changed header 241ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 229ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 446ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 250ms
     ✓ openDecision gate is null without the header 248ms
     ✓ openDecision gate ignores a Gate line below the header 246ms
     ✓ reads Test attempt from a tests pause 228ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1966ms
     ✓ workflows fail before the lock keeps the waiting next label 172ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 404ms
     ✓ merged ship failure preserves label order while replacing stale next labels 209ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 409ms
     ✓ writes no row when status.jsonl does not exist 293ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 270ms
     ✓ aborts a rebase only when one is in progress 830ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 580ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 659ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 386ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1161ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 337ms
     ✓ --max-exceeded says a handover is due without any sentinel 276ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 308ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 323ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 325ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 148ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 138ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 155ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 154ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 136ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 206ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 223ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 217ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 238ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 317ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 264ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 406ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 312ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1250ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1117ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 565ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 508ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 545ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 554ms
     ✓ skips an error file in the log folder that is a directory 526ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 540ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 484ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 608ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 245ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 306ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 285ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 279ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 259ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 293ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 290ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 291ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 495ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 356ms
     ✓ bkit workflows fail treats an empty --next-step as absent 286ms
     ✓ a debug run in SOAK mode always needs a handover 304ms
   ❯ bkit workflows close (33)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 724ms
       ✓ counts subagents of an earlier chat the run's session rows name 770ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 754ms
       ✓ records no context block, and still closes, outside a Claude Code session 742ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 668ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 718ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1201ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 740ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 753ms
     ✓ records ending held and publish false on the workflow-done row 728ms
     ✓ defaults the close row to ending done 766ms
     ✓ refuses an unknown ending 348ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 686ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 659ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 749ms
     ✓ always writes the telemetry, whatever the runtime 567ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 469ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 544ms
     ✓ an unwritable stats path is logged and never fails the close 512ms
     ✓ appends the completeness row before the workflow-done row 631ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 588ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 560ms
     ✓ writes one completeness row per close 887ms
     ✓ leaves out the previous run's rows that share a second with this run's start 533ms
     ✓ still closes when the completeness check throws 564ms
     ✓ still closes when the completeness row write throws 566ms
     ✓ refuses without status.jsonl and writes nothing 150ms
     ✓ ship: run.pr, size of the squash commit, and coverage 648ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 950ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 583ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 538ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1173ms
     × workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 268ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 690ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 677ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 749ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 881ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 925ms
     ✓ --record-step writes the close step's row before workflow-done 629ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 545ms
     ✓ --number without --outbox is a usage error 513ms
     ✓ --flush is ship only 182ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 648ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 663ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 694ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 708ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 511ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 255ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 217ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1480ms
     ✓ --flush with nothing to record commits and pushes nothing 789ms
     ✓ --flush carries the named worktree's logs into the dev commit 1536ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1936ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2250ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2010ms
     ✓ closePr titles the PR by the record it carries 1961ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14264ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2838ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3014ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1843ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1728ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1689ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1888ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3117ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4607ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14909ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3318ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3201ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4562ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1859ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1664ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1972ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2829ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3217ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3126ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3431ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1959ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3317ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 5221ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 5198ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3360ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3516ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5037ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3567ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2125ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 585ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 410ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 549ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 504ms
       ✓ --ref, no push → route stop, no message 325ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 424ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1521ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1829ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1762ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2284ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2569ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2697ms
     ✓ --push on dev never carries a row whose references name another feature 2703ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2438ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 4831ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2433ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1181ms
     ✓ rejects --push with --flush, and --flush outside ship 264ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2407ms
     ✓ preserves unlanded file deletions and ledger additions on close 3592ms
     ✓ preserves dirty work and uncertain branch evidence during close 4104ms
     ✓ preserves a local feature ref changed after its cleanup proof 4953ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2555ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1999ms
     ✓ a close that landed releases the lock 2148ms
     ✓ removes the worktree before it releases the lock 2063ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3021ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13855ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3869ms
       ✓ closePr refuses when the PR base is unknown 1948ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1442ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 111ms
     ✓ exits 12 when there is no versioned draft 106ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 111ms
     ✓ stamps the anchor from the runtime-resolved base commit 149ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 174ms
     ✓ promote copies the plan only 111ms
     ✓ rejects a workflow other than design or plan 99ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 192ms
     ✓ names the branch, not the remote-tracking ref, in each URL 182ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 498ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 235ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 201ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 181ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 553ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 274ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 762ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 311ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 282ms
     ✓ a second run's record does not let this FID's close commit 336ms
     ✓ record is present after workflows close and before the push 666ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1393ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1417ms
       ✓ a run closed by workflow-failed keeps no parked copy 1408ms
       ✓ a run closed by workflow-done keeps no parked copy 1635ms
       ✓ a FAILED run gets no row 1557ms
       ✓ a DONE run gets no row 1428ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1405ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 157ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 159ms
     ✓ a run with no issue holds the prompt alone 160ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 361ms
     ✓ --plan is appended when the file exists and skipped when it does not 236ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 415ms
     ✓ a missing prompt file exits 13 227ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 284ms
     ✓ a grill file that was never appended is appended once, after a blank line 175ms
     ✓ a workflow with no grill file writes exactly the sections 205ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 691ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 564ms
     ✓ puts each --line after the summary, in flag order 716ms
     ✓ refuses --final-return without --summary-file 157ms
     ✓ --summary prints the file and keeps a copy in --outbox 754ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 942ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 165ms
     ✓ a missing summary file exits 13 before anything is written 160ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 236ms
     ✓ a folder outside the outbox sessions folder is kept 228ms
     ✓ without --session-dir prints no sessionRemoved 266ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 53ms
     ✓ lists ship-failure rows from a run started before their removal 22ms
     ✓ counts an assumed item in an engine file once 52ms
     ✓ summary is FAIL when a plan task is not done 37ms
     ✓ summary is CONCERNS when a deferral was written 35ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 39ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 34ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 32ms
     ✓ summary recommends /bkit-debug on FAIL 73ms
     ✓ summary reports the last attempt 24ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 32ms
     ✓ a design summary carries the organised design's open questions 27ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 24ms
     ✓ ship rolls up choice rows written after a resumed ship run started 28ms
     ✓ refuses a status file with no run of the workflow, and a missing one 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 385ms
     ✓ a resumed start with another session keeps the run's first link 497ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 386ms
   ❯ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (7)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 597ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1279ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 598ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1310ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 526ms
     × workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 479ms
     × isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 435ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows
AssertionError: expected '\n\nEpisodes: 2 (4 commit rows).\n\n|…' to contain 'Episodes: 2 (3 commit rows).'

- Expected
+ Received

- Episodes: 2 (3 commit rows).
+
+
+ Episodes: 2 (4 commit rows).
+
+ | Episode | Step | Effort | Model | Commits | Files | Why |
+ | --- | --- | --- | --- | --- | --- | --- |
+ | `ep-before` | build-group-gate | medium → high | claude-opus-4-7 → claude-opus-4-7 | `0000000` | `src/old.ts` | prior run offset row |
+ | `ep-order` | build-group-gate | medium → xhigh | claude-sonnet-4-6 → claude-opus-4-7 | `aaa1111`, `aaa1111`, `bbb2222` | `src/a.ts`, `src/b.ts` | multi-commit merge=union episode |
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:3131:21
    3129|     expect(section).toContain("Episodes: 2 (3 commit rows).");
    3130|     expect(section).toContain("`ep-subsec`");
    3131|     expect(section).toContain("`ep-order`");
       |                     ^
    3132|     expect(section).not.toContain("`ep-before`");
    3133|     expect(section).toContain("medium → xhigh");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start & fail — manager escalate limits and Failure Path hand-off > workflows fail rejects path-traversal --fid before resolving worktree or escalate settings
AssertionError: [bkit-workflows] Managed run hand-off: 9 of 9 manager unstick episodes remain for build. Lock and session stay open; report the failing step and error to the manager (re-run with --escalate-declined if the manager declines).
: expected 8 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 8

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:6665:43
    6663|     expect(traversal.code, traversal.err).toBe(2);
    6664|     expect(traversal.json).toBeUndefined();
    6665|     expect(fs.existsSync(lock.path)).toBe(true);
       |                                           ^
    6666|     expect(rows(statusOf(cwd)).some((r) => r.type === "workflow-failed…
    6667|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start & fail — manager escalate limits and Failure Path hand-off > isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:6693:34
    6691|     expect(isManagedRun(cwdSym)).toBe(true);
    6692|
    6693|     // Unreadable manage/<parent> directory (0o000) fails closed witho…
       |                                  ^
    6694|     const cwdPerm = repo();
    6695|     const commonPerm = git(cwdPerm, "rev-parse", "--path-format=absolu…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 272 passed (275)
   Start at  18:59:16
   Duration  296.55s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-a4Uvsq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/analysis.test.ts

Found 0 warnings and 0 errors.
Finished in 227ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/analysis.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/analysis.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/commands/analysis.test.ts (43 tests | 1 failed) 54ms
   ✓ newFailuresThisRun — per-run delta over cumulative totals (5)
     ✓ a flat cumulative total is NOT a new failure each run 3ms
     ✓ a rising total marks exactly the run that raised it 1ms
     ✓ deltas are per-repo — another repo's ledger must not leak in 0ms
     ✓ a falling total is not an error run — triage folding duplicates away 0ms
     ✓ uses the newest prior row, not file order 0ms
   ✓ computeRegression — #183 size↔outcome (WS4-T3) (9)
     ✓ computes error rate per size bucket 1ms
     ✓ dispatch-size threshold is the first bucket with errorRate > 50% 0ms
     ✓ defaults dispatch-size threshold to 1000 when no bucket exceeds 50% 1ms
     ✓ counts an outcome row as trusted when a shell-bus counter row shares its repo, workflow and parentSha 1ms
     ✓ counts an outcome row with no counter row as untrusted 1ms
     ✓ counts an outcome row as untrusted when its matching counter row is model-self-report 0ms
     ✓ does not trust an outcome row because of a shell-bus counter from another parentSha, workflow or repo 0ms
     ✓ counts an outcome row without a parentSha as untrusted 0ms
     ✓ handles empty input 0ms
   ✓ computeComplianceRates — per-rule compliance (WS4-T3, WS-2→WS-4 edge) (3)
     ✓ computes pass rate per rule from kind:compliance rows 1ms
     ✓ returns empty array for no compliance rows 1ms
     ✓ handles all-fail rule 0ms
   ✓ computeVersionCompliance (1)
     ✓ computes per-bkit.version compliance trend 9ms
   ✓ computeDeferralDiscipline (6)
     ✓ rates unjustified deferrals per (subagent, model) 2ms
     ✓ splits one subagent across the models that ran it 1ms
     ✓ attributes orchestrator-written rows to the workflow 1ms
     ✓ buckets a missing reason as unspecified, not as a justification 0ms
     ✓ ranks the worst offender first 0ms
     ✓ returns nothing when no deferrals exist 0ms
   ✓ computeElapsedStats (3)
     ✓ computes mean/p50/min/max over time.totalMinutes 0ms
     ✓ leaves out rows whose time is null (start unknown) 0ms
     ✓ handles empty input 0ms
   ✓ computeChallengeGate (1)
     ✓ counts build runs by challenge size, leaving out runs with no gate 2ms
   ✓ computeRunFigures — hosts (1)
     ✓ computeRunFigures lists one host row per run from outcome.models and none when no row has models 1ms
   ✓ computeCounts (2)
     ✓ counts by kind, by.workflow, repo 1ms
     ✓ counts a direct chat's rows of a kind apart from workflow rows 0ms
   ✓ runAnalysis — full report (WS4-T3) (9)
     ✓ produces a report from JSONL files on disk 2ms
     ✓ matches counter rows to outcome rows by parentSha on rows written without schema 1ms
     ✓ reports a direct chat's outcome, counter and compliance rows apart from workflow rows 2ms
     ✓ handles missing files gracefully 1ms
     ✓ folds deferral rows from a ledger path into the discipline rate 1ms
     ✓ aggregates post-compaction rules re-read counts and rate and handles zero-compaction runs 1ms
     ✓ ignores unmeasured legacy compaction rows and keeps outcome and context compaction pairs coherent 3ms
     ✓ resolves outcome compaction pairs from one scope and ignores non-integer compaction values 1ms
     ✓ counts harvested chat rows with empty, object-map, and null usage.byRun 1ms
   ❯ computeUnstickStats (3)
     ✓ computeUnstickStats aggregates episodes, runs, rows, and effort/model transitions 1ms
     ✓ computeUnstickStats ignores outcomes without unsticks and keeps workflow and utility apart 1ms
     × computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/analysis.test.ts > computeUnstickStats > computeUnstickStats skips null, non-array list, missing string fields, and non-finite unsticks payloads without throwing or poisoning totals
TypeError: Cannot read properties of null (reading 'episodes')
 ❯ computeUnstickStats .bkit/core/engine/commands/analysis.ts:705:30
    703|   for (const r of outcomeRows) {
    704|     const u = r.unsticks;
    705|     if (u === undefined || u.episodes <= 0) continue;
       |                              ^
    706|     runs += 1;
    707|     episodes += u.episodes;
 ❯ .bkit/core/engine/commands/analysis.test.ts:1371:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 42 passed (43)
   Start at  19:05:10
   Duration  275ms (tests 45%, setup 26%, transform 13%, import 12%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-ayD0cV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/shared/settings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/shared/settings.test.ts

Found 0 warnings and 0 errors.
Finished in 199ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/shared/settings.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/shared/settings.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

 ❯ .bkit/core/engine/shared/settings.test.ts (48 tests | 1 failed) 121ms
   ❯ readBkitConfig (47)
     ✓ defaults every key without package.json, without a bkit key, or with unparseable JSON 5ms
     ✓ reads each key 2ms
     ✓ reads tracker.default github 1ms
     ✓ reads tracker.default linear 1ms
     ✓ reads tracker.default jira 1ms
     ✓ reads tracker.default none 1ms
     ✓ reads an unsupported tracker.default as the default 1ms
     ✓ records no unknown tracker for tracker.default undefined 1ms
     ✓ records no unknown tracker for tracker.default  1ms
     ✓ records no unknown tracker for tracker.default github 1ms
     ✓ records no unknown tracker for tracker.default none 1ms
     ✓ reads the per-moment tracker states, defaulting each missing or blank one 2ms
     ✓ reads the opencode provider, the installed providers and the cloud variant 1ms
     ✓ reads an unsupported or wrongly typed opencode provider as none 3ms
     ✓ keeps only supported provider names in providers.opencode.installed, and reads a non-array as none 2ms
     ✓ falls back to the default cloud variant on an unknown or wrongly typed cloud.agent 3ms
     ✓ reads the dependency updater as renovate, dependabot or none; anything else is unset 5ms
     ✓ tells an explicitly set tracker.default and cloud.agent from an absent or empty one, whatever the value 6ms
     ✓ reports nothing explicit without package.json or with unparseable JSON 2ms
     ✓ reads workflows.minFreeGb as a number 0 or more, else the default 5ms
     ✓ reads tracker.github.project as a board, false as an opt-out, anything else as not configured 7ms
     ✓ falls back per key on a wrongly typed value 1ms
     ✓ keeps only non-empty string lanes, and reads a non-array testing.ciRequired as none 1ms
     ✓ reads testing.minPushPaths as non-empty strings, else []: the floor is not a setting 3ms
     ✓ reads testing.ciSkipPaths as non-empty strings, else [] 4ms
     ✓ reads testing.ciGenerated as non-empty strings, else []: the floor is not a setting 4ms
     ✓ ciGeneratedSteps always holds the floor, and adds the repo's steps once each 0ms
     ✓ defaults design.grill ask to true and every other ask point to false 1ms
     ✓ build.holistic defaults to ask false, max 2 1ms
     ✓ preserves explicit ask true on a non-grill point over the false default 1ms
     ✓ reads each ask point's ask and limit, falling back per key 2ms
     ✓ names each invalid ask setting by its dotted key 0ms
     ✓ tasks defaults to 5, 25, 10 and 3 2ms
     ✓ tasks falls back on an invalid value 6ms
     ✓ defaults build.publish to true 1ms
     ✓ reads an explicit publish.local false 1ms
     ✓ coerces publish.remote false to true 1ms
     ✓ lists every invalid build.publish key 0ms
     ✓ reports a non-object publish block 1ms
     ✓ readBkitConfig reads workflows.maxLoadPerCore as a finite number 0 or more, else 1 7ms
     ✓ defaults autoCompactWindow to 300000 and reads valid integers 2ms
     ✓ accepts autoCompactWindow range bounds 100000 and 1000000 1ms
     ✓ falls back to 300000 on out-of-range or non-integer autoCompactWindow 6ms
     ✓ readEscalateSetting returns ok with ask and maxEscalate when configured 1ms
     ✓ readEscalateSetting fails loudly with no fallback default when missing or invalid 7ms
     ✓ readEscalateSetting accepts maxEscalate 0 to disable episodes 1ms
     × invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate 8ms
   ✓ package manager (1)
     ✓ builds script and install commands from the one runner 0ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/shared/settings.test.ts > readBkitConfig > invalidEscalateSettings flags partial escalate blocks missing ask or maxEscalate
AssertionError: expected [] to deeply equal [ 'plan.escalate.maxEscalate', …(3) ]

- Expected
+ Received

- [
-   "plan.escalate.maxEscalate",
-   "build.escalate.ask",
-   "ship.escalate.ask",
-   "ship.escalate.maxEscalate",
- ]
+ []

 ❯ .bkit/core/engine/shared/settings.test.ts:589:7
    587|         ship: { escalate: {} },
    588|       }),
    589|     ).toEqual([
       |       ^
    590|       "plan.escalate.maxEscalate",
    591|       "build.escalate.ask",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 47 passed (48)
   Start at  19:05:12
   Duration  370ms (tests 60%, setup 18%, transform 11%, import 9%, worker 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Mm0fWV/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
