Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read" | red | failure: [bkit-workflows] issue-fetch: the tracker read is unavailable (auth) : expected 80 to be +0 // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (493 tests | 1 failed) 268302ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 94ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 274ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 52ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 92ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 47ms
     ✓ writes no limits for a workflow with no ask point 47ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 45ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 68ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 91ms
       ✓ a new run in the same chat gets its own session row 75ms
       ✓ names the host with no session field when the host sets no chat-id variable 48ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 68ms
       ✓ workflows start writes a session row with platform unknown when no host is found 66ms
       ✓ a run resumed in another host gets a second session row naming that host 71ms
     ✓ opens the next run after a finished one, and after another workflow's run 60ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 57ms
     ✓ design / plan / build / debug book in the current worktree 56ms
     ✓ refuses when the lock is live, writing no row 647ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 936ms
     ✓ rejects an unknown workflow 80ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 80ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 101ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 47ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 47ms
     ✓ an OPEN decision of an earlier run never resurfaces 74ms
     ✓ an OPEN decision mid-build prints its header fields 51ms
     ✓ openDecision carries the Gate header 53ms
     ✓ openDecision carries the Source changed header 47ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 54ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 99ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 53ms
     ✓ openDecision gate is null without the header 57ms
     ✓ openDecision gate ignores a Gate line below the header 61ms
     ✓ reads Test attempt from a tests pause 58ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 151ms
     ✓ handover --post without --question leaves bkit:question unset 97ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 117ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 78ms
     ✓ fail --post drops bkit:question when adding bkit:failed 80ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 296ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 121ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 167ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 759ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 236ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 60ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 107ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 224ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 551ms
     ✓ waiting locates the feature build from main for ship and debug 253ms
     ✓ waiting exits 0 for a completed or failed run 96ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 58ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 167ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 163ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 251ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 59ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 58ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 79ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 55ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 110ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 76ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 123ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 211ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 61ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 112ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 53ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 170ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 87ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 54ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 147ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 139ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 141ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 144ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 156ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 149ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 120ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 60ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 63ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 515ms
     ✓ --flush with nothing to record commits and pushes nothing 181ms
     ✓ --flush carries the named worktree's logs into the dev commit 461ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 397ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 456ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 491ms
     ✓ closePr titles the PR by the record it carries 460ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10979ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 654ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 747ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 459ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 377ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 409ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 424ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 473ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 643ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10739ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 533ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 487ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 626ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 465ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 462ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 518ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 542ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 501ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 432ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 503ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 507ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 683ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 759ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 782ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 529ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 485ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 690ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 492ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 474ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 157ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 119ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 134ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 135ms
       ✓ --ref, no push → route stop, no message 84ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 103ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 529ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 595ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 412ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 756ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 432ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 388ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 659ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 441ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 465ms
     ✓ abort-mode --push on a feature branch emits localDev null 202ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 434ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 401ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 414ms
     ✓ --push on dev never carries a row whose references name another feature 406ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 415ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 830ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 362ms
     ✓ --push commits in the named worktree, not the checkout it runs from 162ms
     ✓ rejects --push with --flush, and --flush outside ship 32ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1096ms
     ✓ a failed run's new handover gets one failure-handover row 633ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 406ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 137ms
     ✓ the push and the flush save the failure-handover row 1250ms
     ✓ a question-handover row carries the blob of its handover 130ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 33ms
     ✓ exits 12 when there is no versioned draft 33ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 35ms
     ✓ stamps the anchor from the runtime-resolved base commit 39ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 47ms
     ✓ promote copies the plan only 30ms
     ✓ rejects a workflow other than design or plan 25ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 50ms
     ✓ names the branch, not the remote-tracking ref, in each URL 47ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 139ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 70ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 65ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 56ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 231ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 76ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 236ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 84ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 80ms
     ✓ a second run's record does not let this FID's close commit 100ms
     ✓ record is present after workflows close and before the push 214ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 412ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 406ms
       ✓ a run closed by workflow-failed keeps no parked copy 423ms
       ✓ a run closed by workflow-done keeps no parked copy 447ms
       ✓ a FAILED run gets no row 430ms
       ✓ a DONE run gets no row 430ms
     ✓ failed handover from dev removes the record and keeps recorded paths 428ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 55ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 51ms
     ✓ a run with no issue holds the prompt alone 48ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 114ms
     ✓ --plan is appended when the file exists and skipped when it does not 73ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 103ms
     ✓ workflows input keeps the text a conversion read 1207ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 138ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 136ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 120ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 118ms
     ✓ a plan that quotes its own input heading keeps its whole section 139ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 115ms
     ✓ a missing prompt file exits 13 46ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 75ms
     ✓ a grill file that was never appended is appended once, after a blank line 52ms
     ✓ a workflow with no grill file writes exactly the sections 51ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 112ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 481ms
     ✓ the next input takes a ship handover that is only on origin/dev 92ms
     ✓ without a handover every input stays the same 264ms
     ✓ a build started again after a failed build gets the handover start moved aside 355ms
     ✓ a moved handover path through a file counts as missing 81ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 364ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 192ms
     ✓ a build input keeps the earlier plan section and picks its own handover 392ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 176ms
       ✓ takes no condition from a handover that repeats an owner decision 163ms
       ✓ takes no condition from a handover that leaves a code block open 165ms
       ✓ still counts the conditions below a handover heading that a comment quotes 81ms
       ✓ names the input's own line number for an unreadable line below a handover 71ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 222ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 203ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 102ms
     ✓ the next input takes the failed run's own handover from origin/dev 135ms
     ✓ the next input holds the handover that workflows handover recorded 562ms
     ✓ the next input leaves out a handover that is a link out of the checkout 149ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 63ms
     ✓ the next input holds the handover of a run that failed before its start row 240ms
     ✓ the handover heading prints its row's time in one fixed form 204ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 434ms
     ✓ the next input obeys no Git settings from the feature's log folder 234ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 61ms
       ✓ refuses a --design that is a link 55ms
       ✓ refuses a --audit that is a link 49ms
       ✓ refuses a --plan that is a link to a missing file 56ms
       ✓ refuses a --plan in a linked folder outside the checkout 63ms
       ✓ refuses a --design in a linked folder outside the checkout 54ms
       ✓ refuses a --audit in a linked folder outside the checkout 57ms
       ✓ refuses a grill file that is a link 59ms
       ✓ refuses an earlier run's input file that is a link 183ms
       ✓ writes no input file through a link at its own path 49ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 33ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 31ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 31ms
       ✓ --fid without --file follows no linked run folder 67ms
       ✓ keeps linked folders that stay inside the checkout 47ms
       ✓ keeps a checkout that lies below a linked path 106ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 67ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 85ms
       ✓ a --design path through a file does not exist 51ms
       ✓ a --audit path through a file does not exist 46ms
       ✓ a --plan path through a file is left out 54ms
       ✓ an earlier run's input path through a file counts as missing 197ms
       ✓ refuses a log folder path through a file: the run folder 76ms
       ✓ refuses a log folder path through a file: the logs folder 77ms
       ✓ refuses a log folder path through a file: the docs folder 75ms
       ✓ keeps Windows line ends as they are 62ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 343ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 308ms
     ✓ a debug run in place on dev leaves the localDev report to its push 449ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 309ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 296ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 466ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 214ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 164ms
     ✓ puts each --line after the summary, in flag order 167ms
     ✓ refuses --final-return without --summary-file 30ms
     ✓ --summary prints the file and keeps a copy in --outbox 177ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 167ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 29ms
     ✓ a missing summary file exits 13 before anything is written 30ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 42ms
     ✓ a folder outside the outbox sessions folder is kept 40ms
     ✓ without --session-dir prints no sessionRemoved 37ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 19ms
     ✓ lists ship-failure rows from a run started before their removal 6ms
     ✓ counts an assumed item in an engine file once 12ms
     ✓ summary is FAIL when a plan task is not done 6ms
     ✓ summary is CONCERNS when a deferral was written 6ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 7ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 6ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 7ms
     ✓ summary recommends /bkit-debug on FAIL 10ms
     ✓ summary reports the last attempt 6ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 6ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 6ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 56ms
     ✓ a resumed start with another session keeps the run's first link 86ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 64ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 296ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 93ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 206ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 96ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 263ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 84ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 52ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 97ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 74ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 91ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 115ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 47ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 999ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 759ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1764ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 708ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 721ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 548ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 735ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 1957ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1253ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2480ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1217ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 4545ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2244ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1556ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1096ms
     ✓ workflows start resumes the open run and prints the step to continue at 1219ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1600ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 924ms
     ✓ workflows start takes debug's PR push mode and number from the probe 419ms
     ✓ workflows start prints the open decision of a resumed build 895ms
     ✓ workflows start checks the language server and books in the prepared worktree 1868ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 112ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1446ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1150ms
     ✓ workflows start prints exactly its declared output keys in text and json 4417ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 4098ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2156ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 435ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1226ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1249ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1115ms
     ✓ workflows start judges a session blocker with no open field by its state 174ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1183ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 400ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 413ms
     ✓ tells the owner who holds the lock and since when on a held design start 257ms
     ✓ tells the owner who holds the lock and since when on a held plan start 263ms
     ✓ tells the owner who holds the lock and since when on a held build start 305ms
     ✓ tells the owner who holds the lock and since when on a held debug start 273ms
     ✓ tells the owner who holds the lock and since when on a held ship start 298ms
     ✓ tags a diagnostic line with the verb's prefix once 353ms
     ✓ refuses an invalid --open-pr before it takes the lock 91ms
     ✓ prints no route when the start fails 837ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 289ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 339ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 835ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 698ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1170ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 509ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 515ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 3924ms
     ✓ workflows start stops on the full Stop option of the branch question 311ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 724ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1007ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 600ms
     ✓ workflows start asks again when the issue reply names two issues 438ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 619ms
     ✓ workflows start takes the name given with the letter of Name another branch 2012ms
     ✓ workflows start reads an option letter in bold 2427ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 776ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1108ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 444ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 385ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 3753ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 3575ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 3645ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 751ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 820ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1039ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1747ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2411ms
     ✓ workflows start asks again when the answer names more than one issue 2982ms
     ✓ workflows start does not take the issue an answer rules out 751ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 585ms
     ✓ workflows start ships the feature branch for `onto dev` 566ms
     ✓ workflows start ships the feature branch for `into the dev branch` 573ms
     ✓ workflows start ships the feature branch for `and merge to main.` 565ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1245ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1298ms
     ✓ workflows start reads a reference followed only by `continue` 2409ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 261ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 262ms
     ✓ workflows start does not take a reference from inside the word `!#101` 269ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 250ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 5028ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 658ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 650ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 658ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 699ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 814ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 805ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 789ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 777ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 765ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 609ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 614ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 637ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 660ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 642ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 684ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 879ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 562ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 648ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 583ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 587ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 623ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 579ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 572ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 479ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 486ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 689ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 678ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 564ms
     ✓ workflows start stops ship on `main.` 378ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 600ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 589ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 546ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 545ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 551ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 548ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 538ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 503ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 515ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 480ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 512ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 503ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 500ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 542ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 532ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 521ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 252ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 253ms
     ✓ workflows start asks when a sentence holds a longer linear reference 240ms
     ✓ workflows start asks when a sentence holds a longer jira reference 245ms
   ✓ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 675ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1621ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 3635ms
     ✓ workflows start ignores a merge target with a slash 2799ms
     ✓ workflows start asks about a branch word after switch, change or set 1869ms
     ✓ workflows start ships a branch word next to a merge target 3802ms
     ✓ workflows start ignores a merge target with a slash in its name 2947ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3491ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 4047ms
     ✓ workflows start reads origin/ before a branch name as that branch 2876ms
   ✓ bkit workflows start — switch, change and set as nouns (3)
     ✓ workflows start keeps the merge target in `#101 ship the change to dev` 526ms
     ✓ workflows start keeps the merge target in `#101 merge this change to main` 564ms
     ✓ workflows start keeps the merge target in `#101 ship the change set to dev` 574ms
   ✓ bkit workflows start — the words around a merge target (32)
     ✓ workflows start ships the branch `claude/change-login to dev` names 525ms
     ✓ workflows start ships the branch `#101 claude/change-login to dev` names 602ms
     ✓ workflows start ships the branch `#101 claude/switch-db to main` names 603ms
     ✓ workflows start ships the branch `feat/102-set-password to dev` names 523ms
     ✓ workflows start ships the branch `#101 branch=claude/change-login to dev` names 609ms
     ✓ workflows start ships the branch `#101 claude/change-login to staging` names 615ms
     ✓ workflows start ships the branch `#101 change-password to dev` names 625ms
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 618ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 607ms
     ✓ workflows start ships the branch `#101 claude/done!` names 585ms
     ✓ workflows start reads a merge target after `to` in `#101 https://x.io/change-log to dev` 583ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the CSV change to dev` 576ms
     ✓ workflows start reads a merge target after `to` in `#101 merge the login change to main` 603ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the full set to main` 579ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the config switch to dev` 598ms
     ✓ workflows start reads a merge target after `to` in `#101 ship all change to dev` 598ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge and ship to dev` 590ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge
and ship to dev` 584ms
     ✓ workflows start reads a merge target after `to` in `#101 the login change is approved and goes to dev` 600ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the change-set to release/2.0` 590ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 260ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 270ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 267ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 273ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 261ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 248ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 242ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 245ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 275ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 277ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 260ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 273ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 249ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 252ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 245ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 267ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 255ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 250ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 250ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 237ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 254ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 265ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 254ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 667ms
     ✓ workflows start asks about a switch in the middle of a sentence 255ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 289ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 274ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 271ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 271ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 283ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 274ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 277ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 276ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 282ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 268ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 239ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 239ms
   ❯ bkit workflows start — a second issue read through MCP (1)
     × workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 895ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — a second issue read through MCP > workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read
AssertionError: [bkit-workflows] issue-fetch: the tracker read is unavailable (auth)
: expected 80 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 80

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:11434:29
    11432|     const go = await s.answer("B");
    11433|
    11434|     expect(go.code, go.err).toBe(0);
       |                             ^
    11435|     expect(go.json).toMatchObject({
    11436|       route: "go",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 492 passed (493)
   Start at  06:44:48
   Duration  268.89s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-Ggn1jy/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
