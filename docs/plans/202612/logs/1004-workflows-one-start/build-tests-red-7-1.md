Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads no bare number as a feature id after the ship branch is answered" | red | failure: expected { code: +0, route: 'go', …(3) } to deeply equal { code: +0, route: 'go', …(3) } |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the issue named beside a bare number after the ship branch is answered" | red | failure: expected [ Array(2) ] to deeply equal [ …(2) ] |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads no bare number as a feature id on a keyed tracker" | red | failure: expected { code: +0, route: 'go', …(3) } to deeply equal { code: +0, route: 'go', …(3) } |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (521 tests | 3 failed) 354909ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 147ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 369ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 80ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 131ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 67ms
     ✓ writes no limits for a workflow with no ask point 79ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 72ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 94ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 139ms
       ✓ a new run in the same chat gets its own session row 96ms
       ✓ names the host with no session field when the host sets no chat-id variable 75ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 103ms
       ✓ workflows start writes a session row with platform unknown when no host is found 94ms
       ✓ a run resumed in another host gets a second session row naming that host 87ms
     ✓ opens the next run after a finished one, and after another workflow's run 76ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 74ms
     ✓ design / plan / build / debug book in the current worktree 74ms
     ✓ refuses when the lock is live, writing no row 913ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 1358ms
     ✓ rejects an unknown workflow 130ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 145ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 155ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 68ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 72ms
     ✓ an OPEN decision of an earlier run never resurfaces 103ms
     ✓ an OPEN decision mid-build prints its header fields 87ms
     ✓ openDecision carries the Gate header 69ms
     ✓ openDecision carries the Source changed header 71ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 64ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 138ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 77ms
     ✓ openDecision gate is null without the header 66ms
     ✓ openDecision gate ignores a Gate line below the header 68ms
     ✓ reads Test attempt from a tests pause 74ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 206ms
     ✓ handover --post without --question leaves bkit:question unset 121ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 165ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 103ms
     ✓ fail --post drops bkit:question when adding bkit:failed 121ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 446ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 201ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 318ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1179ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 304ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 76ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 157ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 309ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 780ms
     ✓ waiting locates the feature build from main for ship and debug 375ms
     ✓ waiting exits 0 for a completed or failed run 147ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 92ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 263ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 281ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 463ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 92ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 112ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 116ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 81ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 170ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 107ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 167ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 317ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 84ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 157ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 78ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 248ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 129ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 78ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 201ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 199ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 201ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 203ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 234ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 215ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 160ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 93ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 69ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 687ms
     ✓ --flush with nothing to record commits and pushes nothing 291ms
     ✓ --flush carries the named worktree's logs into the dev commit 662ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 588ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 645ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 599ms
     ✓ closePr titles the PR by the record it carries 546ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11401ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1035ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1089ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 595ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 606ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 683ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 623ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 704ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 903ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11022ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 567ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 615ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 763ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 553ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 557ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 664ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 644ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 642ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 640ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 689ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 651ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 965ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 956ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1169ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 689ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 620ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 908ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 608ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 598ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 177ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 138ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 167ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 169ms
       ✓ --ref, no push → route stop, no message 120ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 167ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 718ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 760ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 579ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 1032ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 586ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 541ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 910ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 660ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 682ms
     ✓ abort-mode --push on a feature branch emits localDev null 292ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 657ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 588ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 576ms
     ✓ --push on dev never carries a row whose references name another feature 547ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 563ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1179ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 464ms
     ✓ --push commits in the named worktree, not the checkout it runs from 227ms
     ✓ rejects --push with --flush, and --flush outside ship 51ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1454ms
     ✓ a failed run's new handover gets one failure-handover row 734ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 540ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 148ms
     ✓ the push and the flush save the failure-handover row 1690ms
     ✓ a question-handover row carries the blob of its handover 170ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 38ms
     ✓ exits 12 when there is no versioned draft 32ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 37ms
     ✓ stamps the anchor from the runtime-resolved base commit 52ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 65ms
     ✓ promote copies the plan only 39ms
     ✓ rejects a workflow other than design or plan 39ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 65ms
     ✓ names the branch, not the remote-tracking ref, in each URL 64ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 188ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 99ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 93ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 69ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 296ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 118ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 361ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 118ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 113ms
     ✓ a second run's record does not let this FID's close commit 135ms
     ✓ record is present after workflows close and before the push 298ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 568ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 601ms
       ✓ a run closed by workflow-failed keeps no parked copy 604ms
       ✓ a run closed by workflow-done keeps no parked copy 594ms
       ✓ a FAILED run gets no row 567ms
       ✓ a DONE run gets no row 617ms
     ✓ failed handover from dev removes the record and keeps recorded paths 613ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 91ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 89ms
     ✓ a run with no issue holds the prompt alone 76ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 184ms
     ✓ --plan is appended when the file exists and skipped when it does not 107ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 162ms
     ✓ workflows input keeps the text a conversion read 2048ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 243ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 233ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 182ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 162ms
     ✓ a plan that quotes its own input heading keeps its whole section 258ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 178ms
     ✓ a missing prompt file exits 13 79ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 113ms
     ✓ a grill file that was never appended is appended once, after a blank line 69ms
     ✓ a workflow with no grill file writes exactly the sections 70ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 167ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 711ms
     ✓ the next input takes a ship handover that is only on origin/dev 150ms
     ✓ without a handover every input stays the same 407ms
     ✓ a build started again after a failed build gets the handover start moved aside 512ms
     ✓ a moved handover path through a file counts as missing 119ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 473ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 274ms
     ✓ a build input keeps the earlier plan section and picks its own handover 518ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 220ms
       ✓ takes no condition from a handover that repeats an owner decision 271ms
       ✓ takes no condition from a handover that leaves a code block open 219ms
       ✓ still counts the conditions below a handover heading that a comment quotes 117ms
       ✓ names the input's own line number for an unreadable line below a handover 105ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 307ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 317ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 157ms
     ✓ the next input takes the failed run's own handover from origin/dev 177ms
     ✓ the next input holds the handover that workflows handover recorded 753ms
     ✓ the next input leaves out a handover that is a link out of the checkout 214ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 96ms
     ✓ the next input holds the handover of a run that failed before its start row 347ms
     ✓ the handover heading prints its row's time in one fixed form 269ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 679ms
     ✓ the next input obeys no Git settings from the feature's log folder 344ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 92ms
       ✓ refuses a --design that is a link 78ms
       ✓ refuses a --audit that is a link 68ms
       ✓ refuses a --plan that is a link to a missing file 68ms
       ✓ refuses a --plan in a linked folder outside the checkout 65ms
       ✓ refuses a --design in a linked folder outside the checkout 60ms
       ✓ refuses a --audit in a linked folder outside the checkout 69ms
       ✓ refuses a grill file that is a link 75ms
       ✓ refuses an earlier run's input file that is a link 277ms
       ✓ writes no input file through a link at its own path 73ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 46ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 45ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 49ms
       ✓ --fid without --file follows no linked run folder 95ms
       ✓ keeps linked folders that stay inside the checkout 76ms
       ✓ keeps a checkout that lies below a linked path 146ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 84ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 141ms
       ✓ a --design path through a file does not exist 62ms
       ✓ a --audit path through a file does not exist 85ms
       ✓ a --plan path through a file is left out 74ms
       ✓ an earlier run's input path through a file counts as missing 288ms
       ✓ refuses a log folder path through a file: the run folder 108ms
       ✓ refuses a log folder path through a file: the logs folder 139ms
       ✓ refuses a log folder path through a file: the docs folder 124ms
       ✓ keeps Windows line ends as they are 79ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 533ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 453ms
     ✓ a debug run in place on dev leaves the localDev report to its push 655ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 469ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 522ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 678ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 336ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 236ms
     ✓ puts each --line after the summary, in flag order 261ms
     ✓ refuses --final-return without --summary-file 41ms
     ✓ --summary prints the file and keeps a copy in --outbox 244ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 255ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 40ms
     ✓ a missing summary file exits 13 before anything is written 49ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 65ms
     ✓ a folder outside the outbox sessions folder is kept 54ms
     ✓ without --session-dir prints no sessionRemoved 60ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 25ms
     ✓ lists ship-failure rows from a run started before their removal 10ms
     ✓ counts an assumed item in an engine file once 25ms
     ✓ summary is FAIL when a plan task is not done 9ms
     ✓ summary is CONCERNS when a deferral was written 11ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 13ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 9ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 11ms
     ✓ summary recommends /bkit-debug on FAIL 19ms
     ✓ summary reports the last attempt 11ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 11ms
     ✓ a design summary carries the organised design's open questions 12ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 10ms
     ✓ ship rolls up choice rows written after a resumed ship run started 8ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 7ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 12ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 86ms
     ✓ a resumed start with another session keeps the run's first link 140ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 121ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 482ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 159ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 309ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 131ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 408ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 132ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 78ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 189ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 108ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 141ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 168ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 68ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1502ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 1102ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2391ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 900ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 1045ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 810ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 1029ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 2816ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1788ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 3398ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1687ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 6519ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 3132ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 2084ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1453ms
     ✓ workflows start resumes the open run and prints the step to continue at 1548ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 2070ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1212ms
     ✓ workflows start takes debug's PR push mode and number from the probe 565ms
     ✓ workflows start prints the open decision of a resumed build 1259ms
     ✓ workflows start checks the language server and books in the prepared worktree 2465ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 148ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1970ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1787ms
     ✓ workflows start prints exactly its declared output keys in text and json 6578ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 5594ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2888ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 608ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1534ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1416ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1348ms
     ✓ workflows start judges a session blocker with no open field by its state 220ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1667ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 612ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 569ms
     ✓ tells the owner who holds the lock and since when on a held design start 354ms
     ✓ tells the owner who holds the lock and since when on a held plan start 396ms
     ✓ tells the owner who holds the lock and since when on a held build start 430ms
     ✓ tells the owner who holds the lock and since when on a held debug start 414ms
     ✓ tells the owner who holds the lock and since when on a held ship start 389ms
     ✓ tags a diagnostic line with the verb's prefix once 478ms
     ✓ refuses an invalid --open-pr before it takes the lock 121ms
     ✓ prints no route when the start fails 1102ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 381ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 438ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 1039ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 876ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1482ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 676ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 610ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 4946ms
     ✓ workflows start stops on the full Stop option of the branch question 374ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 916ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1400ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 790ms
     ✓ workflows start asks again when the issue reply names two issues 599ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 753ms
     ✓ workflows start takes the name given with the letter of Name another branch 2484ms
     ✓ workflows start reads an option letter in bold 2366ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 909ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1090ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 477ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 398ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 4072ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 4223ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 3897ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 768ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 849ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1130ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1688ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2874ms
     ✓ workflows start asks again when the answer names more than one issue 3649ms
     ✓ workflows start does not take the issue an answer rules out 888ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1383ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1328ms
     ✓ workflows start reads a reference followed only by `continue` 2784ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 327ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 312ms
     ✓ workflows start does not take a reference from inside the word `!#101` 328ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 314ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 6114ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 645ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 641ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 634ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 682ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (40)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 931ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 872ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 842ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 841ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 866ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 705ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 741ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 760ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 706ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 737ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 739ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 933ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 622ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 692ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 533ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 559ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 715ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 813ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 677ms
     ✓ workflows start stops ship on `main.` 464ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 677ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 642ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 615ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 612ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 604ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 626ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 663ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 592ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 601ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 614ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 644ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 597ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 619ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 621ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 612ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 590ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 254ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 289ms
     ✓ workflows start asks when a sentence holds a longer linear reference 287ms
     ✓ workflows start asks when a sentence holds a longer jira reference 282ms
   ✓ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 815ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1897ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 4010ms
     ✓ workflows start ignores a merge target with a slash 597ms
     ✓ workflows start asks about a branch word after switch, change or set 2047ms
     ✓ workflows start ships a branch word next to a merge target 825ms
     ✓ workflows start ignores a merge target with a slash in its name 598ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3875ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 4627ms
     ✓ workflows start reads origin/ before a branch name as that branch 3687ms
   ✓ bkit workflows start — the words around a merge target (15)
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 787ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 750ms
     ✓ workflows start ships the branch `#101 claude/done!` names 697ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 335ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 331ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 308ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 318ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 279ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 280ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 281ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 285ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 337ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 326ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 331ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 345ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 299ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 311ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 334ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 317ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 299ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 323ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 324ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 296ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 314ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 322ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 310ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 837ms
     ✓ workflows start asks about a switch in the middle of a sentence 298ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 316ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 304ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 303ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 306ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 310ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 310ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 282ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 325ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 321ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 326ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 279ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 252ms
   ✓ bkit workflows start — a second issue read through MCP (1)
     ✓ workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 1293ms
   ✓ bkit workflows start — the word branch before a merge target (1)
     ✓ workflows start reads `branch` between `to` and a merge target 1175ms
   ✓ bkit workflows start — ship from the checkout of another issue (4)
     ✓ workflows start asks for the ship branch when the checkout belongs to another issue 858ms
     ✓ workflows start offers no ship branch when the run's issue has none 318ms
     ✓ workflows start ships without a question from any other checkout 1931ms
     ✓ workflows start takes a hand-made ship branch for no issue of a keyed tracker 1001ms
   ✓ bkit workflows start — ship knows every word or asks (6)
     ✓ workflows start asks when a ship prompt names a merge target 1436ms
     ✓ workflows start asks when a merge target follows the branch to ship 981ms
     ✓ workflows start asks about a merge target at the end of a sentence 1119ms
     ✓ workflows start asks about a word that ship does not know 859ms
     ✓ workflows start ships without a question when it knows every word of the prompt 3167ms
     ✓ workflows start ships without a question for the forms that bkit itself sends 2387ms
   ✓ bkit workflows start — a branch this checkout never fetched (5)
     ✓ workflows start ships a branch of origin that this checkout never fetched 2008ms
     ✓ workflows start refuses dev, main and a missing branch after --branch= 784ms
     ✓ workflows start takes an answer that names a branch only origin has 796ms
     ✓ workflows start offers the branches of the issue that only origin has 860ms
     ✓ workflows start asks when origin cannot be read 374ms
   ✓ bkit workflows start — a bare feature id and the checkout of another issue (2)
     ✓ workflows start works on the feature a bare feature id names when only its branch exists 2734ms
     ✓ workflows start says that the branch of the checkout cannot be chosen for another issue 374ms
   ✓ bkit workflows start — the order of the words and where a branch is (5)
     ✓ workflows start counts a feat/ branch that only origin has as a branch, in any order 1053ms
     ✓ workflows start ships a feat/ branch named alone that only origin has, without a question 630ms
     ✓ workflows start ships a feat/ branch named alone that is fetched, without a question 597ms
     ✓ workflows start counts a branch that an issue reference spells when only origin has it 416ms
     ✓ workflows start offers the branch of a feature id that the prompt names 244ms
   ✓ bkit workflows start — an issue key with no configured team or project (6)
     ✓ workflows start on linear knows the key of the feature in `eng-101-export ENG-101` 565ms
     ✓ workflows start on linear knows the key of the feature in `feat/eng-101-export ENG-101` 561ms
     ✓ workflows start on jira knows the key of the feature in `eng-101-export ENG-101` 553ms
     ✓ workflows start on jira knows the key of the feature in `feat/eng-101-export ENG-101` 590ms
     ✓ workflows start on linear asks about a key that belongs to no named feature 498ms
     ✓ workflows start on jira asks about a key that belongs to no named feature 493ms
   ✓ bkit workflows start — a lone bare number in a ship prompt (11)
     ✓ workflows start asks ship for the issue when a bare number is all that the prompt names 383ms
     ✓ workflows start ships the issue that answers a lone bare number 2211ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `101 and 102` 296ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `101 into dev` 284ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `feat/x 101` 295ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `101` 847ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `101` that only origin has 855ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `feat/101` 775ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `feat/101` that only origin has 819ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: the checkout of `feat/101` 782ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a log folder `101` 711ms
   ✓ bkit workflows start — a bare number beside another word of a ship prompt (4)
     ✓ workflows start never ships a branch that a bare number names beside another word 1098ms
     ✓ workflows start ships the named feature beside its own bare number, not a branch of that name 634ms
     ✓ workflows start asks when a bare number beside another word is also a `feat/` branch 508ms
     ✓ workflows start still ships a branch named as a number after branch= and without a tracker 1192ms
   ❯ bkit workflows start — a bare number after the ship branch is answered (13)
     × workflows start reads no bare number as a feature id after the ship branch is answered 676ms
     × workflows start ships the issue named beside a bare number after the ship branch is answered 838ms
     × workflows start reads no bare number as a feature id on a keyed tracker 658ms
     ✓ workflows start keeps `GitHub issue: 101` as the issue beside a log folder `101` 292ms
     ✓ workflows start keeps the feature `101` for the answer `feat/101` 634ms
     ✓ workflows start keeps the feature `101` that `feat/101` names in a ship prompt 579ms
     ✓ workflows start keeps the feature `101` that `docs/plans/202612/logs/101/status.jsonl` names in a ship prompt 590ms
     ✓ workflows start keeps the branch that `branch=101` names beside a log folder `101` 542ms
     ✓ workflows start keeps `101` as a feature id without a tracker 1220ms
     ✓ workflows start keeps the feature `101` for `design 101 please` 450ms
     ✓ workflows start keeps the feature `101` for `plan 101 please` 461ms
     ✓ workflows start keeps the feature `101` for `build 101 please` 449ms
     ✓ workflows start keeps the feature `101` for `debug 101 please` 463ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a bare number after the ship branch is answered > workflows start reads no bare number as a feature id after the ship branch is answered
AssertionError: expected { code: +0, route: 'go', …(3) } to deeply equal { code: +0, route: 'go', …(3) }

- Expected
+ Received

  {
    "code": 0,
-   "fid": "x-claude-x",
+   "fid": "101",
    "issueId": "",
    "route": "go",
    "shipBranch": "claude/x",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:12133:64
    12131|     const t = withLogFolder(["claude/x"]);
    12132|
    12133|     expect(await started(t, "ship", "101 please", "claude/x")).toEqual…
       |                                                                ^
    12134|   });
    12135|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a bare number after the ship branch is answered > workflows start ships the issue named beside a bare number after the ship branch is answered
AssertionError: expected [ Array(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    {
-     "code": 0,
-     "fid": "101-export-csv-report",
+     "code": 3,
+     "fid": null,
      "issueId": "101",
-     "route": "go",
-     "shipBranch": "claude/x",
+     "route": null,
+     "shipBranch": null,
    },
    {
-     "code": 0,
-     "fid": "102-import-csv-report",
+     "code": 3,
+     "fid": null,
      "issueId": "102",
-     "route": "go",
-     "shipBranch": "claude/x",
+     "route": null,
+     "shipBranch": null,
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:12141:21
    12139|       results.push(await started(withLogFolder(["claude/x"]), "ship", …
    12140|
    12141|     expect(results).toEqual([
       |                     ^
    12142|       { ...go, fid: CSV_FID, issueId: "101", shipBranch: "claude/x" },
    12143|       { ...go, fid: "102-import-csv-report", issueId: "102", shipBranc…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a bare number after the ship branch is answered > workflows start reads no bare number as a feature id on a keyed tracker
AssertionError: expected { code: +0, route: 'go', …(3) } to deeply equal { code: +0, route: 'go', …(3) }

- Expected
+ Received

  {
    "code": 0,
-   "fid": "x-claude-x",
+   "fid": "101",
    "issueId": "",
    "route": "go",
    "shipBranch": "claude/x",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:12150:64
    12148|     const t = withLogFolder(["claude/x"], { tracker: "linear" });
    12149|
    12150|     expect(await started(t, "ship", "101 please", "claude/x")).toEqual…
       |                                                                ^
    12151|   });
    12152|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 518 passed (521)
   Start at  16:43:37
   Duration  355.80s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-1cEwpd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
