Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202701/1009-plan-runs-without-design-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan fetches dev again in the same session after a failed fetch" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(5) } (94 matching properties omitted from actual) |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan says that origin/dev could not be fetched when it finds no design" | red | failure: expected '[bkit-plan] no parent design found: t…' to match /origin\/dev…/dev`? could not be fetched |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start for plan keeps the month folder of the design after a start that could not reach origin" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(4) } (95 matching properties omitted from actual) |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (533 tests | 3 failed) 292176ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 93ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 283ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 52ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 93ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 49ms
     ✓ writes no limits for a workflow with no ask point 48ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 43ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 66ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 91ms
       ✓ a new run in the same chat gets its own session row 71ms
       ✓ names the host with no session field when the host sets no chat-id variable 48ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 65ms
       ✓ workflows start writes a session row with platform unknown when no host is found 69ms
       ✓ a run resumed in another host gets a second session row naming that host 71ms
     ✓ opens the next run after a finished one, and after another workflow's run 61ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 61ms
     ✓ design / plan / build / debug book in the current worktree 60ms
     ✓ refuses when the lock is live, writing no row 674ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 958ms
     ✓ rejects an unknown workflow 76ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 78ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 98ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 52ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 46ms
     ✓ an OPEN decision of an earlier run never resurfaces 71ms
     ✓ an OPEN decision mid-build prints its header fields 51ms
     ✓ openDecision carries the Gate header 49ms
     ✓ openDecision carries the Source changed header 55ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 58ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 118ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 46ms
     ✓ openDecision gate is null without the header 49ms
     ✓ openDecision gate ignores a Gate line below the header 59ms
     ✓ reads Test attempt from a tests pause 49ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 146ms
     ✓ handover --post without --question leaves bkit:question unset 84ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 125ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 70ms
     ✓ fail --post drops bkit:question when adding bkit:failed 79ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 292ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 126ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 170ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 745ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 246ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 59ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 109ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 239ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 564ms
     ✓ waiting locates the feature build from main for ship and debug 270ms
     ✓ waiting exits 0 for a completed or failed run 107ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 60ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 181ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 166ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 280ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 66ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 64ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 99ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 57ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 126ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 91ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 142ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 247ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 81ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 130ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 68ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 181ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 101ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 60ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 155ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 143ms
   ✓ bkit workflows handover (74)
     ✓ --push commits and pushes the record on the feature branch without a handover 145ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 149ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 154ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 150ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 126ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 65ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 69ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 463ms
     ✓ --flush with nothing to record commits and pushes nothing 170ms
     ✓ --flush carries the named worktree's logs into the dev commit 442ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 375ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 428ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 444ms
     ✓ closePr titles the PR by the record it carries 416ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10964ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 639ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 738ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 445ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 377ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 395ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 394ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 438ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 598ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10719ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 453ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 457ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 595ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 403ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 422ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 477ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 477ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 476ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 440ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 473ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 450ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 657ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 687ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 762ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 498ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 453ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 631ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 466ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 455ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 139ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 111ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 132ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 139ms
       ✓ --ref, no push → route stop, no message 80ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 109ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 509ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 539ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 405ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 822ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 452ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 400ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 675ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 454ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 497ms
     ✓ abort-mode --push on a feature branch emits localDev null 222ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 454ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 422ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 469ms
     ✓ --push on dev never carries a row whose references name another feature 435ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 422ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 845ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 366ms
     ✓ --push commits in the named worktree, not the checkout it runs from 163ms
     ✓ rejects --push with --flush, and --flush outside ship 39ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1083ms
     ✓ a failed run's new handover gets one failure-handover row 607ms
     ✓ a stale handover gets no failure-handover row and a new text gets one 434ms
     ✓ a new handover gets its failure-handover row when Git hides untracked files 135ms
     ✓ the push and the flush save the failure-handover row 1374ms
     ✓ a question-handover row carries the blob of its handover 135ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 29ms
     ✓ exits 12 when there is no versioned draft 31ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 30ms
     ✓ stamps the anchor from the runtime-resolved base commit 40ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 57ms
     ✓ promote copies the plan only 33ms
     ✓ rejects a workflow other than design or plan 26ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 58ms
     ✓ names the branch, not the remote-tracking ref, in each URL 50ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 142ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 73ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 62ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 54ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 228ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 79ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 229ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 91ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 91ms
     ✓ a second run's record does not let this FID's close commit 103ms
     ✓ record is present after workflows close and before the push 236ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 434ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 431ms
       ✓ a run closed by workflow-failed keeps no parked copy 429ms
       ✓ a run closed by workflow-done keeps no parked copy 421ms
       ✓ a FAILED run gets no row 445ms
       ✓ a DONE run gets no row 436ms
     ✓ failed handover from dev removes the record and keeps recorded paths 441ms
   ✓ bkit workflows input (68)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 56ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 51ms
     ✓ a run with no issue holds the prompt alone 53ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 141ms
     ✓ --plan is appended when the file exists and skipped when it does not 69ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 111ms
     ✓ workflows input keeps the text a conversion read 1243ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 150ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 145ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 123ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 132ms
     ✓ a plan that quotes its own input heading keeps its whole section 141ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 116ms
     ✓ a missing prompt file exits 13 50ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 80ms
     ✓ a grill file that was never appended is appended once, after a blank line 56ms
     ✓ a workflow with no grill file writes exactly the sections 55ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 117ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 507ms
     ✓ the next input takes a ship handover that is only on origin/dev 107ms
     ✓ without a handover every input stays the same 274ms
     ✓ a build started again after a failed build gets the handover start moved aside 383ms
     ✓ a moved handover path through a file counts as missing 85ms
     ✓ the next input keeps the failed run's handover after a later stop that wrote none 424ms
     ✓ the next input leaves out the handover of a stop that the failed run resumed from 219ms
     ✓ a build input keeps the earlier plan section and picks its own handover 448ms
     ✓ the plan check of an input that holds handovers (5)
       ✓ takes no condition from a handover that quotes a Success Criteria section 186ms
       ✓ takes no condition from a handover that repeats an owner decision 197ms
       ✓ takes no condition from a handover that leaves a code block open 198ms
       ✓ still counts the conditions below a handover heading that a comment quotes 95ms
       ✓ names the input's own line number for an unreadable line below a handover 81ms
     ✓ the next input leaves out an earlier run's handover that was committed during the failed run 241ms
     ✓ the next input leaves out a handover when the failed run has no start row of its own 251ms
     ✓ the next input leaves out a stop's text that was copied to dev after the run failed 129ms
     ✓ the next input takes the failed run's own handover from origin/dev 148ms
     ✓ the next input holds the handover that workflows handover recorded 569ms
     ✓ the next input leaves out a handover that is a link out of the checkout 158ms
     ✓ the handover section says its quoted output is untrusted and does not override the owner 64ms
     ✓ the next input holds the handover of a run that failed before its start row 279ms
     ✓ the handover heading prints its row's time in one fixed form 210ms
     ✓ the next input keeps a failed run's handover when the runs after it never opened 458ms
     ✓ the next input obeys no Git settings from the feature's log folder 249ms
     ✓ reads and writes only files of the checkout (26)
       ✓ refuses a --plan that is a link 55ms
       ✓ refuses a --design that is a link 46ms
       ✓ refuses a --audit that is a link 50ms
       ✓ refuses a --plan that is a link to a missing file 52ms
       ✓ refuses a --plan in a linked folder outside the checkout 53ms
       ✓ refuses a --design in a linked folder outside the checkout 49ms
       ✓ refuses a --audit in a linked folder outside the checkout 48ms
       ✓ refuses a grill file that is a link 56ms
       ✓ refuses an earlier run's input file that is a link 209ms
       ✓ writes no input file through a link at its own path 59ms
       ✓ writes no input file into a log folder outside the checkout: the run folder 35ms
       ✓ writes no input file into a log folder outside the checkout: the logs folder 33ms
       ✓ writes no input file into a log folder outside the checkout: a missing target 33ms
       ✓ --fid without --file follows no linked run folder 73ms
       ✓ keeps linked folders that stay inside the checkout 50ms
       ✓ keeps a checkout that lies below a linked path 119ms
       ✓ keeps a worktree, and a log in another checkout than the working directory 70ms
       ✓ keeps a first run without a log folder and a plan that does not exist yet 99ms
       ✓ a --design path through a file does not exist 60ms
       ✓ a --audit path through a file does not exist 52ms
       ✓ a --plan path through a file is left out 50ms
       ✓ an earlier run's input path through a file counts as missing 213ms
       ✓ refuses a log folder path through a file: the run folder 79ms
       ✓ refuses a log folder path through a file: the logs folder 91ms
       ✓ refuses a log folder path through a file: the docs folder 80ms
       ✓ keeps Windows line ends as they are 65ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 333ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 335ms
     ✓ a debug run in place on dev leaves the localDev report to its push 498ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 343ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 377ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 517ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 251ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 194ms
     ✓ puts each --line after the summary, in flag order 196ms
     ✓ refuses --final-return without --summary-file 33ms
     ✓ --summary prints the file and keeps a copy in --outbox 171ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 177ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 32ms
     ✓ a missing summary file exits 13 before anything is written 31ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 42ms
     ✓ a folder outside the outbox sessions folder is kept 38ms
     ✓ without --session-dir prints no sessionRemoved 40ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 19ms
     ✓ lists ship-failure rows from a run started before their removal 6ms
     ✓ counts an assumed item in an engine file once 12ms
     ✓ summary is FAIL when a plan task is not done 6ms
     ✓ summary is CONCERNS when a deferral was written 6ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 7ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 7ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 10ms
     ✓ summary recommends /bkit-debug on FAIL 13ms
     ✓ summary reports the last attempt 6ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 6ms
     ✓ a design summary carries the organised design's open questions 8ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 8ms
     ✓ ship rolls up choice rows written after a resumed ship run started 7ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 6ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 59ms
     ✓ a resumed start with another session keeps the run's first link 100ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 63ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 326ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 100ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 221ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 95ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 275ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 87ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 52ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 100ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 82ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 98ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 121ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 51ms
   ❯ bkit workflows start from the session prompt: design, plan and build (13)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1220ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 873ms
     ✓ workflows start for plan takes the design from origin/dev when local dev is behind 1013ms
     ✓ workflows start for plan prints one line only when no design was found 995ms
     ✓ workflows start for plan takes the design from origin/dev when the fetch refspec omits dev 527ms
     × workflows start for plan fetches dev again in the same session after a failed fetch 680ms
     × workflows start for plan says that origin/dev could not be fetched when it finds no design 354ms
     × workflows start for plan keeps the month folder of the design after a start that could not reach origin 833ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1945ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 774ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 787ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 631ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 847ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 2400ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1592ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2994ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1397ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 4927ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2259ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1519ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1100ms
     ✓ workflows start resumes the open run and prints the step to continue at 1172ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1497ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 884ms
     ✓ workflows start takes debug's PR push mode and number from the probe 406ms
     ✓ workflows start prints the open decision of a resumed build 838ms
     ✓ workflows start checks the language server and books in the prepared worktree 1781ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 104ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1457ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1187ms
     ✓ workflows start prints exactly its declared output keys in text and json 4746ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 4005ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2179ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 462ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1127ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1051ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1015ms
     ✓ workflows start judges a session blocker with no open field by its state 164ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1146ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 413ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 425ms
     ✓ tells the owner who holds the lock and since when on a held design start 273ms
     ✓ tells the owner who holds the lock and since when on a held plan start 266ms
     ✓ tells the owner who holds the lock and since when on a held build start 305ms
     ✓ tells the owner who holds the lock and since when on a held debug start 267ms
     ✓ tells the owner who holds the lock and since when on a held ship start 314ms
     ✓ tags a diagnostic line with the verb's prefix once 364ms
     ✓ refuses an invalid --open-pr before it takes the lock 81ms
     ✓ prints no route when the start fails 803ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 300ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 348ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 786ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 676ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1232ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 545ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 512ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 3848ms
     ✓ workflows start stops on the full Stop option of the branch question 295ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 710ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1006ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 639ms
     ✓ workflows start asks again when the issue reply names two issues 440ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 559ms
     ✓ workflows start takes the name given with the letter of Name another branch 1793ms
     ✓ workflows start reads an option letter in bold 1832ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 691ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 920ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 390ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 326ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 3181ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 3291ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 3432ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 617ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 717ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 950ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1306ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2209ms
     ✓ workflows start asks again when the answer names more than one issue 2909ms
     ✓ workflows start does not take the issue an answer rules out 668ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1088ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1065ms
     ✓ workflows start reads a reference followed only by `continue` 2247ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 243ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 255ms
     ✓ workflows start does not take a reference from inside the word `!#101` 264ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 267ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 5120ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 557ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 553ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 554ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 596ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (40)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 685ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 676ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 680ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 671ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 687ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 589ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 590ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 568ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 594ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 597ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 592ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 756ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 537ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 611ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 457ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 452ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 615ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 626ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 521ms
     ✓ workflows start stops ship on `main.` 338ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 533ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 512ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 502ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 507ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 516ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 579ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 550ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 489ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 507ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 488ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 483ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 494ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 491ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 496ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 499ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 501ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 238ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 239ms
     ✓ workflows start asks when a sentence holds a longer linear reference 230ms
     ✓ workflows start asks when a sentence holds a longer jira reference 231ms
   ✓ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 712ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1644ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 3548ms
     ✓ workflows start ignores a merge target with a slash 492ms
     ✓ workflows start asks about a branch word after switch, change or set 1668ms
     ✓ workflows start ships a branch word next to a merge target 609ms
     ✓ workflows start ignores a merge target with a slash in its name 462ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3288ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 3846ms
     ✓ workflows start reads origin/ before a branch name as that branch 2864ms
   ✓ bkit workflows start — the words around a merge target (15)
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 621ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 619ms
     ✓ workflows start ships the branch `#101 claude/done!` names 599ms
     ✓ workflows start asks about the name after `to` in `#101 merge the last change to staging` 245ms
     ✓ workflows start asks about the name after `to` in `#101 ship the CSV change to release/2.0` 235ms
     ✓ workflows start asks about the name after `to` in `#101 ship the feature switch to release/2.0` 242ms
     ✓ workflows start asks about the name after `to` in `#101 set auto-merge and ship to release/2.0` 246ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 225ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 229ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 228ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 237ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 254ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 244ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 251ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 253ms
   ✓ bkit workflows start — switch, change and set as verbs (23)
     ✓ workflows start asks about the name with a slash after the verb in `#101 set branch to claude/fix-login` 233ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change branch to claude/fix-login` 237ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 now switch to claude/fix-login` 245ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 can you switch to claude/fix-login` 226ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 but switch to claude/fix-login` 225ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 ship it but change the branch to claude/fix-login` 218ms
     ✓ workflows start asks about the name with a slash after the verb in `now switch to claude/fix-login` 221ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 switch branches to claude/fix-login` 219ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 first switch to claude/fix-login` 233ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 change this to claude/fix-login` 243ms
     ✓ workflows start asks about the name with a slash after the verb in `#101 set the ship branch to claude/fix-login` 242ms
     ✓ workflows start offers a name with a slash after set, and ships the one picked 673ms
     ✓ workflows start asks about a switch in the middle of a sentence 239ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 252ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 244ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 263ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 259ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 260ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 258ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 268ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 264ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 267ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 252ms
   ✓ bkit workflows start — the checkout's feature branch without an issue (2)
     ✓ workflows start offers the checkout's feature branch for `ship the CSV change to staging` 231ms
     ✓ workflows start offers the checkout's feature branch for `switch to hotfix-login` 239ms
   ✓ bkit workflows start — a second issue read through MCP (1)
     ✓ workflows start reads the files of the newly picked issue after an exit 80 when an earlier issue was read 1163ms
   ✓ bkit workflows start — the word branch before a merge target (1)
     ✓ workflows start reads `branch` between `to` and a merge target 1083ms
   ✓ bkit workflows start — ship from the checkout of another issue (4)
     ✓ workflows start asks for the ship branch when the checkout belongs to another issue 813ms
     ✓ workflows start offers no ship branch when the run's issue has none 291ms
     ✓ workflows start ships without a question from any other checkout 1644ms
     ✓ workflows start takes a hand-made ship branch for no issue of a keyed tracker 890ms
   ✓ bkit workflows start — ship knows every word or asks (6)
     ✓ workflows start asks when a ship prompt names a merge target 1392ms
     ✓ workflows start asks when a merge target follows the branch to ship 920ms
     ✓ workflows start asks about a merge target at the end of a sentence 1193ms
     ✓ workflows start asks about a word that ship does not know 814ms
     ✓ workflows start ships without a question when it knows every word of the prompt 2855ms
     ✓ workflows start ships without a question for the forms that bkit itself sends 2108ms
   ✓ bkit workflows start — a branch this checkout never fetched (5)
     ✓ workflows start ships a branch of origin that this checkout never fetched 1812ms
     ✓ workflows start refuses dev, main and a missing branch after --branch= 709ms
     ✓ workflows start takes an answer that names a branch only origin has 753ms
     ✓ workflows start offers the branches of the issue that only origin has 728ms
     ✓ workflows start asks when origin cannot be read 341ms
   ✓ bkit workflows start — a bare feature id and the checkout of another issue (2)
     ✓ workflows start works on the feature a bare feature id names when only its branch exists 2395ms
     ✓ workflows start says that the branch of the checkout cannot be chosen for another issue 313ms
   ✓ bkit workflows start — the order of the words and where a branch is (5)
     ✓ workflows start counts a feat/ branch that only origin has as a branch, in any order 918ms
     ✓ workflows start ships a feat/ branch named alone that only origin has, without a question 582ms
     ✓ workflows start ships a feat/ branch named alone that is fetched, without a question 521ms
     ✓ workflows start counts a branch that an issue reference spells when only origin has it 338ms
     ✓ workflows start offers the branch of a feature id that the prompt names 206ms
   ✓ bkit workflows start — an issue key with no configured team or project (6)
     ✓ workflows start on linear knows the key of the feature in `eng-101-export ENG-101` 462ms
     ✓ workflows start on linear knows the key of the feature in `feat/eng-101-export ENG-101` 456ms
     ✓ workflows start on jira knows the key of the feature in `eng-101-export ENG-101` 476ms
     ✓ workflows start on jira knows the key of the feature in `feat/eng-101-export ENG-101` 475ms
     ✓ workflows start on linear asks about a key that belongs to no named feature 381ms
     ✓ workflows start on jira asks about a key that belongs to no named feature 394ms
   ✓ bkit workflows start — a lone bare number in a ship prompt (11)
     ✓ workflows start asks ship for the issue when a bare number is all that the prompt names 271ms
     ✓ workflows start ships the issue that answers a lone bare number 1659ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `101 and 102` 199ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `101 into dev` 199ms
     ✓ workflows start keeps the branch question for a bare number beside another word: `feat/x 101` 208ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `101` 603ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `101` that only origin has 635ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `feat/101` 595ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a branch `feat/101` that only origin has 622ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: the checkout of `feat/101` 605ms
     ✓ workflows start asks ship for the issue and ships it from the answer `#101`: a log folder `101` 560ms
   ✓ bkit workflows start — a bare number beside another word of a ship prompt (4)
     ✓ workflows start never ships a branch that a bare number names beside another word 886ms
     ✓ workflows start ships the named feature beside its own bare number, not a branch of that name 531ms
     ✓ workflows start asks when a bare number beside another word is also a `feat/` branch 395ms
     ✓ workflows start still ships a branch named as a number after branch= and without a tracker 998ms
   ✓ bkit workflows start — a bare number after the ship branch is answered (19)
     ✓ workflows start reads no bare number as a feature id after the ship branch is answered 550ms
     ✓ workflows start ships the issue named beside a bare number after the ship branch is answered 1206ms
     ✓ workflows start reads no bare number as a feature id on a keyed tracker 532ms
     ✓ workflows start keeps `GitHub issue: 101` as the issue beside a log folder `101` 484ms
     ✓ workflows start keeps the feature `101` for the answer `feat/101` 499ms
     ✓ workflows start keeps the feature `101` that `feat/101` names in a ship prompt 433ms
     ✓ workflows start keeps the feature `101` that `docs/plans/202612/logs/101/status.jsonl` names in a ship prompt 434ms
     ✓ workflows start keeps the branch that `branch=101` names beside a log folder `101` 433ms
     ✓ workflows start keeps `101` as a feature id without a tracker 965ms
     ✓ workflows start keeps the feature `101` for `design 101 please` 363ms
     ✓ workflows start keeps the feature `101` for `plan 101 please` 377ms
     ✓ workflows start keeps the feature `101` for `build 101 please` 359ms
     ✓ workflows start keeps the feature `101` for `debug 101 please` 390ms
     ✓ workflows start reads no bare number beside punctuation as a feature id: `101,102` 1079ms
     ✓ workflows start reads no bare number beside punctuation as a feature id: `#101,102` 1243ms
     ✓ workflows start reads no bare number beside punctuation as a feature id: `101;102` 1144ms
     ✓ workflows start reads no bare number beside punctuation as a feature id: `please ship 101,thanks` 1123ms
     ✓ workflows start asks for the issue when the answered branch is `101`, without a log folder 742ms
     ✓ workflows start asks for the issue when the answered branch is `101`, with the log folder `101` 756ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start for plan fetches dev again in the same session after a failed fetch
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(5) }
(94 matching properties omitted from actual)

- Expected
+ Received

  {
    "fid": "101-export-csv-report",
-   "month": "202607",
-   "parentFid": "101-export-csv-report",
-   "parentMonth": "202607",
-   "parentPath": "docs/plans/202607/101-export-csv-report-design.md",
+   "month": "202701",
+   "parentFid": "",
+   "parentMonth": "",
+   "parentPath": null,
    "route": "go",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8856:21
    8854|     const go = await s.answer("#101");
    8855|     expect(go.code, go.err).toBe(0);
    8856|     expect(go.json).toMatchObject(taken);
       |                     ^
    8857|     expect((go.json.advisories as string[]).join("\n")).not.toMatch(NO…
    8858|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start for plan says that origin/dev could not be fetched when it finds no design
AssertionError: expected '[bkit-plan] no parent design found: t…' to match /origin\/dev…/dev`? could not be fetched

- Expected:
/origin\/dev`? could not be fetched/

+ Received:
"[bkit-plan] no parent design found: this plan is written without one"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8876:59
    8874|     git(unreachable.cwd, "remote", "set-url", "origin", `${unreachable…
    8875|     const lost = await unreachable.session("plan", "/bkit-plan #101").…
    8876|     expect((lost.json.advisories as string[]).join("\n")).toMatch(NOT_…
       |                                                           ^
    8877|
    8878|     // The fetch is tried exactly once more, and the start that goes o…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start for plan keeps the month folder of the design after a start that could not reach origin
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(4) }
(95 matching properties omitted from actual)

- Expected
+ Received

  {
    "fid": "101-export-csv-report",
-   "month": "202607",
+   "month": "202701",
    "parentMonth": "202607",
    "parentPath": "docs/plans/202607/101-export-csv-report-design.md",
    "route": "go",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8936:21
    8934|     const go = await t.session("plan", "/bkit-plan #101").start();
    8935|     expect(go.code, go.err).toBe(0);
    8936|     expect(go.json).toMatchObject({
       |                     ^
    8937|       route: "go",
    8938|       fid: CSV_FID,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 530 passed (533)
   Start at  20:36:08
   Duration  292.77s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-CTPJaB/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
