Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row" | red | failure: expected 'build-plan-tests' to be undefined |
| 24 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root" | red | failure: expected null to match object { type: 'test-span', …(6) } |
| 24 | `.bkit/core/engine/commands/workflow/branches.test.ts` "pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs" | red | failure: expected undefined to match object { type: 'test-span', …(6) } |
| 25 | `.bkit/core/engine/commands/workflow/junit.test.ts` "underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files" | red | failure: expected 1800 to be +0 // Object.is equality |
| 26 | `scripts/harvest/bkit-harvest.test.mjs` "runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha" | red | failure: Expected values to be strictly equal: 2 !== 1 |
| 27 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps" | red | failure: expected { agentWork: +0, tests: +0, …(3) } to deeply equal { agentWork: 3, tests: +0, …(3) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 556ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (272 tests | 1 failed) 273308ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 456ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1642ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 412ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 729ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 346ms
     ✓ writes no limits for a workflow with no ask point 361ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 353ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 390ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 762ms
       ✓ a new run in the same chat gets its own session row 477ms
       ✓ names the host with no session field when the host sets no chat-id variable 411ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 632ms
       ✓ workflows start writes a session row with platform unknown when no host is found 640ms
       ✓ a run resumed in another host gets a second session row naming that host 799ms
     ✓ opens the next run after a finished one, and after another workflow's run 440ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 474ms
     ✓ design / plan / build / debug book in the current worktree 444ms
     ✓ refuses when the lock is live, writing no row 265ms
     ✓ --lock-held checks the lock is ours 564ms
     ✓ rejects an unknown workflow 165ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 432ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 553ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 289ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 277ms
     ✓ an OPEN decision of an earlier run never resurfaces 275ms
     ✓ an OPEN decision mid-build prints its header fields 277ms
     ✓ openDecision carries the Gate header 339ms
     ✓ openDecision carries the Source changed header 298ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 251ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 665ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 354ms
     ✓ openDecision gate is null without the header 351ms
     ✓ openDecision gate ignores a Gate line below the header 358ms
     ✓ reads Test attempt from a tests pause 356ms
   ❯ bkit workflows fail (56)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1892ms
     ✓ workflows fail before the lock keeps the waiting next label 213ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 250ms
     ✓ merged ship failure preserves label order while replacing stale next labels 307ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 749ms
     ✓ writes no row when status.jsonl does not exist 394ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 406ms
     ✓ aborts a rebase only when one is in progress 791ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 565ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 763ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 576ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 1639ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 390ms
     ✓ --max-exceeded says a handover is due without any sentinel 376ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 380ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 474ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 489ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 275ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 246ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 234ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 253ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 274ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 409ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 377ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 385ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 392ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 386ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 372ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 457ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 413ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 1992ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 1855ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 915ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 867ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 940ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1090ms
     ✓ skips an error file in the log folder that is a directory 884ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 957ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 896ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 923ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 315ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 418ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 371ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 388ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 340ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 380ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 335ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 368ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 813ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 360ms
     ✓ bkit workflows fail treats an empty --next-step as absent 353ms
     ✓ a debug run in SOAK mode always needs a handover 588ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1229ms
     × workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1388ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 197ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5291ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 893ms
       ✓ counts subagents of an earlier chat the run's session rows name 963ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1749ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 854ms
       ✓ records no context block, and still closes, outside a Claude Code session 819ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 505ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 527ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 749ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 515ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 531ms
     ✓ records ending held and publish false on the workflow-done row 540ms
     ✓ defaults the close row to ending done 788ms
     ✓ refuses an unknown ending 399ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 741ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 553ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 523ms
     ✓ always writes the telemetry, whatever the runtime 480ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 363ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 488ms
     ✓ an unwritable stats path is logged and never fails the close 447ms
     ✓ appends the completeness row before the workflow-done row 574ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 540ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 548ms
     ✓ writes one completeness row per close 925ms
     ✓ leaves out the previous run's rows that share a second with this run's start 525ms
     ✓ still closes when the completeness check throws 560ms
     ✓ still closes when the completeness row write throws 633ms
     ✓ refuses without status.jsonl and writes nothing 152ms
     ✓ ship: run.pr, size of the squash commit, and coverage 682ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1032ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 593ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 532ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 655ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 574ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 635ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 564ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 589ms
     ✓ --record-step writes the close step's row before workflow-done 380ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 467ms
     ✓ --number without --outbox is a usage error 443ms
     ✓ --flush is ship only 147ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 583ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 524ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 522ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 536ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 396ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 188ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 173ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1340ms
     ✓ --flush with nothing to record commits and pushes nothing 675ms
     ✓ --flush carries the named worktree's logs into the dev commit 1241ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1754ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2089ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2353ms
     ✓ closePr titles the PR by the record it carries 2283ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13628ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2846ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2824ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1952ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2145ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1832ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1945ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2027ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2778ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13038ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2621ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2077ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3623ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2143ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1966ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2067ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2214ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2151ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1719ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1997ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1912ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2881ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3083ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3282ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2024ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1913ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2828ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2063ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2216ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 626ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 367ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 569ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 616ms
       ✓ --ref, no push → route stop, no message 372ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 560ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1690ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1803ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1437ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1693ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1437ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1460ms
     ✓ --push on dev never carries a row whose references name another feature 1459ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1413ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2618ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1409ms
     ✓ --push commits in the named worktree, not the checkout it runs from 684ms
     ✓ rejects --push with --flush, and --flush outside ship 138ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4611ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2674ms
     ✓ preserves unlanded file deletions and ledger additions on close 5420ms
     ✓ preserves dirty work and uncertain branch evidence during close 2866ms
     ✓ preserves a local feature ref changed after its cleanup proof 3307ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1582ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1268ms
     ✓ a close that landed releases the lock 1631ms
     ✓ removes the worktree before it releases the lock 1586ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2156ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13081ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3404ms
       ✓ closePr refuses when the PR base is unknown 1781ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1347ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 109ms
     ✓ exits 12 when there is no versioned draft 111ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 107ms
     ✓ stamps the anchor from the runtime-resolved base commit 134ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 160ms
     ✓ promote copies the plan only 101ms
     ✓ rejects a workflow other than design or plan 98ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 203ms
     ✓ names the branch, not the remote-tracking ref, in each URL 202ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 461ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 227ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 184ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 162ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 705ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 261ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 776ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 342ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 343ms
     ✓ a second run's record does not let this FID's close commit 496ms
     ✓ record is present after workflows close and before the push 1090ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1600ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1249ms
       ✓ a run closed by workflow-failed keeps no parked copy 1239ms
       ✓ a run closed by workflow-done keeps no parked copy 1363ms
       ✓ a FAILED run gets no row 1308ms
       ✓ a DONE run gets no row 1293ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1139ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 121ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 112ms
     ✓ a run with no issue holds the prompt alone 128ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 303ms
     ✓ --plan is appended when the file exists and skipped when it does not 191ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 332ms
     ✓ a missing prompt file exits 13 139ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 160ms
     ✓ a grill file that was never appended is appended once, after a blank line 123ms
     ✓ a workflow with no grill file writes exactly the sections 133ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 528ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 408ms
     ✓ puts each --line after the summary, in flag order 405ms
     ✓ refuses --final-return without --summary-file 105ms
     ✓ --summary prints the file and keeps a copy in --outbox 443ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 367ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 92ms
     ✓ a missing summary file exits 13 before anything is written 98ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 115ms
     ✓ a folder outside the outbox sessions folder is kept 115ms
     ✓ without --session-dir prints no sessionRemoved 100ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 30ms
     ✓ lists ship-failure rows from a run started before their removal 11ms
     ✓ counts an assumed item in an engine file once 25ms
     ✓ summary is FAIL when a plan task is not done 12ms
     ✓ summary is CONCERNS when a deferral was written 14ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 13ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 13ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 20ms
     ✓ summary recommends /bkit-debug on FAIL 45ms
     ✓ summary reports the last attempt 15ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 20ms
     ✓ a design summary carries the organised design's open questions 19ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 16ms
     ✓ ship rolls up choice rows written after a resumed ship run started 19ms
     ✓ refuses a status file with no run of the workflow, and a missing one 4ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 227ms
     ✓ a resumed start with another session keeps the run's first link 417ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 287ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row
AssertionError: expected 'build-plan-tests' to be undefined

- Expected:
undefined

+ Received:
"build-plan-tests"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2173:38
    2171|     expect(secondStatusRow.lastStep).toBeUndefined();
    2172|
    2173|     const allStats = rows(statsPath);
       |                                      ^
    2174|     expect(allStats).toHaveLength(2);
    2175|     const secondOutcome = allStats[1]!;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 271 passed (272)
   Start at  10:42:51
   Duration  274.31s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-7HJ6vB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 273ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (21 tests | 2 failed) 590ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 2ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 1ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 2ms
   ✓ runGateUnderLock (8)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 60ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 61ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 62ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 61ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 65ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 63ms
     ✓ a missing command exits 127 and says so in the log 58ms
     ✓ copies the status file to forwardStatusTo before reading it 61ms
   ❯ underTestsLock (6)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
     ✓ appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists 13ms
     ✓ appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets 3ms
     ✓ resolveSpanTestMs zeroes gave-up and refused runs and preserves heldMs or lock-free duration 0ms
     × appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root 38ms
     × underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files 2ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 5ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 4ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 8ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 17ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > underTestsLock > appendTestSpan records test-span when called from a git checkout subdirectory while still refusing escapes outside the checkout root
AssertionError: expected null to match object { type: 'test-span', …(6) }

- Expected:
{
  "lockWaitMs": 500,
  "outcome": "acquired",
  "slots": 2,
  "step": "branches-push",
  "testMs": 4500,
  "type": "test-span",
  "workflow": "build",
}

+ Received:
null

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:375:22
    373|     // Implicit call from a subdirectory resolves the active run under…
    374|     const implicit = appendTestSpan(sub, baseSpan);
    375|     expect(implicit).toMatchObject({
       |                      ^
    376|       type: "test-span",
    377|       workflow: "build",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > underTestsLock > underTestsLock and resolveSpanTestMs ignore waitMs, heldMs, slots and outcome from non-tests lock status files
AssertionError: expected 1800 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 1800

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:433:31
    431|       return 0;
    432|     });
    433|     expect(dbLock.lockWaitMs).toBe(0);
       |                               ^
    434|     expect(dbLock.slots).toBeNull();
    435|     expect(dbLock.lock).toBeNull();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 19 passed (21)
   Start at  10:47:27
   Duration  878ms (tests 82%, transform 9%, setup 4%, import 4%, worker 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-5MKs2y/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/branches.test.ts

Found 0 warnings and 0 errors.
Finished in 198ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/branches.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/branches.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts (333 tests | 1 failed) 224377ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 316ms
     ✓ rejects missing explicit and ambiguous existing branch selections 346ms
   ✓ branches rebase: classification (32)
     ✓ ledger list does not drift from .gitattributes merge=union 3ms
     ✓ classifies docs/knowledge.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/decisions.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/deferrals.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/failures.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/issues.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/roadmap.md as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/stats.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies .bkit/friction.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies docs/plans/202608/logs/234-x/status.jsonl as an auto-resolvable ledger 1ms
     ✓ classifies every lockfile with a regenerate command as the lockfile shape 1ms
     ✓ refuses src.txt 1ms
     ✓ refuses package.json 1ms
     ✓ refuses .bkit/config.json 1ms
     ✓ refuses docs/testing.md 1ms
     ✓ refuses docs/plans/202608/234-plan.md 0ms
     ✓ refuses apps/web/data.jsonl 0ms
     ✓ refuses docs/plans/202608/logs/234-x/other.jsonl 1ms
     ✓ refuses packages/a/Cargo.lock 1ms
     ✓ classifies only the feature's own plan files as the plan-log shape 2ms
     ✓ matches ledger globs as whole paths: `**` spans any depth, `.` is literal, no prefix match 1ms
     ✓ classifies pnpm-lock.yaml (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies package-lock.json (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies yarn.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies bun.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies Cargo.lock (every manager bkit recognises) as the lockfile shape 1ms
     ✓ classifies go.sum (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies uv.lock (every manager bkit recognises) as the lockfile shape 0ms
     ✓ classifies every generated register as the register shape, and only at its exact path 1ms
     ✓ classifies a doc as embedding a register only when the repo's script lists it 1ms
     ✓ classifies the install record, and only at its exact path 1ms
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 102ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 520ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 579ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 359ms
     ✓ a refused --continue carries git's own reason 412ms
     ✓ --file records nothing for a refused rebase 297ms
     ✓ refuses a code conflict and aborts the rebase on the spot 330ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 385ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 351ms
     ✓ produces byte-identical output to merge=union 1037ms
     ✓ restores a trailing newline so the next append starts on its own line 761ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 699ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1099ms
     ✓ refuses a union that leaves a line which is not JSON 600ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 849ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 643ms
     ✓ refuses a lockfile whose regenerate command fails 579ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 982ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1000ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 948ms
     ✓ refuses and aborts when both sides changed the hand-written region 581ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 577ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 685ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 847ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 544ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 680ms
     ✓ refuses and aborts when a side deleted the install record 502ms
     ✓ refuses a conflicted doc the repo's script does not list 498ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 464ms
     ✓ removes a stale sentinel when the rebase succeeds 600ms
     ✓ exits 4 when no rebase is in progress 205ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 794ms
     ✓ resolves a conflict in each of two replayed commits across rounds 669ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 621ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 891ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 723ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 773ms
     ✓ refuses another feature's plan log and names the rule in the reason 447ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 444ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 804ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 651ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 433ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 716ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 637ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 914ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 562ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 674ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 650ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 790ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1061ms
   ✓ branches anchor-stamp (19)
     ✓ prepends a well-formed block to an unstamped file 35ms
     ✓ records the bkit release, and warns visibly under the block when it is outdated 120ms
     ✓ writes the outdated warning the way prettier formats it, and re-stamps it stably 69ms
     ✓ stamps an empty bkitLatest and no warning when the newest release is unknown 44ms
     ✓ --base-ref stamps the given ref instead of origin/dev (audit reports) 43ms
     ✓ is idempotent: stamping twice with the same args is byte-identical 93ms
     ✓ re-stamping with a different base replaces the block instead of adding a second 73ms
     ✓ plan form (--design names an existing design) stamps designPath + its baseSha; design form stamps neither 73ms
     ✓ --design naming a missing file stamps no design lines; a design with no anchor stamps an empty designBaseSha 89ms
     ✓ fails closed on an empty --base-sha and writes nothing 2ms
     ✓ fails closed on a missing file 2ms
     ✓ two identical-content files stamped with the same base stay equal (Close Workflow cmp -s guard) 56ms
     ✓ strips an unterminated block to the end of the file, as sed's range does 1ms
     ✓ stampAnchor: empty file 1ms
     ✓ stampAnchor: no trailing newline (kept as-is) 1ms
     ✓ stampAnchor: two blocks (both removed) 1ms
     ✓ stampAnchor: close on the line after open (body line kept) 1ms
     ✓ stampAnchor: inline lookalike marker is not a block 1ms
     ✓ stampAnchor: empty field block 1ms
   ✓ branches anchor-read (19)
     ✓ round-trips every field 68ms
     ✓ is silent on an unstamped file: a baseSha-shaped body line is not the anchor 2ms
     ✓ matches only inside the block, and the first occurrence wins 1ms
     ✓ exits 13 on a missing file and 2 on an unknown field 2ms
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 463ms
       ✓ skips (12) with no anchor 518ms
       ✓ skips (12) when the base is unreachable in this clone 598ms
       ✓ skips (12) when nothing landed since the base 490ms
       ✓ runs (0) with the landed path count once dev moved 880ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 457ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 644ms
         ✓ compares with origin/dev when local dev is behind it 939ms
         ✓ names the ref it skipped on when local dev and origin/dev match 489ms
         ✓ errors (2) when --against is given as well 380ms
     ✓ readAnchor: two blocks: the first block's value wins 1ms
     ✓ readAnchor: an unterminated block runs to the end of the file 1ms
     ✓ readAnchor: a field after the close line is outside the block 1ms
     ✓ readAnchor: an empty field reads as the empty string 1ms
     ✓ readAnchor: an empty file has no fields 1ms
   ❯ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 838ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 489ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 676ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 828ms
     × pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 980ms
     ✓ runs exactly one git push 786ms
     ✓ --set-upstream records the upstream 556ms
     ✓ refuses with no branch checked out 415ms
     ✓ --mode=dev refuses a feature checkout 427ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 964ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1686ms
     ✓ --require-ci pushes as-is when dev has not moved 706ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1290ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1836ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 446ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 502ms
     ✓ --mode=abort pushes when the branch has no open PR 583ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 483ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 507ms
     ✓ --open-pr carries the MCP answer and skips gh 599ms
     ✓ --mode=abort on dev pushes plainly without probing 534ms
     ✓ rejects an unknown mode 372ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1653ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 877ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 918ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2355ms
     ✓ skip-ci HEAD on the replay is refused 821ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1583ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2275ms
     ✓ a level local dev is a plain push, recording nothing extra 833ms
     ✓ a record with no commits pushes nothing 604ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 412ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 738ms
     ✓ a rewritten branch is refused, never forced 466ms
     ✓ refuses dev and main with exit 21 and pushes nothing 271ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 670ms
     ✓ refuses a detached HEAD (exit 5) 280ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 543ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 554ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 675ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 770ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 314ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 687ms
     ✓ an up-to-date branch is a no-op 441ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 762ms
     ✓ a fetch that fails exits 10 352ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 431ms
     ✓ scan-diff still reports a new skip when its test … 411ms
     ✓ scan-diff reports a skip moved onto a different t… 398ms
     ✓ scan-diff does not cancel a skip moved between am… 369ms
     ✓ scan-diff does not spend an unchanged duplicate t… 352ms
     ✓ scan-diff recognizes a renamed test file 315ms
     ✓ scan-diff recognizes a suite moved into a differe… 338ms
     ✓ scan-diff does not let unrelated additions hide a… 376ms
     ✓ scan-diff attributes deletion to its old test ins… 384ms
     ✓ scan-diff consumes each moved assertion once and … 382ms
     ✓ scan-diff does not match identical assertions fro… 383ms
     ✓ scan-diff does not match the same leaf test name … 412ms
     ✓ scan-diff does not match a same-named test with d… 399ms
     ✓ scan-diff does not match a same-named test with c… 410ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 419ms
     ✓ --paths with no match exits 1 369ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 266ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 462ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 546ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 407ms
     ✓ --marker reads a diff over 1 MiB 427ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 498ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 448ms
     ✓ scan-diff finds an added skip 452ms
     ✓ scan-diff ignores a skip predating the base 397ms
     ✓ scan-diff reports a disabled test with its line 446ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 411ms
     ✓ scan-diff ignores a removed comment in a test file 429ms
     ✓ scan-diff ignores an assertion moved within the file 479ms
     ✓ scan-diff still reports a removed assertion 469ms
     ✓ scan-diff reports an assertion re-added only outside the test file 460ms
     ✓ scan-diff finds an added pytest mark skip 572ms
     ✓ scan-diff finds an added unittest skip 449ms
     ✓ scan-diff finds an added bare skip call 412ms
     ✓ scan-diff ignores a quoted skip in a documentation file 481ms
     ✓ scan-diff ignores a marker literal in a non-test source file 489ms
     ✓ scan-diff ignores an assertion whose expectation changed 438ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 433ms
     ✓ scan-diff reports a deleted test file 447ms
     ✓ scan-diff never opens a symlinked test file's outside target 3ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 317ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 746ms
     ✓ a title that already carries the marker is left alone 665ms
     ✓ with no open PR: pushes the marker commit and edits no title 770ms
     ✓ a re-run is deduped: no second marker commit 795ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 900ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 337ms
     ✓ --title-set skips gh entirely 593ms
     ✓ refuses dev and main (exit 21) 282ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 1065ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 1973ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 1183ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 2441ms
     ✓ continues only the explicitly recorded target through the public merge command 1548ms
     ✓ fetches the unseen feature head before classifying the base 1019ms
     ✓ fast forwards the feature before either base path is chosen 1665ms
     ✓ merges divergent feature tips without rebasing either side 1017ms
     ✓ continues the feature merge before starting a dev merge 1795ms
     ✓ publishes local code with a CI running head before bookkeeping 1865ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 2676ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 2069ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1542ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1119ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2016ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 991ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1176ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1630ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 972ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1149ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 905ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 816ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 398ms
     ✓ Path B once dev moved; --head checks a given commit 581ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 542ms
     ✓ --merge-docs merges dev when docs/ is behind 674ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 575ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 921ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1024ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 969ms
     ✓ --merge-docs skips an empty bkit:generate script 734ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 623ms
     ✓ --merge-docs never merges on dev itself 528ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 737ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 835ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 740ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 834ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 464ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 1110ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1233ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1345ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 878ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1119ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1423ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1116ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1211ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 822ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 387ms
     ✓ exits 10 when the fetch fails 395ms
     ✓ refuses --merge-docs with --head, and an unknown --head 401ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 935ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 826ms
     ✓ sync writes --sentinel under a linked folder inside the repository 763ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 825ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 906ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 839ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 493ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 518ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2454ms
   ✓ branches sync-dev (7)
     ✓ fast-forwards local dev without checking it out 724ms
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 694ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 885ms
     ✓ a failed install stops ship (16) 728ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 797ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 766ms
     ✓ exits 10 when the fetch fails 575ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 383ms
     ✓ preserves unlanded file type changes in the shared landed comparison 385ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 880ms
     ✓ names only the file whose branch version never reached dev 850ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 839ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1072ms
     ✓ a path under a directory named : that dev never touched is not reported landed 422ms
   ✓ branches land (28)
     ✓ refuses a workflow other than design or plan 295ms
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 478ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1750ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1849ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1732ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 1739ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 3733ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 4092ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 648ms
     ✓ local: names unpushed dev as the cause when the branch carries it 730ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 776ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1644ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1429ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 914ms
     ✓ uses tree entry equivalence for design and plan land cleanup 4554ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1404ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1239ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1143ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 760ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2411ms
     ✓ land removes the worktree when only the copied .env is untracked 1771ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1540ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1689ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2652ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1681ms
     ✓ landPr refuses a main-based PR without retrying 545ms
     ✓ landPr refuses when the PR base is unknown 521ms
     ✓ PR not open (closed): stops (17) at once, no retry 704ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 682ms
     ✓ --attempt names the merge round in a fix commit 608ms
     ✓ commits a rewritten and a deleted tracked file 694ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 545ms
     ✓ reports undeclared and runs nothing with no scripts 405ms
     ✓ reports undeclared and runs nothing with an empty script 403ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 501ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 562ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 412ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 495ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 452ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 524ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 545ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1222ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows writes nothing through a symlinked ledger 249ms
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 308ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/branches.test.ts > branches push > pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs
AssertionError: expected undefined to match object { type: 'test-span', …(6) }

- Expected:
{
  "lockWaitMs": 120,
  "outcome": "acquired",
  "slots": 2,
  "step": "branches-push",
  "testMs": 480,
  "type": "test-span",
  "workflow": "build",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/branches.test.ts:1938:80
    1936|     const featRes = await run(sub, ["push", "--mode=feature"]);
    1937|     expect(featRes.code).toBe(0);
    1938|     expect(readStatusRows(featStatus).find((row) => row.type === "test…
       |                                                                                ^
    1939|       type: "test-span",
    1940|       workflow: "build",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 332 passed (333)
   Start at  10:47:29
   Duration  225.05s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-CDEZN5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 198ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.668959ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.13025ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.616958ms)
  ✔ modelFamily gives one name per model across hosts (0.2735ms)
  ✔ versionAt is null before the first recorded version (0.126291ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (14.276291ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (57.532959ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.880834ms)
  ✔ a stored chat row without the split across runs is read again (2.633917ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.612292ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (3.519167ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (4.192292ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (3.370375ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (3.787375ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (2.183542ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.218333ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (13.685292ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (16.409583ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (11.395875ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (6.283583ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.252917ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.324458ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.563917ms)
  ✔ splitRuns keeps a close step written after the end row in its run (5.255375ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.235083ms)
  ✔ derives held from a workflow-done row ending held (0.061666ms)
  ✔ keeps a normal done run as done (0.064ms)
  ✔ counts held runs in the workflow report (2.132708ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (16.994875ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (52.332208ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (2.949375ms)
  ✔ the plan shape report reads a group plan (2.145458ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.452875ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (50.2405ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.851917ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (438.777416ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.194333ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.728583ms)
  ✔ plan marker and fence regexes are the TS parser's (0.38225ms)
  ✔ buildFacts keys verify rounds by group (0.613958ms)
  ✔ buildFacts still reads an old subPlan run (0.509667ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (1.805542ms)
  ✔ planShape reads groups (1.321917ms)
  ✔ planShape still reads an old sub-plan run (1.5265ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (4.438625ms)
  ✔ validateTotals accepts every row the scans wrote (0.70175ms)
  ✔ validateTotals refuses each kind of mismatched total (6.441458ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.994708ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.69225ms)
  ✔ a schema-2 chat row reads with context names (0.2775ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.75025ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.173833ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.238041ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.141042ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.308583ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.8815ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.465541ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.593ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.186417ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.338791ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.131333ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.12975ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.496709ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.055083ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.43675ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.372416ms)
  ✔ run usage splits one chat by turn time (0.901458ms)
  ✔ agent instance records context at turn 10 (0.211459ms)
  ✔ plan reads count full and partial (0.666542ms)
  ✔ run row records owner waits and stops (1.584417ms)
  ✔ MARK_ROWS is the engine's (0.359ms)
  ✔ report shows per-run tokens and owner waits (1.506208ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (14.053084ms)
  ✔ writableRows skips a chat or run row missing a summary (1.251375ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.782542ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.547333ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (26.776583ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (38.579333ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (96.941417ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (110.245ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (21.42225ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.770209ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.452083ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.640833ms)
  ✔ runRows isolates Object.prototype from __proto__ and constructor step names (1.088083ms)
  ✖ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (17.811084ms)
✖ bkit-harvest (1212.949875ms)
ℹ tests 87
ℹ suites 0
ℹ pass 85
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1450.406375

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ runCheck and renderReport keep failed outcome rows with time null separate from done runs sharing parentSha (17.811084ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  2 !== 1
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:4154:10)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:4092:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: 2,
    expected: 1,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 269ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (93 tests | 1 failed) 3972ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 3ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 192ms
     ✓ counts deleted lines into changed 211ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 356ms
     ✓ is null when first is not an ancestor of last, or either is missing 237ms
     ✓ is all zero for an empty range 99ms
   ✓ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 1ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 4ms
     ✓ planBlock reports converted when a convert row exists 2ms
     ✓ planBlock reads groups from the plan 2ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 2ms
     ✓ planTasks counts tasks per group 3ms
     ✓ is undefined when the feature has no plan file 2ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 2ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 2ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 59ms
     ✓ ending is close-failed when the dispatch is unresolved 43ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 25ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 68ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 45ms
   ✓ agentContextBlock (18)
     ✓ per agent type: the largest context of any of its subagents and how many ran 5ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 3ms
     ✓ context block counts calls by their own time across the run's chats 4ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 2ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 5ms
     ✓ undefined, never a throw, when a folder cannot be read 4ms
     ✓ the block passes outcome-row validation 2ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 7ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 3ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 10ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 4ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 11ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 5ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (2)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 3ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1973ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 2ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 3ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 4ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 3ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 2ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 317ms
   ✓ modelsBlock (11)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 7ms
     ✓ a chat found only by repo, issue and time is marked matched 46ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 36ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 6ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 6ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 34ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 4ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 6ms
     ✓ a Claude Code run's models block copies no other host's chat database 6ms
     ✓ a run naming no host copies no host's chat database at close 4ms
     ✓ a run naming no host still reports its Codex chat as matched at close 48ms
   ❯ five-way time split helpers in run-facts (8)
     ✓ reads Claude main and subagent chat timestamps for idle and records null on other hosts 5ms
     ✓ populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 2ms
     ✓ testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent 0ms
     ✓ stepsBlock produces validate-clean total.split across many short steps without rounding drift 1ms
     ✓ claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps 3ms
     ✓ testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes 0ms
     ✓ stepsBlock isolates Object.prototype from __proto__ and constructor step names 1ms
     × timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps 10ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > timeBlock and stepsBlock keep single-event runs and within-5-minute start/close tails out of idle while preserving longer boundary idle gaps
AssertionError: expected { agentWork: +0, tests: +0, …(3) } to deeply equal { agentWork: 3, tests: +0, …(3) }

- Expected
+ Received

  {
-   "agentWork": 3,
-   "idle": 0,
+   "agentWork": 0,
+   "idle": 3,
    "lockWait": 0,
    "ownerWait": 0,
    "tests": 0,
  }

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:2951:30
    2949|       chatTimestamps: singleTs,
    2950|     });
    2951|     expect(singleTime.split).toEqual({
       |                              ^
    2952|       agentWork: 3,
    2953|       tests: 0,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 92 passed (93)
   Start at  10:51:19
   Duration  4.76s (tests 87%, transform 6%, import 6%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Pb13xR/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
