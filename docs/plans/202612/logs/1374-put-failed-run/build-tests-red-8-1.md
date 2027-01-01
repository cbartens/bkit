Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the push and the flush save the failure-handover row" | taken-over | taken over from TASK 7 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (248 tests) 215880ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1367ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 345ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 631ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 333ms
     ✓ writes no limits for a workflow with no ask point 342ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 334ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 361ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 636ms
       ✓ a new run in the same chat gets its own session row 396ms
       ✓ names the host with no session field when the host sets no chat-id variable 366ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 543ms
       ✓ workflows start writes a session row with platform unknown when no host is found 554ms
       ✓ a run resumed in another host gets a second session row naming that host 842ms
     ✓ opens the next run after a finished one, and after another workflow's run 351ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 392ms
     ✓ design / plan / build / debug book in the current worktree 385ms
     ✓ --lock-held checks the lock is ours 415ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 410ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 581ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 360ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 366ms
     ✓ an OPEN decision of an earlier run never resurfaces 426ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 307ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 600ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 307ms
     ✓ openDecision gate is null without the header 338ms
     ✓ openDecision gate ignores a Gate line below the header 321ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 762ms
     ✓ handover --post without --question leaves bkit:question unset 576ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 717ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 485ms
     ✓ fail --post drops bkit:question when adding bkit:failed 507ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1798ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 804ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 638ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 2380ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 889ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 318ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 682ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1677ms
     ✓ waiting locates the feature build from main for ship and debug 732ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 545ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 625ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1542ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 363ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 337ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 478ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 321ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 661ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 417ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 722ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 1288ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 357ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 692ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 348ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 971ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 548ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 347ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 862ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 832ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 899ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 883ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 927ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 908ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 673ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 365ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 1298ms
     ✓ --flush with nothing to record commits and pushes nothing 520ms
     ✓ --flush carries the named worktree's logs into the dev commit 1173ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1132ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1593ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1641ms
     ✓ closePr titles the PR by the record it carries 1584ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13065ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2304ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2418ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1588ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1425ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1681ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1733ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1740ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2587ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12713ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1655ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1656ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2303ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1681ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1531ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1626ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1664ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1657ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1457ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1698ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1509ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2497ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2661ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3040ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1863ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1746ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2626ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1557ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1527ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 460ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 351ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 656ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 427ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 380ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1640ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1927ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1493ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 2719ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 1468ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 1323ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 2515ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 1973ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 1498ms
     ✓ abort-mode --push on a feature branch emits localDev null 753ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1516ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1414ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1470ms
     ✓ --push on dev never carries a row whose references name another feature 1477ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1396ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2668ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1132ms
     ✓ --push commits in the named worktree, not the checkout it runs from 568ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3316ms
     ✓ a failed run's new handover gets one failure-handover row 1729ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 1245ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 372ms
     ✓ the push and the flush save the failure-handover row 3760ms
     ✓ a question-handover row carries the blob of its handover 387ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 428ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 767ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 672ms
     ✓ a second run's record does not let this FID's close commit 301ms
     ✓ record is present after workflows close and before the push 630ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1283ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1206ms
       ✓ a run closed by workflow-failed keeps no parked copy 1256ms
       ✓ a run closed by workflow-done keeps no parked copy 1246ms
       ✓ a FAILED run gets no row 1250ms
       ✓ a DONE run gets no row 1179ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1255ms
   ✓ bkit workflows input (28)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 311ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 304ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 351ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 1419ms
     ✓ without a handover every input stays the same 607ms
     ✓ a build started again after a failed build gets the handover start moved aside 880ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 953ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 540ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 610ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 553ms
     ✓ the next input takes the failed run's own handover from origin/dev 348ms
     ✓ the next input holds the handover that workflows handover recorded 1493ms
     ✓ the next input leaves out a handover that is a link out of the checkout 371ms
     ✓ the next input holds the handover of a run that failed before its start row 634ms
     ✓ the handover heading prints its row's time in one fixed form 533ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 1163ms
     ✓ the next input obeys no Git settings from the feature's log folder 577ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 838ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 812ms
     ✓ a debug run in place on dev leaves the localDev report to its push 1573ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 827ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 886ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 1662ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 633ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 469ms
     ✓ puts each --line after the summary, in flag order 460ms
     ✓ --summary prints the file and keeps a copy in --outbox 452ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 444ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 791ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 331ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 618ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 722ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 301ms

 Test Files  1 passed (1)
      Tests  248 passed (248)
   Start at  00:16:43
   Duration  216.51s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-QTvMmB/junit.xml
```
