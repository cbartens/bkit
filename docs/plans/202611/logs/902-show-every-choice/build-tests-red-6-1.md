Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202611/902-show-every-choice-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "bkit workflows summary > ship rolls up choice rows written after a resumed ship run started" | red | failure: expected '\nNone\n' to contain 'debug.fix' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.0.5 /Users/christian/Documents/GitHub/bkit/.worktrees/902-show-every-choice

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (253 tests | 1 failed) 132489ms
   ✓ bkit workflows start (19)
     ✓ warns when the previous run for this fid was holey 108ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 362ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 83ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 74ms
     ✓ writes no limits for a workflow with no ask point 77ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 72ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 89ms
     ✓ start records the chat that runs the workflow (4)
       ✓ writes one session row per chat; a resume in the same chat adds none 99ms
       ✓ a new run in the same chat gets its own session row 97ms
       ✓ writes none outside Claude Code 84ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 88ms
     ✓ opens the next run after a finished one, and after another workflow's run 90ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 120ms
     ✓ design / plan / build / debug book in the current worktree 129ms
     ✓ refuses when the lock is live, writing no row 70ms
     ✓ --lock-held checks the lock is ours 106ms
     ✓ rejects an unknown workflow 54ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 90ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 136ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 78ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 72ms
     ✓ an OPEN decision of an earlier run never resurfaces 86ms
     ✓ an OPEN decision mid-build prints its header fields 76ms
     ✓ openDecision carries the Gate header 72ms
     ✓ openDecision carries the Source changed header 72ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 71ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 142ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 73ms
     ✓ openDecision gate is null without the header 72ms
     ✓ openDecision gate ignores a Gate line below the header 77ms
     ✓ reads Test attempt from a tests pause 79ms
   ✓ bkit workflows fail (48)
     ✓ writes workflow-failed, releases its lock, and reports no handover 143ms
     ✓ writes no row when status.jsonl does not exist 107ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 111ms
     ✓ aborts a rebase only when one is in progress 236ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 183ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 196ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 136ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 436ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 123ms
     ✓ --max-exceeded says a handover is due without any sentinel 110ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 89ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 117ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 132ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 65ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 66ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 62ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 64ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 66ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 108ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 106ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 110ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 104ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 105ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 94ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 119ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 107ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 332ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 322ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 171ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 151ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 142ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 153ms
     ✓ skips an error file in the log folder that is a directory 155ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 157ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 156ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 151ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 90ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 118ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 108ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 107ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 89ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 101ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 90ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 76ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 132ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 77ms
     ✓ bkit workflows fail treats an empty --next-step as absent 86ms
     ✓ a debug run in SOAK mode always needs a handover 109ms
   ✓ bkit workflows close (27)
     ✓ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 228ms
       ✓ counts subagents of an earlier chat the run's session rows name 220ms
       ✓ records no context block, and still closes, outside a Claude Code session 218ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 211ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 226ms
     ✓ records ending held and publish false on the workflow-done row 220ms
     ✓ defaults the close row to ending done 218ms
     ✓ refuses an unknown ending 88ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 221ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 222ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 217ms
     ✓ always writes the telemetry, whatever the runtime 206ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 165ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 198ms
     ✓ an unwritable stats path is logged and never fails the close 186ms
     ✓ appends the completeness row before the workflow-done row 224ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 210ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 213ms
     ✓ writes one completeness row per close 359ms
     ✓ leaves out the previous run's rows that share a second with this run's start 199ms
     ✓ still closes when the completeness check throws 217ms
     ✓ still closes when the completeness row write throws 217ms
     ✓ refuses without status.jsonl and writes nothing 66ms
     ✓ ship: run.pr, size of the squash commit, and coverage 244ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 337ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 217ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 202ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 272ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 263ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 286ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 262ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 261ms
     ✓ --record-step writes the close step's row before workflow-done 184ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 201ms
     ✓ --number without --outbox is a usage error 187ms
     ✓ --flush is ship only 79ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 268ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 269ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 292ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 287ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 217ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 111ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 100ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 671ms
     ✓ --flush with nothing to record commits and pushes nothing 362ms
     ✓ --flush carries the named worktree's logs into the dev commit 647ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 871ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1303ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1320ms
     ✓ closePr titles the PR by the record it carries 1236ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12312ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1694ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1806ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1014ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1238ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1269ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1275ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1066ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1691ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11959ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1062ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1039ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1354ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1009ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1007ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1117ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1121ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1128ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 991ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1102ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1057ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1763ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1857ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1846ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1112ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1042ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1734ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1046ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1039ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 272ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 203ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 419ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 258ms
       ✓ --ref, no push → route stop, no message 154ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 349ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 732ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 867ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 716ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 836ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 712ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 720ms
     ✓ --push on dev never carries a row whose references name another feature 711ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 682ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1363ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 814ms
     ✓ --push commits in the named worktree, not the checkout it runs from 340ms
     ✓ rejects --push with --flush, and --flush outside ship 65ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 819ms
     ✓ preserves unlanded file deletions and ledger additions on close 1609ms
     ✓ preserves dirty work and uncertain branch evidence during close 1600ms
     ✓ preserves a local feature ref changed after its cleanup proof 1602ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 899ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 668ms
     ✓ a close that landed releases the lock 857ms
     ✓ removes the worktree before it releases the lock 855ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1459ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12095ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2497ms
       ✓ closePr refuses when the PR base is unknown 1323ms
     ✓ leaves a worktree no workflow created, and its branch, in place 721ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 67ms
     ✓ exits 12 when there is no versioned draft 59ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 61ms
     ✓ stamps the anchor from the runtime-resolved base commit 77ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 96ms
     ✓ promote copies the plan only 91ms
     ✓ rejects a workflow other than design or plan 84ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 118ms
     ✓ names the branch, not the remote-tracking ref, in each URL 106ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 112ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 112ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 283ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 159ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 408ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 192ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 172ms
     ✓ a second run's record does not let this FID's close commit 217ms
     ✓ record is present after workflows close and before the push 401ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 800ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 789ms
       ✓ a run closed by workflow-failed keeps no parked copy 773ms
       ✓ a run closed by workflow-done keeps no parked copy 792ms
       ✓ a FAILED run gets no row 903ms
       ✓ a DONE run gets no row 783ms
     ✓ failed handover from dev removes the record and keeps recorded paths 712ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 81ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 75ms
     ✓ a run with no issue holds the prompt alone 77ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 171ms
     ✓ --plan is appended when the file exists and skipped when it does not 107ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 177ms
     ✓ a missing prompt file exits 13 77ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 101ms
     ✓ a grill file that was never appended is appended once, after a blank line 79ms
     ✓ a workflow with no grill file writes exactly the sections 79ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 289ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 227ms
     ✓ puts each --line after the summary, in flag order 227ms
     ✓ refuses --final-return without --summary-file 61ms
     ✓ --summary prints the file and keeps a copy in --outbox 228ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 223ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 59ms
     ✓ a missing summary file exits 13 before anything is written 59ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 78ms
     ✓ a folder outside the outbox sessions folder is kept 70ms
     ✓ without --session-dir prints no sessionRemoved 66ms
   ❯ bkit workflows summary (15)
     ✓ passes publish into the summary input 21ms
     ✓ lists ship-failure rows from a run started before their removal 8ms
     ✓ counts an assumed item in an engine file once 17ms
     ✓ summary is FAIL when a plan task is not done 8ms
     ✓ summary is CONCERNS when a deferral was written 8ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 7ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 8ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 9ms
     ✓ summary recommends /bkit-debug on FAIL 15ms
     ✓ summary reports the last attempt 8ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 7ms
     ✓ a design summary carries the organised design's open questions 8ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 7ms
     × ship rolls up choice rows written after a resumed ship run started 11ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 98ms
     ✓ a resumed start with another session keeps the run's first link 126ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 109ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows summary > ship rolls up choice rows written after a resumed ship run started
AssertionError: expected '\nNone\n' to contain 'debug.fix'

- Expected
+ Received

- debug.fix
+
+ None
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5535:21
    5534|   });
    5535|
    5536|   it("refuses a status file with no run of the workflow, and a missing…
       |                    ^
    5537|     const cwd = tree([]);
    5538|     expect((await summarize(cwd, "ship")).code).toBe(16);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 252 passed (253)
   Start at  23:25:52
   Duration  132.70s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-nbPNPS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
