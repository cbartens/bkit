Enforced: true
Red: 18
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start stops ship when the prompt names dev or main without branch=" | red | failure: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash" | red | failure: #101 to release/2.0: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch word next to a merge target" | red | failure: hotfix-login to dev: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash in its name" | red | failure: #101 to release/1.0: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads `branch` between `to` and a merge target" | red | failure: expected [ { route: 'go', …(76) }, …(3) ] to match object [ { route: 'ask', …(1) }, …(3) ] (188 matching properties omitted from actual) |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when a ship prompt names a merge target" | red | failure: #101 into main: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when a merge target follows the branch to ship" | red | failure: claude/change-login to dev: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a merge target at the end of a sentence" | red | failure: #101 https://x.io/change-log to dev: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a word that ship does not know" | red | failure: #101 claude/fix-logn: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships without a question when it knows every word of the prompt" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ] |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch of origin that this checkout never fetched" | red | failure: #101 claude/fix-login: : expected { route: 'go', …(2) } to deeply equal { route: 'go', …(2) } |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start refuses dev, main and a missing branch after --branch=" | red | failure: main: : expected { route: 'go', askKind: null, …(75) } to match object { route: 'stop', …(1) } (94 matching properties omitted from actual) |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start takes an answer that names a branch only origin has" | red | failure: [bkit-workflows] branch claude/fix-login does not exist : expected 3 to be +0 // Object.is equality |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start offers the branches of the issue that only origin has" | red | failure: expected [] to deeply equal [ 'feat/102-import' ] |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when origin cannot be read" | red | failure: #101 claude/fix-login: expected { code: 3, route: null, …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 21 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start works on the feature a bare feature id names when only its branch exists" | red | failure: expected [ { workflow: 'ship', …(4) }, …(3) ] to deeply equal [ { workflow: 'ship', …(4) }, …(3) ] |
| 21 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start says that the branch of the checkout cannot be chosen for another issue" | red | failure: expected '**Q1 — Branch:** the checkout is on f…' to contain 'cannot be chosen' |
| 22 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "ship writes the session prompt to a file and passes it to `workflows start`" | red | failure: expected '## 🤖 Step 1 — Start Workflow\n\n1. R…' to contain 'Write `/bkit-ship` with all its argum…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (482 tests | 17 failed) 226484ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 86ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 242ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 44ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 81ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 41ms
     ✓ writes no limits for a workflow with no ask point 41ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 39ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 59ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 80ms
       ✓ a new run in the same chat gets its own session row 68ms
       ✓ names the host with no session field when the host sets no chat-id variable 46ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 62ms
       ✓ workflows start writes a session row with platform unknown when no host is found 65ms
       ✓ a run resumed in another host gets a second session row naming that host 67ms
     ✓ opens the next run after a finished one, and after another workflow's run 56ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 52ms
     ✓ design / plan / build / debug book in the current worktree 51ms
     ✓ refuses when the lock is live, writing no row 540ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 841ms
     ✓ rejects an unknown workflow 70ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 71ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 92ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 44ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 44ms
     ✓ an OPEN decision of an earlier run never resurfaces 61ms
     ✓ an OPEN decision mid-build prints its header fields 44ms
     ✓ openDecision carries the Gate header 40ms
     ✓ openDecision carries the Source changed header 41ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 44ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 80ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 39ms
     ✓ openDecision gate is null without the header 43ms
     ✓ openDecision gate ignores a Gate line below the header 42ms
     ✓ reads Test attempt from a tests pause 40ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 124ms
     ✓ handover --post without --question leaves bkit:question unset 77ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 105ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 68ms
     ✓ fail --post drops bkit:question when adding bkit:failed 70ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 246ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 110ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 153ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 684ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 206ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 51ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 99ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 210ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 508ms
     ✓ waiting locates the feature build from main for ship and debug 238ms
     ✓ waiting exits 0 for a completed or failed run 92ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 50ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 149ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 142ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 228ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 52ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 54ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 68ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 49ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 99ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 70ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 110ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 193ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 52ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 106ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 57ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 160ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 78ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 50ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 133ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 125ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 123ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 128ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 132ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 131ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 100ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 52ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 47ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 384ms
     ✓ --flush with nothing to record commits and pushes nothing 156ms
     ✓ --flush carries the named worktree's logs into the dev commit 387ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 333ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 384ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 384ms
     ✓ closePr titles the PR by the record it carries 360ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10849ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 543ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 641ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 380ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 331ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 362ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 372ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 419ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 556ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10602ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 381ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 389ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 536ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 388ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 391ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 425ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 431ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 430ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 362ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 406ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 378ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 551ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 571ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 632ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 398ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 391ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 554ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 385ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 381ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 112ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 89ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 108ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 115ms
       ✓ --ref, no push → route stop, no message 67ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 85ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 437ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 486ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 349ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 666ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 365ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 350ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 595ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 389ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 418ms
     ✓ abort-mode --push on a feature branch emits localDev null 181ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 398ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 367ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 366ms
     ✓ --push on dev never carries a row whose references name another feature 357ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 373ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 741ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 286ms
     ✓ --push commits in the named worktree, not the checkout it runs from 142ms
     ✓ rejects --push with --flush, and --flush outside ship 30ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 943ms
     ✓ a failed run's new handover gets one failure-handover row 484ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 358ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 111ms
     ✓ the push and the flush save the failure-handover row 1066ms
     ✓ a question-handover row carries the blob of its handover 116ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 27ms
     ✓ exits 12 when there is no versioned draft 28ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 28ms
     ✓ stamps the anchor from the runtime-resolved base commit 35ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 43ms
     ✓ promote copies the plan only 28ms
     ✓ rejects a workflow other than design or plan 23ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 47ms
     ✓ names the branch, not the remote-tracking ref, in each URL 46ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 124ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 59ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 52ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 49ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 201ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 68ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 206ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 81ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 76ms
     ✓ a second run's record does not let this FID's close commit 92ms
     ✓ record is present after workflows close and before the push 201ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 376ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 380ms
       ✓ a run closed by workflow-failed keeps no parked copy 384ms
       ✓ a run closed by workflow-done keeps no parked copy 388ms
       ✓ a FAILED run gets no row 382ms
       ✓ a DONE run gets no row 375ms
     ✓ failed handover from dev removes the record and keeps recorded paths 369ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 44ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 44ms
     ✓ a run with no issue holds the prompt alone 42ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 105ms
     ✓ --plan is appended when the file exists and skipped when it does not 66ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 95ms
     ✓ workflows input keeps the text a conversion read 1102ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 132ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 127ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 108ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 107ms
     ✓ a plan that quotes its own input heading keeps its whole section 130ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 103ms
     ✓ a missing prompt file exits 13 41ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 66ms
     ✓ a grill file that was never appended is appended once, after a blank line 45ms
     ✓ a workflow with no grill file writes exactly the sections 44ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 106ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 426ms
     ✓ the next input takes a ship handover that is only on origin/dev 80ms
     ✓ without a handover every input stays the same 240ms
     ✓ a build started again after a failed build gets the handover start moved aside 320ms
     ✓ a moved handover path through a file counts as missing 66ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 308ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 159ms
     ✓ a build input keeps the earlier plan section and picks its own handover 344ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 136ms
       ✓ takes no condition from a handover that repeats an owner decision 143ms
       ✓ takes no condition from a handover that leaves a code block open 136ms
       ✓ still counts the conditions below a handover heading that a comment quotes 70ms
       ✓ names the input's own line number for an unreadable line below a handover 60ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 178ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 176ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 87ms
     ✓ the next input takes the failed run's own handover from origin/dev 119ms
     ✓ the next input holds the handover that workflows handover recorded 470ms
     ✓ the next input leaves out a handover that is a link out of the checkout 136ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 56ms
     ✓ the next input holds the handover of a run that failed before its start row 218ms
     ✓ the handover heading prints its row's time in one fixed form 183ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 384ms
     ✓ the next input obeys no Git settings from the feature's log folder 200ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 46ms
       ✓ refuses a --design that is a link 43ms
       ✓ refuses a --audit that is a link 43ms
       ✓ refuses a --plan that is a link to a missing file 44ms
       ✓ refuses a --plan in a linked folder outside the checkout 46ms
       ✓ refuses a --design in a linked folder outside the checkout 44ms
       ✓ refuses a --audit in a linked folder outside the checkout 43ms
       ✓ refuses a grill file that is a link 46ms
       ✓ refuses an earlier run's input file that is a link 159ms
       ✓ writes no input file through a link at its own path 43ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 26ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 26ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 27ms
       ✓ --fid without --file follows no linked run folder 58ms
       ✓ keeps linked folders that stay inside the checkout 44ms
       ✓ keeps a checkout that lies below a linked path 87ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 57ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 80ms
       ✓ a --design path through a file does not exist 43ms
       ✓ a --audit path through a file does not exist 43ms
       ✓ a --plan path through a file is left out 45ms
       ✓ an earlier run's input path through a file counts as missing 176ms
       ✓ refuses a log folder path through a file: the run folder 70ms
       ✓ refuses a log folder path through a file: the logs folder 70ms
       ✓ refuses a log folder path through a file: the docs folder 68ms
       ✓ keeps Windows line ends as they are 51ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 285ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 277ms
     ✓ a debug run in place on dev leaves the localDev report to its push 400ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 275ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 274ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 411ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 185ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 152ms
     ✓ puts each --line after the summary, in flag order 148ms
     ✓ refuses --final-return without --summary-file 26ms
     ✓ --summary prints the file and keeps a copy in --outbox 150ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 153ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 28ms
     ✓ a missing summary file exits 13 before anything is written 28ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 37ms
     ✓ a folder outside the outbox sessions folder is kept 34ms
     ✓ without --session-dir prints no sessionRemoved 31ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 15ms
     ✓ lists ship-failure rows from a run started before their removal 5ms
     ✓ counts an assumed item in an engine file once 10ms
     ✓ summary is FAIL when a plan task is not done 4ms
     ✓ summary is CONCERNS when a deferral was written 4ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 6ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 5ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 6ms
     ✓ summary recommends /bkit-debug on FAIL 9ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 4ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 5ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 4ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 50ms
     ✓ a resumed start with another session keeps the run's first link 79ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 56ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 262ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 85ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 189ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 85ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 233ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 72ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 47ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 85ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 66ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 83ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 105ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 45ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 855ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 638ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1497ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 588ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 605ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 463ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 603ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 1714ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1115ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2163ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1083ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 3923ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 1893ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1285ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 918ms
     ✓ workflows start resumes the open run and prints the step to continue at 1030ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1317ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 795ms
     ✓ workflows start takes debug's PR push mode and number from the probe 355ms
     ✓ workflows start prints the open decision of a resumed build 748ms
     ✓ workflows start checks the language server and books in the prepared worktree 1600ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 104ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1311ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1067ms
     ✓ workflows start prints exactly its declared output keys in text and json 4170ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 3610ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 1888ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 374ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 967ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 883ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 855ms
     ✓ workflows start judges a session blocker with no open field by its state 133ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1011ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 345ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 352ms
     ✓ tells the owner who holds the lock and since when on a held design start 222ms
     ✓ tells the owner who holds the lock and since when on a held plan start 228ms
     ✓ tells the owner who holds the lock and since when on a held build start 257ms
     ✓ tells the owner who holds the lock and since when on a held debug start 229ms
     ✓ tells the owner who holds the lock and since when on a held ship start 232ms
     ✓ tags a diagnostic line with the verb's prefix once 289ms
     ✓ refuses an invalid --open-pr before it takes the lock 69ms
     ✓ prints no route when the start fails 687ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 248ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 276ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 660ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 553ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 930ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 428ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 418ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 3296ms
     ✓ workflows start stops on the full Stop option of the branch question 261ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 620ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 870ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 517ms
     ✓ workflows start asks again when the issue reply names two issues 369ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 519ms
     ✓ workflows start takes the name given with the letter of Name another branch 1642ms
     ✓ workflows start reads an option letter in bold 1633ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 632ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 812ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 323ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 269ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 2898ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 2884ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 2882ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 558ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 643ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 866ms
   ❯ bkit workflows start — branch words and ruled-out issue replies (4)
     × workflows start stops ship when the prompt names dev or main without branch= 1164ms
     ✓ workflows start ships an existing branch the prompt names without a slash 1989ms
     ✓ workflows start asks again when the answer names more than one issue 2421ms
     ✓ workflows start does not take the issue an answer rules out 610ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1028ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1004ms
     ✓ workflows start reads a reference followed only by `continue` 2071ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 226ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 229ms
     ✓ workflows start does not take a reference from inside the word `!#101` 229ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 230ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 4881ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 572ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 562ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 566ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 621ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (40)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 713ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 725ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 704ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 708ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 712ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 573ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 585ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 591ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 589ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 597ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 624ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 767ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 505ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 617ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 435ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 439ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 592ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 609ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 501ms
     ✓ workflows start stops ship on `main.` 313ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 488ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 493ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 491ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 492ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 494ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 481ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 503ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 463ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 463ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 463ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 469ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 478ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 494ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 471ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 479ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 474ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 233ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 235ms
     ✓ workflows start asks when a sentence holds a longer linear reference 231ms
     ✓ workflows start asks when a sentence holds a longer jira reference 231ms
   ❯ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 640ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1393ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 3134ms
     × workflows start ignores a merge target with a slash 629ms
     ✓ workflows start asks about a branch word after switch, change or set 1630ms
     × workflows start ships a branch word next to a merge target 502ms
     × workflows start ignores a merge target with a slash in its name 606ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3020ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 3558ms
     ✓ workflows start reads origin/ before a branch name as that branch 2587ms
   ✓ bkit workflows start — the words around a merge target (15)
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 556ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 535ms
     ✓ workflows start ships the branch `#101 claude/done!` names 551ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 254ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 237ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 237ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 238ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 225ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 229ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 226ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 222ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 243ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 240ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 252ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 244ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 224ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 226ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 231ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 223ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 227ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 225ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 233ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 231ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 227ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 225ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 224ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 615ms
     ✓ workflows start asks about a switch in the middle of a sentence 224ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 261ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 240ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 238ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 239ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 234ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 241ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 244ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 237ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 243ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 238ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 213ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 214ms
   ✓ bkit workflows start — a second issue read through MCP (1)
     ✓ workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 1011ms
   ❯ bkit workflows start — the word branch before a merge target (1)
     × workflows start reads `branch` between `to` and a merge target 1486ms
   ✓ bkit workflows start — ship from the checkout of another issue (4)
     ✓ workflows start asks for the ship branch when the checkout belongs to another issue 684ms
     ✓ workflows start offers no ship branch when the run's issue has none 255ms
     ✓ workflows start ships without a question from any other checkout 1399ms
     ✓ workflows start takes a hand-made ship branch for no issue of a keyed tracker 760ms
   ❯ bkit workflows start — ship knows every word or asks (6)
     × workflows start asks when a ship prompt names a merge target 646ms
     × workflows start asks when a merge target follows the branch to ship 524ms
     × workflows start asks about a merge target at the end of a sentence 652ms
     × workflows start asks about a word that ship does not know 619ms
     × workflows start ships without a question when it knows every word of the prompt 1581ms
     ✓ workflows start ships without a question for the forms that bkit itself sends 1872ms
   ❯ bkit workflows start — a branch this checkout never fetched (5)
     × workflows start ships a branch of origin that this checkout never fetched 495ms
     × workflows start refuses dev, main and a missing branch after --branch= 469ms
     × workflows start takes an answer that names a branch only origin has 338ms
     × workflows start offers the branches of the issue that only origin has 295ms
     × workflows start asks when origin cannot be read 349ms
   ❯ bkit workflows start — a bare feature id and the checkout of another issue (2)
     × workflows start works on the feature a bare feature id names when only its branch exists 1638ms
     × workflows start says that the branch of the checkout cannot be chosen for another issue 280ms

⎯⎯⎯⎯⎯⎯ Failed Tests 17 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — branch words and ruled-out issue replies > workflows start stops ship when the prompt names dev or main without branch=
AssertionError: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "feat/101-export-csv-report",
+   "locks": [
+     "/tmp/bkit-workflows-JPaxwY/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "offered": [],
+   "route": "go",
+   "writes": [
+     "api repos/tmp/bkit-start-origin-ckTFvn/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-ckTFvn/issues/101/comments --method POST --input -",
    ],
-   "route": "ask",
-   "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:10377:48
    10375|     const into = startRepo();
    10376|     into.branch(BRANCH);
    10377|     expect(await askShip(into, "#101 to dev")).toEqual(branchAsk([BRAN…
       |                                                ^
    10378|
    10379|     const debugging = startRepo();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ignores a merge target with a slash
AssertionError: #101 to release/2.0: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "release/2.0",
-     "feat/101-export-csv-report",
+   "locks": [
+     "/tmp/bkit-workflows-Q16VyK/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "offered": [],
+   "route": "go",
+   "writes": [
+     "api repos/tmp/bkit-start-origin-UAeFKh/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-UAeFKh/issues/101/comments --method POST --input -",
    ],
-   "route": "ask",
-   "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11112:48
    11110|     for (const words of targets) {
    11111|       const prompt = `#101 ${words}`;
    11112|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(["rel…
       |                                                ^
    11113|     }
    11114|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ships a branch word next to a merge target
AssertionError: hotfix-login to dev: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "hotfix-login",
+   "locks": [
+     "/tmp/bkit-workflows-ZN3P7I/docs/plans/202701/logs/hotfix-login-hotfix-login/.lock",
    ],
-   "route": "ask",
+   "offered": [],
+   "route": "go",
    "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11149:48
    11147|     const t = withBranches(["main", BRANCH, "hotfix-login", "staging",…
    11148|     for (const [prompt, offered] of prompts)
    11149|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offer…
       |                                                ^
    11150|   });
    11151|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ignores a merge target with a slash in its name
AssertionError: #101 to release/1.0: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "release/1.0",
-     "feat/101-export-csv-report",
+   "locks": [
+     "/tmp/bkit-workflows-bO4xa4/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "offered": [],
+   "route": "go",
+   "writes": [
+     "api repos/tmp/bkit-start-origin-lrqrze/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-lrqrze/issues/101/comments --method POST --input -",
    ],
-   "route": "ask",
-   "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11162:48
    11160|     for (const [words, offered] of targets) {
    11161|       const prompt = `#101 ${words}`;
    11162|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offer…
       |                                                ^
    11163|     }
    11164|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — the word branch before a merge target > workflows start reads `branch` between `to` and a merge target
AssertionError: expected [ { route: 'go', …(76) }, …(3) ] to match object [ { route: 'ask', …(1) }, …(3) ]
(188 matching properties omitted from actual)

- Expected
+ Received

@@ -1,13 +1,13 @@
  [
    {
-     "askKind": "branch-select",
-     "route": "ask",
+     "askKind": null,
+     "route": "go",
    },
    {
-     "askKind": "branch-select",
-     "route": "ask",
+     "askKind": null,
+     "route": "go",
    },
    {
      "askKind": "branch-select",
      "route": "ask",
    },

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11435:17
    11433|       await ship("#101 change the base to branch release/2.0"),
    11434|     ];
    11435|     expect(got).toMatchObject([
       |                 ^
    11436|       { route: "ask", askKind: "branch-select" },
    11437|       { route: "ask", askKind: "branch-select" },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — ship knows every word or asks > workflows start asks when a ship prompt names a merge target
AssertionError: #101 into main: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "feat/101-export-csv-report",
+   "locks": [
+     "/tmp/bkit-workflows-n3I4Uh/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "offered": [],
+   "route": "go",
+   "writes": [
+     "api repos/tmp/bkit-start-origin-YnjCm8/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-YnjCm8/issues/101/comments --method POST --input -",
    ],
-   "route": "ask",
-   "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11578:48
    11576|     ];
    11577|     for (const [prompt, offered] of prompts)
    11578|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offer…
       |                                                ^
    11579|   });
    11580|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — ship knows every word or asks > workflows start asks when a merge target follows the branch to ship
AssertionError: claude/change-login to dev: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "claude/change-login",
+   "locks": [
+     "/tmp/bkit-workflows-XbnaP5/docs/plans/202701/logs/change-login-claude-change-login/.lock",
    ],
-   "route": "ask",
+   "offered": [],
+   "route": "go",
    "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11601:48
    11599|     ];
    11600|     for (const [prompt, offered] of prompts)
    11601|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offer…
       |                                                ^
    11602|   });
    11603|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — ship knows every word or asks > workflows start asks about a merge target at the end of a sentence
AssertionError: #101 https://x.io/change-log to dev: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "feat/101-export-csv-report",
+   "locks": [
+     "/tmp/bkit-workflows-hyFlN7/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "offered": [],
+   "route": "go",
+   "writes": [
+     "api repos/tmp/bkit-start-origin-S8n9K6/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-S8n9K6/issues/101/comments --method POST --input -",
    ],
-   "route": "ask",
-   "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11619:48
    11617|     ];
    11618|     for (const [prompt, offered] of prompts)
    11619|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offer…
       |                                                ^
    11620|   });
    11621|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — ship knows every word or asks > workflows start asks about a word that ship does not know
AssertionError: #101 claude/fix-logn: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "offered": [
-     "feat/101-export-csv-report",
+   "locks": [
+     "/tmp/bkit-workflows-Pjyfh3/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "offered": [],
+   "route": "go",
+   "writes": [
+     "api repos/tmp/bkit-start-origin-VXogAU/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-VXogAU/issues/101/comments --method POST --input -",
    ],
-   "route": "ask",
-   "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11637:48
    11635|     ];
    11636|     for (const [prompt, offered] of prompts)
    11637|       expect(await askShip(t, prompt), prompt).toEqual(branchAsk(offer…
       |                                                ^
    11638|   });
    11639|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — ship knows every word or asks > workflows start ships without a question when it knows every word of the prompt
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ]

- Expected
+ Received

  [
    {
      "prompt": "/bkit-ship #101 --branch=claude/fix-export",
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
    },
    {
      "prompt": "/bkit-ship #101 Branch=claude/fix-export",
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
    },
    {
      "prompt": "/bkit-ship #101 BRANCH=claude/fix-export",
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
    },
    {
      "prompt": "$bkit-ship #101 claude/fix-export",
-     "route": "go",
-     "shipBranch": "claude/fix-export",
+     "route": null,
+     "shipBranch": null,
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11664:39
    11662|     ];
    11663|     const t = withBranches([own, "claude/fix-export"]);
    11664|     expect(await startEach(t, named)).toEqual(allShip("claude/fix-expo…
       |                                       ^
    11665|
    11666|     const plan = `docs/plans/202607/${CSV_FID}-plan.md`;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a branch this checkout never fetched > workflows start ships a branch of origin that this checkout never fetched
AssertionError: #101 claude/fix-login: : expected { route: 'go', …(2) } to deeply equal { route: 'go', …(2) }

- Expected
+ Received

  {
-   "lookups": 1,
+   "lookups": 0,
    "route": "go",
-   "shipBranch": "claude/fix-login",
+   "shipBranch": "feat/101-export-csv-report",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11712:84
    11710|         .filter((line) => /built-in: git ls-remote (?!.*--exit-code).*…
    11711|       const { route, shipBranch } = r.json;
    11712|       expect({ route, shipBranch, lookups: lookups.length }, `${words}…
       |                                                                                    ^
    11713|         route: "go",
    11714|         shipBranch: branch,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a branch this checkout never fetched > workflows start refuses dev, main and a missing branch after --branch=
AssertionError: main: : expected { route: 'go', askKind: null, …(75) } to match object { route: 'stop', …(1) }
(94 matching properties omitted from actual)

- Expected
+ Received

  {
-   "message": StringContaining "refusing to ship main",
-   "route": "stop",
+   "message": null,
+   "route": "go",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11724:45
    11722|     for (const shared of ["main", "dev"]) {
    11723|       const r = await t.session("ship", `/bkit-ship #101 --branch=${sh…
    11724|       expect(r.json, `${shared}: ${r.err}`).toMatchObject({
       |                                             ^
    11725|         route: "stop",
    11726|         message: expect.stringContaining(`refusing to ship ${shared}`),

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a branch this checkout never fetched > workflows start takes an answer that names a branch only origin has
AssertionError: [bkit-workflows] branch claude/fix-login does not exist
: expected 3 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 3

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11746:29
    11744|     const go = await s.answer("claude/fix-login");
    11745|
    11746|     expect(go.code, go.err).toBe(0);
       |                             ^
    11747|     expect(go.json).toMatchObject({ route: "go", shipBranch: "claude/f…
    11748|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a branch this checkout never fetched > workflows start offers the branches of the issue that only origin has
AssertionError: expected [] to deeply equal [ 'feat/102-import' ]

- Expected
+ Received

- [
-   "feat/102-import",
- ]
+ []

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11759:48
    11757|
    11758|     expect(ask.json, ask.err).toMatchObject({ route: "ask", askKind: "…
    11759|     expect(offeredBranches(ask.json.question)).toEqual(["feat/102-impo…
       |                                                ^
    11760|     const go = await s.answer("A");
    11761|     expect(go.json, go.err).toMatchObject({ route: "go", shipBranch: "…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a branch this checkout never fetched > workflows start asks when origin cannot be read
AssertionError: #101 claude/fix-login: expected { code: 3, route: null, …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
-   "code": 0,
+   "askKind": null,
+   "code": 3,
    "locks": [],
-   "offered": [
-     "feat/101-export-csv-report",
-   ],
-   "route": "ask",
+   "offered": [],
+   "route": null,
    "writes": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11770:46
    11768|
    11769|     for (const words of ["#101 claude/fix-login", "#101 branch=claude/…
    11770|       expect(await askShip(t, words), words).toEqual(branchAsk([own]));
       |                                              ^
    11771|   });
    11772| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a bare feature id and the checkout of another issue > workflows start works on the feature a bare feature id names when only its branch exists
AssertionError: expected [ { workflow: 'ship', …(4) }, …(3) ] to deeply equal [ { workflow: 'ship', …(4) }, …(3) ]

- Expected
+ Received

  [
    {
-     "fid": "102-import",
-     "issueId": "102",
+     "fid": "101-export-csv-report",
+     "issueId": "",
      "route": "go",
      "where": "local branch",
      "workflow": "ship",
    },
    {
-     "fid": "102-import",
-     "issueId": "102",
+     "fid": "101-export-csv-report",
+     "issueId": "",
      "route": "go",
      "where": "only on origin",
      "workflow": "ship",
    },
    {
-     "fid": "102-import",
-     "issueId": "102",
+     "fid": "101-export-csv-report",
+     "issueId": "",
      "route": "go",
      "where": "local branch",
      "workflow": "debug",
    },
    {
-     "fid": "102-import",
-     "issueId": "102",
+     "fid": "101-export-csv-report",
+     "issueId": "",
      "route": "go",
      "where": "only on origin",
      "workflow": "debug",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11797:21
    11795|       }
    11796|     }
    11797|     expect(results).toEqual(
       |                     ^
    11798|       ["ship", "debug"].flatMap((workflow) =>
    11799|         held.map(([where]) => ({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a bare feature id and the checkout of another issue > workflows start says that the branch of the checkout cannot be chosen for another issue
AssertionError: expected '**Q1 — Branch:** the checkout is on f…' to contain 'cannot be chosen'

- Expected
+ Received

- cannot be chosen
+ **Q1 — Branch:** the checkout is on feat/101-export-csv-report, the branch of another issue. Which existing branch did you mean?
+ A) Use branch feat/102-import — ship ships feat/102-import
+ B) Name another branch — reply with its name
+ C) Stop — nothing changes; the run can be started again
+ Recommended: none — only you know which branch you meant
+ Default if unanswered: the run waits for you; the run stops when nobody can be asked
+ Reply with a letter per question. "stop" ends here; nothing has changed yet, so the run can be started again.

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11821:29
    11819|     expect(offeredBranches(r.json.question)).toEqual(["feat/102-import…
    11820|     expect(r.json.question).toContain(own);
    11821|     expect(r.json.question).toContain("cannot be chosen");
       |                             ^
    11822|   });
    11823| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯


 Test Files  1 failed (1)
      Tests  17 failed | 465 passed (482)
   Start at  08:54:14
   Duration  227.01s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-DxlKE1/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

````

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (466 tests | 1 failed) 742ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 3ms
   ✓ build writers re-read briefed skills in each fresh invocation 7ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 1ms
   ✓ holistic remediation reads only the newest brief of each gap group 1ms
   ✓ build writers open only the linked skill files their brief lists 4ms
   ✓ checks installation and group mapping separately at Gate 6 2ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 0ms
   ✓ holistic remediation reads only engine-validated skill paths 0ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 3ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 2ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 48ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 2ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 16ms
     ✓ close next-label snapshots single-quote each label name 18ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 23ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 1ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 2ms
   ✓ every workflow routes a helper the provider stopped 2ms
   ✓ the check for leftover commands lists processes by name only 3ms
   ✓ the check for leftover commands ties a process to the helper's checkout 3ms
   ✓ every manage prompt takes the helper budget from tests progress 3ms
   ✓ the plan-currency prompt reads each diff from files by path 1ms
   ✓ finish repair (1)
     ✓ continues after a successful finish repair in every phase 2ms
   ✓ engine calls (19)
     ✓ auto calls only verbs and flags the CLI has 1ms
     ✓ design calls only verbs and flags the CLI has 1ms
     ✓ plan calls only verbs and flags the CLI has 1ms
     ✓ build calls only verbs and flags the CLI has 2ms
     ✓ debug calls only verbs and flags the CLI has 1ms
     ✓ ship calls only verbs and flags the CLI has 1ms
     ✓ the call check reports an unknown verb and an unknown flag 0ms
     ✓ no workflow names a removed sub-plan flag 1ms
     ✓ no prompt names a Result: launch line or a structured result file 2ms
     ✓ no workflow names a Result: line, a -result.json file or a result-file render 2ms
     ✓ no prompt or workflow names --result-file 3ms
     ✓ no workflow names decision-items.json or decisions compose 1ms
     ✓ no workflow names {OUTBOX_ROOT}/error.md or {OUTBOX}/stderr.log 1ms
     ✓ every workflow that passes --stderr-file says the file holds only the last 20 lines of stderr 2ms
     ✓ no prompt or workflow writes a file with a shell heredoc 2ms
     ✓ no bkit-build bash block puts the owner's words inside a double-quoted argument 1ms
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 1ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 0ms
   ✓ gate logs (13)
     ✓ auto writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ design writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ plan writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes every gate log to the outbox, outside the tree the gate's format check reads 1ms
     ✓ debug writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ ship writes every gate log to the outbox, outside the tree the gate's format check reads 0ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ build writes the trimmed gate log with `tests run --artifact` 1ms
     ✓ debug writes the trimmed gate log with `tests run --artifact` 0ms
     ✓ build never copies or clamps a gate log by hand 1ms
     ✓ debug never copies or clamps a gate log by hand 1ms
     ✓ build routes the test failures on the engine's count, never a count from the log 0ms
     ✓ debug routes the test failures on the engine's count, never a count from the log 0ms
   ✓ debug Step 1 start decisions (3)
     ✓ decides attempt, mode, repro and gates with one `workflows start --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ❯ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `workflows start`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `workflows start`, outside every tracker block 0ms
     ✓ build resolves the FID at Step 1 with `workflows start`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `workflows start`, outside every tracker block 0ms
     ✓ ship resolves the FID at Step 1 with `workflows start`, outside every tracker block 0ms
     ✓ design writes the session prompt to a file and passes it to `workflows start` 1ms
     ✓ plan writes the session prompt to a file and passes it to `workflows start` 1ms
     ✓ build writes the session prompt to a file and passes it to `workflows start` 1ms
     ✓ debug writes the session prompt to a file and passes it to `workflows start` 1ms
     × ship writes the session prompt to a file and passes it to `workflows start` 22ms
   ✓ resume facts (15)
     ✓ build resumes an open decision from `openDecision`, not a file scan 1ms
     ✓ build re-runs a red gate pause instead of asking it 1ms
     ✓ resume takes every pause returned by the engine, including a readable uncounted legacy pause 1ms
     ✓ the verify gate retry preserves its selected files and finishes with only the current run's evidence 8ms
     ✓ the holistic gate retry preserves its selected files and finishes with only the current run's evidence 6ms
     ✓ the Decision Pause holds the display from decisions counts and leaves rerunFrom to decisions route 1ms
     ✓ each ordinary pause replaces its display and route after its final successful check 1ms
     ✓ a Try again on a gate-only verify or holistic pause takes the Gate rerun route from decisions route 1ms
     ✓ a resumed counted pause leaves rerunFrom to decisions route before owner-answer routing 1ms
     ✓ a repaired pause uses the successful check's route and word-for-word loop display 1ms
     ✓ a valid counted resume refreshes its display and a readable legacy pause uses its own questions 1ms
     ✓ Resume asks every other open pause at Decision Pause step 3 1ms
     ✓ build leaves the red-gate re-run conditions to status resume 3ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 0ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 1ms
   ✓ pre-worktree commit (3)
     ✓ design leaves the commit to `workflows start`, which passes the repo root 1ms
     ✓ plan leaves the commit to `workflows start`, which passes the repo root 1ms
     ✓ build leaves the commit to `workflows start`, which passes the repo root 1ms
   ✓ Failure Path (26)
     ✓ every handover that pushes the record ends the final message with its localDev line 3ms
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 0ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 2ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 2ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 0ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 0ms
   ✓ build (56)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 1ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 0ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 0ms
     ✓ Branch Sync merges docs and finishes as its own step 0ms
     ✓ Plan Convert checks the plan, converts one with no task markers, and re-checks 0ms
     ✓ Plan Convert leaves a valid plan with no newer comments alone 0ms
     ✓ build's comment numbers match the step table 6ms
     ✓ the convert step posts under Plan Convert's number and title 0ms
     ✓ Plan Convert's finish carries the plan-check log as an optional artifact 0ms
     ✓ Plan Current posts a comment whether it runs or skips 0ms
     ✓ Plan Current's skipped comment says no plan anchor 0ms
     ✓ issue comments newer than a valid plan send the build through convert once 0ms
     ✓ only convert reads the build-input file, and nothing reads a sub-plan 1ms
     ✓ Step 7 takes the next group's brief and hands execute its path 0ms
     ✓ Step 7 writes a group's tests with their own subagent, records them red and only then invokes execute 0ms
     ✓ a re-run gate that is still red reaches the Decision Pause through the round count 0ms
     ✓ Step 9 takes LOOP from the routed step after a Decision Pause, so a stale held LOOP cannot pick the wrong remediation 0ms
     ✓ a green re-run gate continues without asking 0ms
     ✓ Step 8 verifies a diff cut from the group's start commit 0ms
     ✓ the Decision Pause checks a red gate against the base commit before counting 1ms
     ✓ a red holistic gate routes to the holistic fix round with a Holistic gate Context line 1ms
     ✓ a holistic pause with a red gate asks the loop question and never routes continue 1ms
     ✓ the Decision Pause reads a red holistic gate's log for the base check 0ms
     ✓ Step 10 reads no cleanBase and holds no HOLISTIC_BASE 0ms
     ✓ a no-progress round after a red gate pauses with the loop question 0ms
     ✓ a failing gate or suite test is never a pause item 0ms
     ✓ group-mode verify logs no gap for a test the group gate runs 0ms
     ✓ the execute prompt logs `DONE — TASK {N}`, the line the brief and the commit check read 0ms
     ✓ a Fix now edit is checked with plan-check before the loop goes on 0ms
     ✓ a verify Fix now placed in a new group ticks the gapped task as carried by the new fix task 0ms
     ✓ a Fix now challenge task is rewritten to the owner's direction in place 0ms
     ✓ a hard blocker answered Fix now with no direction is asked again 0ms
     ✓ each Fix now item records its Fix task line before the decision row is finished 0ms
     ✓ Decision Pause step 5 omits --by=owner when decisions answers already lists the item answered Fix now 0ms
     ✓ Decision Pause step 5 asks the owner about an item decisions answers flags 0ms
     ✓ Decision Pause step 7 quotes the handover show, never PAUSE_SHOW 0ms
     ✓ Decision Pause step 5 records each Fix now item's Fix task line before tests plan-check 0ms
     ✓ mid-build plan-check calls in Decision Pause Fix now and Step 8 pass --no-packing 1ms
     ✓ the owner decisions contract names the task block as the Fix now carrier 0ms
     ✓ Decision Pause step 5 writes no second acceptance for a reopened DECIDED or ASSUMED pause 0ms
     ✓ an Accept replaces the task's TEST EXCEPTION field with the owner's reason and date 0ms
     ✓ build writes one input file with every input in Step 2, before any plan check 0ms
     ✓ convert and plan-generate prompts (3)
       ✓ convert copies an input's TEST EXCEPTION and never writes its own 0ms
       ✓ convert names no plan format but the task-block one 0ms
       ✓ convert reads the whole input file; the newer text wins where it and the plan disagree 0ms
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ live docs (1)
     ✓ live docs name no build step the table does not carry 1ms
   ✓ resume (10)
     ✓ design: the Resume line reads `resume` from `workflows start` 0ms
     ✓ plan: the Resume line reads `resume` from `workflows start` 0ms
     ✓ build: the Resume line reads `resume` from `workflows start` 0ms
     ✓ debug: the Resume line reads `resume` from `workflows start` 0ms
     ✓ ship: the Resume line reads `resume` from `workflows start` 0ms
     ✓ design: the step table matches the step headings and their --step= calls 1ms
     ✓ plan: the step table matches the step headings and their --step= calls 1ms
     ✓ build: the step table matches the step headings and their --step= calls 1ms
     ✓ debug: the step table matches the step headings and their --step= calls 1ms
     ✓ ship: the step table matches the step headings and their --step= calls 1ms
   ✓ plan convert skip row (1)
     ✓ writes a build-plan-convert row on the no-conversion route 1ms
   ✓ promoted parsers (1)
     ✓ holds the workflows to the step table 3ms
   ✓ debug (1)
     ✓ records the PR URL in artifacts, not a prUrl field 0ms
   ✓ verdict headers re-ask on PENDING (exit 5) as well as invalid (exit 6) (10)
     ✓ design: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ plan: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ build: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ debug: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ ship: the Finish header line routes exit 5 or 6 to a re-ask 0ms
     ✓ design never reads a verdict outside `steps finish` 0ms
     ✓ plan never reads a verdict outside `steps finish` 0ms
     ✓ build never reads a verdict outside `steps finish` 1ms
     ✓ debug never reads a verdict outside `steps finish` 0ms
     ✓ ship never reads a verdict outside `steps finish` 0ms
   ✓ status route repeatTests (3)
     ✓ status route is used at all four fix-loop repeatTests sites without --require=strategy 2ms
     ✓ every fix-loop route site holds repeatTests and passes Repeat tests in the agent Context 1ms
     ✓ gaps remediate and failure diagnose apply retry and BLOCKED rules for Repeat tests 0ms
   ✓ auto (2)
     ✓ resolves phase, mode and the CI context with one `runs context` call 0ms
     ✓ workflows impose no blanket runtime deadline on workflows or subagents 1ms
   ✓ diff per reader (10)
     ✓ build /Failure Path/ writes the diff right before its agents 1ms
     ✓ build /Step 10 — / writes the diff right before its agents 0ms
     ✓ build /Step 11 — Build Challenge/ writes the diff right before its agents 1ms
     ✓ debug /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Failure Path/ writes the diff right before its agents 0ms
     ✓ ship /Step 5 — / writes the diff right before its agents 0ms
     ✓ build group verify cuts its own diff from the group's start, right before the agent 1ms
     ✓ build hands no agent a raw `git diff` 1ms
     ✓ debug hands no agent a raw `git diff` 0ms
     ✓ ship hands no agent a raw `git diff` 0ms
   ✓ ship (8)
     ✓ ship has no Failure Diagnose or Failure Remediate step and runs Steps 1-11 1ms
     ✓ post-merge check reads the capstone job alone, at the squash commit 0ms
     ✓ the post-merge gate does its own wait: one command, no separate probe or wait 0ms
     ✓ the close removes the worktree and deletes the branch through the command, then leaves it 0ms
     ✓ brings local dev level through the close, never a checkout 0ms
     ✓ skill prune warns and carries on rather than stopping the ship 0ms
     ✓ re-validates through `runs revalidate` and merges through `prs merge --match-head` 0ms
     ✓ closes through `workflows close --flush` 0ms
   ✓ plan caps (2)
     ✓ no prompt or workflow states a literal group cap 8ms
     ✓ plan and build hold the caps `workflows start` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (10)
     ✓ uses phase-owned related issue paths for every tracker 11ms
     ✓ replaces each phase fallback with one complete fenced result 7ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 0ms
     ✓ design close names the file that holds the open questions 1ms
     ✓ plan close names the file that holds the open questions 0ms
     ✓ shows the landing's localDev line after FINAL_RETURN 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 0ms
     ✓ debug: every create_pull_request step passes the printed bodyFile 0ms
     ✓ ship: every create_pull_request step passes the printed bodyFile 0ms
   ✓ highest-version lookups (2)
     ✓ design never lists versions with an `ls` glob 0ms
     ✓ plan never lists versions with an `ls` glob 0ms
   ✓ summary step (5)
     ✓ design writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ plan writes its summary with `workflows summary`, no summary subagent 0ms
     ✓ build writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ debug writes its summary with `workflows summary`, no summary subagent 1ms
     ✓ ship writes its summary with `workflows summary`, no summary subagent 1ms
   ✓ locks (5)
     ✓ design's Locks header no longer waits on the lock file's age 0ms
     ✓ plan's Locks header no longer waits on the lock file's age 0ms
     ✓ build's Locks header no longer waits on the lock file's age 1ms
     ✓ debug's Locks header no longer waits on the lock file's age 0ms
     ✓ ship's Locks header no longer waits on the lock file's age 0ms
   ✓ final return at the close (10)
     ✓ design builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ plan builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ build builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ debug builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ ship builds its final message in `workflows close` and displays it verbatim 1ms
     ✓ design passes its summary file 0ms
     ✓ plan passes its summary file 0ms
     ✓ build passes its summary file 0ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 0ms
     ✓ design: no wired-tracker block STOPs on a missing issue 0ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 0ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: steps gate carries --issue, and `workflows start` resolves the FID 2ms
     ✓ plan: steps gate carries --issue, and `workflows start` resolves the FID 1ms
     ✓ build: steps gate carries --issue, and `workflows start` resolves the FID 3ms
     ✓ debug: steps gate carries --issue, and `workflows start` resolves the FID 2ms
     ✓ ship: steps gate carries --issue, and `workflows start` resolves the FID 2ms
     ✓ design: the No issue bullet sits in a tracker true block 1ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 0ms
     ✓ debug: the No issue bullet sits in a tracker true block 0ms
     ✓ ship: the No issue bullet sits in a tracker true block 0ms
     ✓ design: final messages start with the no-issue warning clause 1ms
     ✓ plan: final messages start with the no-issue warning clause 0ms
     ✓ build: final messages start with the no-issue warning clause 1ms
     ✓ debug: final messages start with the no-issue warning clause 0ms
     ✓ ship: final messages start with the no-issue warning clause 0ms
     ✓ design: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ plan: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ build: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ debug: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ ship: no wired-tracker block extracts the issue from the prompt 0ms
     ✓ design: `workflows start` recovers ISSUE_ID from the branch, with a line for every route 1ms
     ✓ plan: `workflows start` recovers ISSUE_ID from the branch, with a line for every route 1ms
     ✓ build: `workflows start` recovers ISSUE_ID from the branch, with a line for every route 1ms
     ✓ debug: `workflows start` recovers ISSUE_ID from the branch, with a line for every route 1ms
     ✓ ship: `workflows start` recovers ISSUE_ID from the branch, with a line for every route 1ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 1ms
     ✓ plan reads the parent design and audit reports from `workflows start` 1ms
     ✓ design: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ plan: the merge MCP fallback asserts base.ref = dev before merging 0ms
     ✓ ship's merge MCP fallback proves the scoped dev base through the engine before merging 0ms
     ✓ design: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ plan: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ build: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ debug: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ ship: Placeholders rule lets ISSUE_ID be empty in every workflow 0ms
     ✓ design: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ plan: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ debug: the Jira related-issues query drops key != when ISSUE_ID is empty 0ms
     ✓ design: tracker gate items name the attempt, never its skip rule 1ms
     ✓ plan: tracker gate items name the attempt, never its skip rule 4ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 1ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 0ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 1ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 1ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (6)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 1ms
     ✓ the TRIGGER_PR commit is unreachable on dev 1ms
     ✓ debug stops and asks on a foreign path 0ms
     ✓ shows the last dev-pushing verb's localDev line after the close's 0ms
   ✓ ship deferred sweep base (1)
     ✓ ship sweep and Failure Path context diff lines pass --base=origin/dev 0ms
   ✓ input files (2)
     ✓ every agent that reads a `*-input-*.md` file carries the newer-wins bullet 3ms
     ✓ a re-run reads its previous design or plan as superseded context, never as a constraint 0ms
   ✓ fix loops ask only when the last round made no progress (5)
     ✓ build takes a further test round without asking unless the trend is stuck or worse 1ms
     ✓ debug takes a further fix or soak attempt without asking unless the engine says askNow 1ms
     ✓ debug Loop Question shows the engine's lines word for word, never a fixed claim 0ms
     ✓ debug Loop Question grants soak one more allowance on Try again at the used-up limit 0ms
     ✓ ship asks the Merge Question only when the merge attempts are used up 0ms
   ✓ build publish ending (8)
     ✓ resolves publish through workflows start 1ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 1ms
     ✓ keeps the publish=true close path 0ms
     ✓ appends the held roadmap row without roadmap mirror 0ms
     ✓ makes Gate 15 conditional on the held path 0ms
     ✓ runs only the close gate on the held path 0ms
   ✓ build Decision Pause continue route (4)
     ✓ the Decision Pause takes the continue route only through decisions route 1ms
     ✓ the engine ticks the accepted tasks before the build-decision row is recorded 1ms
     ✓ both VERIFY_GAPS lists title an item Task {N} for the decision tick 1ms
     ✓ a verify or holistic decision file leaves Source changed to the engine 0ms
   ✓ questions never re-run a check without a change (1)
     ✓ debug and ship questions offer no answer that re-runs a check without a change 1ms
   ✓ rendered build planned-test lock (3)
     ✓ build exit 11 re-asks pass the engine problem without the planned-test escape 7ms
     ✓ the build summary asks about unproven tests without creating a changed-test question 8ms
     ✓ Pending takeovers loops until every pending takeover group is recorded 6ms
   ✓ recorded planned-test instructions (3)
     ✓ code agents follow the engine refusal and preserve source changes 0ms
     ✓ summary creates only the unproven test question 1ms
     ✓ verify reviews updates made before a recorded baseline for loosened expectations 0ms
   ✓ build planned-test takeovers (2)
     ✓ the build routes a tests-step exit 11 once, and leaves the takeover write to the engine 1ms
     ✓ Step 8 runs pending takeovers first, and a holistic fix goes back through Step 7 1ms
   ✓ build gaps-fix source checks (4)
     ✓ bkit-build gaps-fix source checks measure from the previous step, never HEAD~1 1ms
     ✓ Step 8 does not leave an uncommitted tasks tick plan edit before Step 9 plan scan-diff 1ms
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 13ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 28ms
   ✓ challenge reviewer prompts (5)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 4ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
     ✓ neither challenge prompt describes the review as an attack 0ms
     ✓ Step 11 launches every required reviewer and fails the run on a launched reviewer's refusal 1ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 0ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (7)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 1ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 2ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 1ms
     ✓ bkit-build resumes missing verification commits through full verification and fresh verdicts 1ms
     ✓ bkit-build Limits line names decisions route as the allowance grant 1ms
     ✓ gate metadata reaches remediation only for failed gates and Step 14 returns to fresh tests 1ms
     ✓ plan review clears a stale loop before entering Decision Pause 1ms
   ✓ plan reviewer smaller-alternative finding (5)
     ✓ the plan reviewer's smaller-alternative finding exempts a design-led plan and a choice already asked 0ms
     ✓ the smaller-alternative checks skip every plan that has a source design 0ms
     ✓ the plan reviewer's smaller-alternative question defaults to the plan as written 0ms
     ✓ the converter takes a smallest fix only by owner choice and never one that leaves out a safeguard 0ms
     ✓ the plan generator's smallest-alternative question keeps safeguards and defaults to the plan as written 0ms
   ✓ verify ceiling record exemption (5)
     ✓ holistic integration step exempts a reason-carrying ceiling raise 0ms
     ✓ verify's ceiling bullet says a lowered ceiling is no gap 0ms
     ✓ verify reads the ceiling record from git when a partial diff leaves it out 0ms
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 1ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 7ms
     ✓ bkit-build Step 15 opens UNSETTLED hard-blocker pause with Try again and Stop and skips only on open or post-latest-challenge UNSETTLED 8ms
     ✓ bkit-build Decision Pause names finding id after Task N for CHALLENGE items and id before location for overflow items 3ms
     ✓ bkit-build Step 11 opens CHECK_HARM pause before harmful check and Resume maps UNSETTLED to build.challenge 8ms
     ✓ bkit-build Step 11 passes --round to review open, passes evidence flags to review check, holds validationFindings, and sets CHALLENGE_VALIDATED after CHECK_HARM 4ms
     ✓ bkit-build Step 11 review check single-quotes FINDING_KEY, CHECK_WHY and CHECK_RUN to prevent shell expansion 4ms
     ✓ build review check command single-quotes FINDING_KEY, CHECK_WHY, CHECK_RUN and EVIDENCE_FILE to prevent shell expansion 4ms
   ✓ verify and challenge Fixable rules (5)
     ✓ plan-verify marks takeover-fixable tests and decision-settled gaps Fixable: true and reserves Fixable: false for unmade choices 0ms
     ✓ bkit-build-plan-verify notes adversarial-only bypass spellings outside DONE WHEN instead of blocking 0ms
     ✓ plan-verify and plan-tests prompts keep the Fixable entry line and the wording restored after Task 6 0ms
     ✓ bkit-build-challenge-1 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
     ✓ bkit-build-challenge-2 marks takeover-fixable tests and decision-settled findings fixable: true and reserves fixable: false for unmade choices 0ms
   ✓ owner Stop writes full handover (3)
     ✓ bkit-debug.md: Loop Question Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-build.md: Decision Pause Stop invokes bkit-debug-abort-handover before workflows handover 1ms
     ✓ bkit-ship.md: Merge Question Stop invokes bkit-debug-abort-handover and separates handover from lock release 1ms
   ✓ orchestrators settle open questions before close (4)
     ✓ design Step 10 settles open questions by Decision order with one bkit-design-update call and a decisions record per question before the summary 1ms
     ✓ plan Step 7 settles open questions by Decision order with one bkit-plan-update call, a plan check and a decisions record per question before the summary 1ms
     ✓ plan and design take an owner override of a settled question through the Owner answers round 1ms
     ✓ design Step 10 and plan Step 7 pass settled questions to decisions record via a file rather than double-quoted shell placeholders 1ms
   ✓ Plan review workflow wiring (2)
     ✓ bkit-build wires plans summary and PLAN_REVIEW Decision Pause matching step-table routes 1ms
     ✓ ship lists and defers assumed items before unchanged merge safeguards 1ms
   ✓ fix loops drop strategy labels (3)
     ✓ workflows pass Repeat tests without Strategy, --strategy, or --require=strategy 3ms
     ✓ fix and handover prompts enforce retry rule, BLOCKED escape hatch, and drop Strategy 1ms
     ✓ context.md triggers web block on retry rounds or SOAK without strategy labels 0ms
   ✓ challenge round 1 prompt invariants (group 3) (2)
     ✓ bkit-debug-failure-diagnose Step 16 FAIL rule includes BLOCKED Recommended Remediation 0ms
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 1ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 2ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 1, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 1ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 1 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 1ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 34ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms
     ✓ Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 2ms
   ✓ build Decision Pause shows the owner's words beside each recorded answer 1ms
   ✓ build Decision Pause guards the Owner quote and decisions answers echo on an owner answer 1ms
   ✓ manage prompts do not reference an undefined BKIT placeholder in Owner answers 1ms
   ✓ every manage prompt sizes an unsized issue before the owner check for size L and larger 1ms
   ✓ the Claude manage prompt starts CLI workers with a one-hour prompt cache 1ms
   ✓ fix-loop tier raising and trend recording (#1192) (6)
     ✓ shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier 1ms
     ✓ build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier 1ms
     ✓ build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent 1ms
     ✓ debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised 1ms
     ✓ debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop 1ms
     ✓ debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds 1ms
   ✓ a planned test that is itself wrong (2)
     ✓ verify sends a wrong planned test back to the tests step 1ms
     ✓ the fixer skips a wrong planned test 0ms
   ✓ accepted conditions at Plan Convert (2)
     ✓ Step 4 compares a converted plan with its input 1ms
     ✓ Step 4 compares an earlier conversion with its input on a resume 1ms
   ✓ Step 1 runs one workflows start (4)
     ✓ every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2 11ms
     ✓ no phase workflow runs a command workflows start replaces in Step 2, and each names its Step 2 title 3ms
     ✓ Step 1 shared clauses in instructions.md cover all five phase workflows without five copies 24ms
     ✓ every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks 11ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Step 1 FID check > ship writes the session prompt to a file and passes it to `workflows start`
AssertionError: expected '## 🤖 Step 1 — Start Workflow\n\n1. R…' to contain 'Write `/bkit-ship` with all its argum…'

- Expected
+ Received

- Write `/bkit-ship` with all its arguments verbatim, no surrounding brief or `/bkit-auto` command, to `{SESSION_DIR}/prompt.md`
+ ## 🤖 Step 1 — Start Workflow
+
+ 1. Resolve the binary and the session folder:
+    ```bash
+    "$(dirname "$(git rev-parse --path-format=absolute --git-common-dir)")/node_modules/.bin/bkit" repo info
+    ```
+    Hold `bkit` as `BKIT`, `sessionDir` as `SESSION_DIR`.
+ 2. Write the session prompt verbatim to `{SESSION_DIR}/prompt.md` → resolve the issue, `FID`, lock and worktree and open the run:
+    ```bash
+    "{BKIT}" workflows start --workflow=ship<!-- bkit:tracker true start --> --post<!-- bkit:tracker true end --> --session-dir="{SESSION_DIR}" --prompt-file="{SESSION_DIR}/prompt.md"
+    ```
+    A re-run below appends its flags to this command and keeps those added before it.
+    <!-- bkit:tracker true start -->
+    **If** exit 80 with `mcpStep` = `issue-fetch` → read the issue via the tracker MCP (**Tracker**) → write the description raw to `{SESSION_DIR}/issue-description.md`, the comments oldest first as JSON to `{SESSION_DIR}/issue-comments.json` and `{ title, url, state, labels }` as JSON to `{SESSION_DIR}/issue-facts.json` → re-run the command.
+    <!-- bkit:tracker true end -->
+    Hold `ownerRepo` as `OWNER_REPO`, `owner` as `OWNER`, `repo` as `REPO`, `branch` as `BRANCH`, `repoRoot` as `REPO_ROOT`, `outboxRoot` as `OUTBOX_ROOT`, `outbox` as `OUTBOX`, `fid` as `FID`, `month` as `YYYYMM`, `lockToken` as `LOCK_TOKEN`, `issueId` as `ISSUE_ID`, `ref` as `REF`, `title` as `TITLE`, `url` as `URL`, `state` as `STATE`, `file` as `STATUS`, `run` as `RUN`, `worktreePath` as `WORKTREE_PATH`, `logDir` as `LOG_DIR`, `runtimeHeadless` as `RUNTIME_HEADLESS`.
+    <!-- bkit:tracker true start -->
+    Hold `trackerTeam` as `TRACKER_TEAM`, `trackerProject` as `TRACKER_PROJECT`, `trackerSite` as `TRACKER_SITE`.
+    Hold `labels` as `LABELS`, `trackerState` as `TRACKER_STATE`, `board` as `BOARD`, `boardSkipped`.
+    <!-- bkit:tracker true end -->
+    Hold `bookRoot` as `BOOK_ROOT`, `runtimeWorktrees` as `RUNTIME_WORKTREES`, `shipBranch` as `SHIP_BRANCH`.
+    Update `BRANCH` = `SHIP_BRANCH`, and carry `SHIP_BRANCH` to every later step.
+    **If** `branchWarning` non-null → emit it → continue.
+    **If** `route` = `stop` and `noIssueWarning` non-null → line 1 of the final message = `noIssueWarning`.
+    Emit each `advisories` line.
+    Route:
+    - **If** `route` = `go` → next sub-step.
+    - **If** `route` = `ask` → ask the owner `question` in this session, using the available host question tool when permitted, or intact in plain text, with no tests or edits. Write no status row; end turn → wait for the answer; no status file yet. Then write the reply with the file-write tool to `{SESSION_DIR}/owner-answer.md` and re-run the command with `--answer-file="{SESSION_DIR}/owner-answer.md"`; never the **Failure Path**.
+    - **If** `route` = `stop` → tell the owner `message` → **STOP**, with no **Failure Path**, label, comment or status row.
+    - **Else** (non-zero exit) → hold `fid`, `month`, `lockToken`, `file` and `worktreePath` when printed → **Failure Path**, naming `fids` on exit 4 and `blockers` on exit 14.
+ 3. <!-- bkit:tracker true start -->
+    **If** `labelsWrite.done`, `boardWrite.done` or `tracker.done` = false → make each failed write via the tracker MCP: the printed `labels` (`add` on Linear), `trackerState` and `board` (**Labels** fallback), and the comment in `commentFile` (**Comments**).
+    <!-- bkit:tracker true end -->
+ 4. Enter the worktree and check `pwd`:
+    ```bash
+    cd "{WORKTREE_PATH}"
+    pwd
+    ```
+ 5. **Language-server lookups:** Route on the printed `languageServer`:
+    - **If** this Claude Code or Codex desktop parent chat has verified per-chat isolation **and** `languageServer.canSwitch` = true → it may switch to `{WORKTREE_PATH}`.
+    - **Else** → leave the project unchanged.
+      - Explain `languageServer.reason` or unverified isolation.
+      - Use text search within `languageServer.searchRoot`.
+ 6. Record the step:
+    ```bash
+    "{BKIT}" steps done --workflow=ship --step=ship-start-workflow --file="{STATUS}" --commit=none >/dev/null || exit 1
+    ```
+
+ ### 🔒 Gate 1 — Start Workflow
+
+ ```bash
+ "{BKIT}" steps gate --workflow=ship --step=ship-start-workflow --progress-number=1 --fid={FID} --month={YYYYMM} --token={LOCK_TOKEN}<!-- bkit:tracker true start --> --issue="{ISSUE_ID}"<!-- bkit:tracker true end --> --placeholder=OWNER_REPO={OWNER_REPO} --placeholder=BRANCH={BRANCH} --placeholder=RUNTIME_WORKTREES={RUNTIME_WORKTREES}
+ ```
+
+ - [ ] Mechanical checks passed (`steps gate`)
+ - [ ] Issue comment attempted when applicable
+ - [ ] Issue resolved
+ - [ ] Worktree ready and run opened
+ - [ ] Outbox created
+
+ <!-- bkit:tracker true start -->
+
+ - [ ] Issue update attempted
+
+ <!-- bkit:tracker true end -->
+
+ ---
+

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:983:21
    981|       const step1 = section(workflow(name), /Step 1 — Start Workflow/);
    982|       expect(step1).toContain("`sessionDir` as `SESSION_DIR`");
    983|       expect(step1).toContain(sentence);
       |                     ^
    984|       expect(step1).toContain('--prompt-file="{SESSION_DIR}/prompt.md"…
    985|       expect(step1).not.toContain("tr '[:upper:]' '[:lower:]'");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 465 passed (466)
   Start at  08:58:02
   Duration  1.25s (tests 65%, import 19%, transform 14%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-jiPJJK/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
