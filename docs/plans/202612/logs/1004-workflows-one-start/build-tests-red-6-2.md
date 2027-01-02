Enforced: true
Red: 2
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 2

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks ship for the issue when a bare number is all that the prompt names" | red | failure: expected [ { checkout: 'dev', …(6) }, { …(7) } ] to deeply equal [ { checkout: 'dev', …(6) }, { …(7) } ] |
| 23 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the issue that answers a lone bare number" | red | failure: expected [ { workflow: 'ship', …(7) }, …(2) ] to deeply equal [ { workflow: 'ship', …(7) }, …(2) ] |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (498 tests | 2 failed) 320977ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 121ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 352ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 73ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 116ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 61ms
     ✓ writes no limits for a workflow with no ask point 61ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 57ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 89ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 115ms
       ✓ a new run in the same chat gets its own session row 93ms
       ✓ names the host with no session field when the host sets no chat-id variable 66ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 88ms
       ✓ workflows start writes a session row with platform unknown when no host is found 85ms
       ✓ a run resumed in another host gets a second session row naming that host 83ms
     ✓ opens the next run after a finished one, and after another workflow's run 75ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 68ms
     ✓ design / plan / build / debug book in the current worktree 80ms
     ✓ refuses when the lock is live, writing no row 824ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 1234ms
     ✓ rejects an unknown workflow 91ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 105ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 133ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 66ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 65ms
     ✓ an OPEN decision of an earlier run never resurfaces 91ms
     ✓ an OPEN decision mid-build prints its header fields 68ms
     ✓ openDecision carries the Gate header 69ms
     ✓ openDecision carries the Source changed header 66ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 60ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 111ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 59ms
     ✓ openDecision gate is null without the header 51ms
     ✓ openDecision gate ignores a Gate line below the header 63ms
     ✓ reads Test attempt from a tests pause 58ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 170ms
     ✓ handover --post without --question leaves bkit:question unset 99ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 137ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 98ms
     ✓ fail --post drops bkit:question when adding bkit:failed 95ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 341ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 155ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 233ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 941ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 289ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 67ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 133ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 278ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 669ms
     ✓ waiting locates the feature build from main for ship and debug 310ms
     ✓ waiting exits 0 for a completed or failed run 120ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 63ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 217ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 206ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 311ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 74ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 82ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 98ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 73ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 132ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 89ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 140ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 252ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 66ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 119ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 64ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 216ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 101ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 68ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 176ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 155ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 159ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 175ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 180ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 175ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 140ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 78ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 71ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 554ms
     ✓ --flush with nothing to record commits and pushes nothing 212ms
     ✓ --flush carries the named worktree's logs into the dev commit 551ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 453ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 514ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 533ms
     ✓ closePr titles the PR by the record it carries 481ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11122ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 803ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 924ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 558ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 493ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 521ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 511ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 606ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 796ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10928ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 557ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 567ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 797ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 583ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 615ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 626ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 608ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 663ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 625ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 672ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 661ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 866ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 895ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1060ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 658ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 640ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 911ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 587ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 577ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 191ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 138ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 177ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 193ms
       ✓ --ref, no push → route stop, no message 110ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 128ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 633ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 700ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 547ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 1020ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 527ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 483ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 897ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 602ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 607ms
     ✓ abort-mode --push on a feature branch emits localDev null 280ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 594ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 580ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 626ms
     ✓ --push on dev never carries a row whose references name another feature 569ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 558ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1104ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 441ms
     ✓ --push commits in the named worktree, not the checkout it runs from 232ms
     ✓ rejects --push with --flush, and --flush outside ship 51ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1376ms
     ✓ a failed run's new handover gets one failure-handover row 649ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 429ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 127ms
     ✓ the push and the flush save the failure-handover row 1273ms
     ✓ a question-handover row carries the blob of its handover 140ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 31ms
     ✓ exits 12 when there is no versioned draft 31ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 32ms
     ✓ stamps the anchor from the runtime-resolved base commit 38ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 51ms
     ✓ promote copies the plan only 36ms
     ✓ rejects a workflow other than design or plan 29ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 56ms
     ✓ names the branch, not the remote-tracking ref, in each URL 51ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 161ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 78ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 75ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 69ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 261ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 91ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 270ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 108ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 90ms
     ✓ a second run's record does not let this FID's close commit 128ms
     ✓ record is present after workflows close and before the push 246ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 510ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 492ms
       ✓ a run closed by workflow-failed keeps no parked copy 471ms
       ✓ a run closed by workflow-done keeps no parked copy 458ms
       ✓ a FAILED run gets no row 447ms
       ✓ a DONE run gets no row 472ms
     ✓ failed handover from dev removes the record and keeps recorded paths 439ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 54ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 55ms
     ✓ a run with no issue holds the prompt alone 52ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 123ms
     ✓ --plan is appended when the file exists and skipped when it does not 94ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 116ms
     ✓ workflows input keeps the text a conversion read 1356ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 153ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 157ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 144ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 142ms
     ✓ a plan that quotes its own input heading keeps its whole section 148ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 124ms
     ✓ a missing prompt file exits 13 57ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 83ms
     ✓ a grill file that was never appended is appended once, after a blank line 57ms
     ✓ a workflow with no grill file writes exactly the sections 59ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 136ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 542ms
     ✓ the next input takes a ship handover that is only on origin/dev 103ms
     ✓ without a handover every input stays the same 327ms
     ✓ a build started again after a failed build gets the handover start moved aside 437ms
     ✓ a moved handover path through a file counts as missing 85ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 399ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 200ms
     ✓ a build input keeps the earlier plan section and picks its own handover 411ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 187ms
       ✓ takes no condition from a handover that repeats an owner decision 196ms
       ✓ takes no condition from a handover that leaves a code block open 178ms
       ✓ still counts the conditions below a handover heading that a comment quotes 101ms
       ✓ names the input's own line number for an unreadable line below a handover 95ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 259ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 250ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 127ms
     ✓ the next input takes the failed run's own handover from origin/dev 158ms
     ✓ the next input holds the handover that workflows handover recorded 642ms
     ✓ the next input leaves out a handover that is a link out of the checkout 183ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 78ms
     ✓ the next input holds the handover of a run that failed before its start row 302ms
     ✓ the handover heading prints its row's time in one fixed form 227ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 483ms
     ✓ the next input obeys no Git settings from the feature's log folder 290ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 74ms
       ✓ refuses a --design that is a link 64ms
       ✓ refuses a --audit that is a link 70ms
       ✓ refuses a --plan that is a link to a missing file 64ms
       ✓ refuses a --plan in a linked folder outside the checkout 62ms
       ✓ refuses a --design in a linked folder outside the checkout 58ms
       ✓ refuses a --audit in a linked folder outside the checkout 56ms
       ✓ refuses a grill file that is a link 72ms
       ✓ refuses an earlier run's input file that is a link 220ms
       ✓ writes no input file through a link at its own path 61ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 39ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 37ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 37ms
       ✓ --fid without --file follows no linked run folder 86ms
       ✓ keeps linked folders that stay inside the checkout 66ms
       ✓ keeps a checkout that lies below a linked path 143ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 86ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 120ms
       ✓ a --design path through a file does not exist 70ms
       ✓ a --audit path through a file does not exist 66ms
       ✓ a --plan path through a file is left out 73ms
       ✓ an earlier run's input path through a file counts as missing 263ms
       ✓ refuses a log folder path through a file: the run folder 91ms
       ✓ refuses a log folder path through a file: the logs folder 92ms
       ✓ refuses a log folder path through a file: the docs folder 107ms
       ✓ keeps Windows line ends as they are 70ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 401ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 373ms
     ✓ a debug run in place on dev leaves the localDev report to its push 510ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 388ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 364ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 557ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 255ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 197ms
     ✓ puts each --line after the summary, in flag order 200ms
     ✓ refuses --final-return without --summary-file 39ms
     ✓ --summary prints the file and keeps a copy in --outbox 206ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 214ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 41ms
     ✓ a missing summary file exits 13 before anything is written 39ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 55ms
     ✓ a folder outside the outbox sessions folder is kept 47ms
     ✓ without --session-dir prints no sessionRemoved 43ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 25ms
     ✓ lists ship-failure rows from a run started before their removal 6ms
     ✓ counts an assumed item in an engine file once 14ms
     ✓ summary is FAIL when a plan task is not done 7ms
     ✓ summary is CONCERNS when a deferral was written 7ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 9ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 8ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 9ms
     ✓ summary recommends /bkit-debug on FAIL 13ms
     ✓ summary reports the last attempt 6ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 7ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 8ms
     ✓ ship rolls up choice rows written after a resumed ship run started 7ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 7ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 8ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 67ms
     ✓ a resumed start with another session keeps the run's first link 113ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 73ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 353ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 124ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 236ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 108ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 275ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 84ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 57ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 97ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 82ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 104ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 131ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 55ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1144ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 907ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2182ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 827ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 868ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 700ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 900ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 2591ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1574ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 3034ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1605ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 5801ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2882ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1937ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1428ms
     ✓ workflows start resumes the open run and prints the step to continue at 1510ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1892ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1162ms
     ✓ workflows start takes debug's PR push mode and number from the probe 505ms
     ✓ workflows start prints the open decision of a resumed build 1093ms
     ✓ workflows start checks the language server and books in the prepared worktree 2410ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 141ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1895ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1550ms
     ✓ workflows start prints exactly its declared output keys in text and json 5985ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 5205ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2721ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 532ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1441ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1280ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1240ms
     ✓ workflows start judges a session blocker with no open field by its state 214ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1376ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 502ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 512ms
     ✓ tells the owner who holds the lock and since when on a held design start 298ms
     ✓ tells the owner who holds the lock and since when on a held plan start 310ms
     ✓ tells the owner who holds the lock and since when on a held build start 357ms
     ✓ tells the owner who holds the lock and since when on a held debug start 311ms
     ✓ tells the owner who holds the lock and since when on a held ship start 326ms
     ✓ tags a diagnostic line with the verb's prefix once 455ms
     ✓ refuses an invalid --open-pr before it takes the lock 104ms
     ✓ prints no route when the start fails 1045ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 347ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 380ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 916ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 782ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1250ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 549ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 546ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 4592ms
     ✓ workflows start stops on the full Stop option of the branch question 331ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 823ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1209ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 722ms
     ✓ workflows start asks again when the issue reply names two issues 570ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 690ms
     ✓ workflows start takes the name given with the letter of Name another branch 2237ms
     ✓ workflows start reads an option letter in bold 2301ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 872ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1150ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 525ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 403ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 3966ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 4119ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 4358ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 824ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 1032ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1276ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1681ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2961ms
     ✓ workflows start asks again when the answer names more than one issue 3545ms
     ✓ workflows start does not take the issue an answer rules out 818ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1338ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1384ms
     ✓ workflows start reads a reference followed only by `continue` 2964ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 334ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 322ms
     ✓ workflows start does not take a reference from inside the word `!#101` 325ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 299ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 6428ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 774ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 731ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 738ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 841ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (40)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 1035ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 996ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 910ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 940ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 954ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 837ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 801ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 805ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 803ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 793ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 816ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 987ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 689ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 791ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 575ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 609ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 818ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 827ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 691ms
     ✓ workflows start stops ship on `main.` 445ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 700ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 704ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 678ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 689ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 703ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 700ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 695ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 618ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 609ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 669ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 668ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 681ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 659ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 672ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 635ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 656ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 277ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 284ms
     ✓ workflows start asks when a sentence holds a longer linear reference 288ms
     ✓ workflows start asks when a sentence holds a longer jira reference 280ms
   ✓ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 850ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1808ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 4068ms
     ✓ workflows start ignores a merge target with a slash 579ms
     ✓ workflows start asks about a branch word after switch, change or set 1917ms
     ✓ workflows start ships a branch word next to a merge target 697ms
     ✓ workflows start ignores a merge target with a slash in its name 540ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3824ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 4696ms
     ✓ workflows start reads origin/ before a branch name as that branch 3220ms
   ✓ bkit workflows start — the words around a merge target (15)
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 764ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 748ms
     ✓ workflows start ships the branch `#101 claude/done!` names 679ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 303ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 303ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 291ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 307ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 262ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 272ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 262ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 254ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 287ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 299ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 281ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 282ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 266ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 271ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 283ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 279ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 269ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 293ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 264ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 271ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 300ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 304ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 313ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 845ms
     ✓ workflows start asks about a switch in the middle of a sentence 278ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 304ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 308ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 335ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 295ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 295ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 275ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 284ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 292ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 284ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 296ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 257ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 281ms
   ✓ bkit workflows start — a second issue read through MCP (1)
     ✓ workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 1323ms
   ✓ bkit workflows start — the word branch before a merge target (1)
     ✓ workflows start reads `branch` between `to` and a merge target 1211ms
   ✓ bkit workflows start — ship from the checkout of another issue (4)
     ✓ workflows start asks for the ship branch when the checkout belongs to another issue 986ms
     ✓ workflows start offers no ship branch when the run's issue has none 357ms
     ✓ workflows start ships without a question from any other checkout 1930ms
     ✓ workflows start takes a hand-made ship branch for no issue of a keyed tracker 979ms
   ✓ bkit workflows start — ship knows every word or asks (6)
     ✓ workflows start asks when a ship prompt names a merge target 1573ms
     ✓ workflows start asks when a merge target follows the branch to ship 1127ms
     ✓ workflows start asks about a merge target at the end of a sentence 1256ms
     ✓ workflows start asks about a word that ship does not know 894ms
     ✓ workflows start ships without a question when it knows every word of the prompt 3397ms
     ✓ workflows start ships without a question for the forms that bkit itself sends 2613ms
   ✓ bkit workflows start — a branch this checkout never fetched (5)
     ✓ workflows start ships a branch of origin that this checkout never fetched 2083ms
     ✓ workflows start refuses dev, main and a missing branch after --branch= 748ms
     ✓ workflows start takes an answer that names a branch only origin has 850ms
     ✓ workflows start offers the branches of the issue that only origin has 804ms
     ✓ workflows start asks when origin cannot be read 430ms
   ✓ bkit workflows start — a bare feature id and the checkout of another issue (2)
     ✓ workflows start works on the feature a bare feature id names when only its branch exists 2828ms
     ✓ workflows start says that the branch of the checkout cannot be chosen for another issue 364ms
   ✓ bkit workflows start — the order of the words and where a branch is (5)
     ✓ workflows start counts a feat/ branch that only origin has as a branch, in any order 1188ms
     ✓ workflows start ships a feat/ branch named alone that only origin has, without a question 727ms
     ✓ workflows start ships a feat/ branch named alone that is fetched, without a question 725ms
     ✓ workflows start counts a branch that an issue reference spells when only origin has it 465ms
     ✓ workflows start offers the branch of a feature id that the prompt names 260ms
   ✓ bkit workflows start — an issue key with no configured team or project (6)
     ✓ workflows start on linear knows the key of the feature in `eng-101-export ENG-101` 580ms
     ✓ workflows start on linear knows the key of the feature in `feat/eng-101-export ENG-101` 608ms
     ✓ workflows start on jira knows the key of the feature in `eng-101-export ENG-101` 642ms
     ✓ workflows start on jira knows the key of the feature in `feat/eng-101-export ENG-101` 609ms
     ✓ workflows start on linear asks about a key that belongs to no named feature 506ms
     ✓ workflows start on jira asks about a key that belongs to no named feature 521ms
   ❯ bkit workflows start — a lone bare number in a ship prompt (5)
     × workflows start asks ship for the issue when a bare number is all that the prompt names 455ms
     × workflows start ships the issue that answers a lone bare number 1322ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `101 and 102` 269ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `101 into dev` 255ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `feat/x 101` 256ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a lone bare number in a ship prompt > workflows start asks ship for the issue when a bare number is all that the prompt names
AssertionError: expected [ { checkout: 'dev', …(6) }, { …(7) } ] to deeply equal [ { checkout: 'dev', …(6) }, { …(7) } ]

- Expected
+ Received

  [
    {
-     "askKind": "issue-reference",
+     "askKind": "branch-select",
      "checkout": "dev",
      "code": 0,
      "locks": [],
-     "question": "**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say \"continue\".",
+     "question": "**Q1 — Branch:** the prompt has words that ship does not know (101). Which existing branch did you mean?
+ A) Name another branch — reply with its name
+ B) Stop — nothing changes; the run can be started again
+ Recommended: none — only you know which branch you meant
+ Default if unanswered: the run waits for you; the run stops when nobody can be asked
+ Reply with a letter per question. \"stop\" ends here; nothing has changed yet, so the run can be started again.",
      "route": "ask",
      "writes": [],
    },
    {
-     "askKind": "issue-reference",
+     "askKind": "branch-select",
      "checkout": "feat/102-import",
      "code": 0,
      "locks": [],
-     "question": "**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say \"continue\".",
+     "question": "**Q1 — Branch:** the prompt has words that ship does not know (101). Which existing branch did you mean?
+ A) Use branch feat/102-import — ship ships feat/102-import
+ B) Name another branch — reply with its name
+ C) Stop — nothing changes; the run can be started again
+ Recommended: none — only you know which branch you meant
+ Default if unanswered: the run waits for you; the run stops when nobody can be asked
+ Reply with a letter per question. \"stop\" ends here; nothing has changed yet, so the run can be started again.",
      "route": "ask",
      "writes": [],
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11960:21
    11958|       writes: [],
    11959|     };
    11960|     expect(results).toEqual([
       |                     ^
    11961|       { checkout: "dev", ...asked },
    11962|       { checkout: other, ...asked },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a lone bare number in a ship prompt > workflows start ships the issue that answers a lone bare number
AssertionError: expected [ { workflow: 'ship', …(7) }, …(2) ] to deeply equal [ { workflow: 'ship', …(7) }, …(2) ]

- Expected
+ Received

@@ -1,24 +1,24 @@
  [
    {
-     "askKind": "issue-reference",
-     "code": 0,
-     "fid": "101-export-csv-report",
-     "issueId": "101",
+     "askKind": "branch-select",
+     "code": 3,
+     "fid": null,
+     "issueId": null,
      "reply": "#101",
-     "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "route": null,
+     "shipBranch": null,
      "workflow": "ship",
    },
    {
-     "askKind": "issue-reference",
-     "code": 0,
-     "fid": "101-export-csv-report",
-     "issueId": "101",
+     "askKind": "branch-select",
+     "code": 3,
+     "fid": null,
+     "issueId": null,
      "reply": "101",
-     "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "route": null,
+     "shipBranch": null,
      "workflow": "ship",
    },
    {
      "askKind": "issue-reference",
      "code": 0,

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11990:21
    11988|       fid: CSV_FID,
    11989|     };
    11990|     expect(results).toEqual([
       |                     ^
    11991|       { workflow: "ship", reply: "#101", ...go, shipBranch: own },
    11992|       { workflow: "ship", reply: "101", ...go, shipBranch: own },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 496 passed (498)
   Start at  13:16:32
   Duration  321.70s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-AnO3tW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
