Enforced: true
Red: 10
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the picked branch outside the feature of the session's checkout" | red | failure: answer B: [bkit-workflows] [bkit-ship] WARNING branch claude/b not named for 101-export — shipping it as named : expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', issueId: '' } (100 matching properties omitted from actual) |
| 13 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch the prompt names outside the feature of the session's checkout" | red | failure: ship hotfix-login: [bkit-workflows] [bkit-ship] WARNING branch hotfix-login not named for 101-export — shipping it as named : expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', issueId: '' } (100 matching properties omitted from actual) |
| 14 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a wrapped or punctuated branch name with a slash" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(2) ] |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ] |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a branch word after switch, change or set" | red | failure: #101 switch to hotfix-login: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch word next to a merge target" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(2) ] |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ignores a merge target with a slash in its name" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ] |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks when the prompt rules out a branch with a slash in its name" | red | failure: not claude/fix-export: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships a branch with a slash named in quotes or with end punctuation" | red | failure: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(2) ] |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads origin/ before a branch name as that branch" | red | failure: expected [ { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) } ] |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (376 tests | 10 failed) 207164ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 88ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 244ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 50ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 86ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 43ms
     ✓ writes no limits for a workflow with no ask point 43ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 40ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 61ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 86ms
       ✓ a new run in the same chat gets its own session row 71ms
       ✓ names the host with no session field when the host sets no chat-id variable 46ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 61ms
       ✓ workflows start writes a session row with platform unknown when no host is found 61ms
       ✓ a run resumed in another host gets a second session row naming that host 64ms
     ✓ opens the next run after a finished one, and after another workflow's run 54ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 50ms
     ✓ design / plan / build / debug book in the current worktree 50ms
     ✓ refuses when the lock is live, writing no row 584ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 821ms
     ✓ rejects an unknown workflow 65ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 69ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 87ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 42ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 40ms
     ✓ an OPEN decision of an earlier run never resurfaces 60ms
     ✓ an OPEN decision mid-build prints its header fields 39ms
     ✓ openDecision carries the Gate header 37ms
     ✓ openDecision carries the Source changed header 37ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 38ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 71ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 36ms
     ✓ openDecision gate is null without the header 36ms
     ✓ openDecision gate ignores a Gate line below the header 36ms
     ✓ reads Test attempt from a tests pause 36ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 115ms
     ✓ handover --post without --question leaves bkit:question unset 61ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 96ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 58ms
     ✓ fail --post drops bkit:question when adding bkit:failed 66ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 234ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 101ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 129ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 660ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 191ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 52ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 94ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 195ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 467ms
     ✓ waiting locates the feature build from main for ship and debug 217ms
     ✓ waiting exits 0 for a completed or failed run 81ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 49ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 147ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 134ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 215ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 47ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 49ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 64ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 50ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 96ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 67ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 111ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 188ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 53ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 102ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 52ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 152ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 79ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 49ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 127ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 118ms
   ✓ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 118ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 113ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 131ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 126ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 97ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 52ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 52ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 388ms
     ✓ --flush with nothing to record commits and pushes nothing 152ms
     ✓ --flush carries the named worktree's logs into the dev commit 376ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 332ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 383ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 383ms
     ✓ closePr titles the PR by the record it carries 366ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10828ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 549ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 622ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 380ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 324ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 335ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 345ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 389ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 533ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10628ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 438ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 485ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 595ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 431ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 456ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 484ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 494ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 442ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 387ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 433ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 391ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 584ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 610ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 760ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 430ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 406ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 583ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 427ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 410ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 123ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 95ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 120ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 121ms
       ✓ --ref, no push → route stop, no message 80ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 93ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 441ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 473ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 369ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 716ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 393ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 360ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 596ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 401ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 455ms
     ✓ abort-mode --push on a feature branch emits localDev null 187ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 410ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 387ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 392ms
     ✓ --push on dev never carries a row whose references name another feature 384ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 387ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 763ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 314ms
     ✓ --push commits in the named worktree, not the checkout it runs from 151ms
     ✓ rejects --push with --flush, and --flush outside ship 36ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1024ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 31ms
     ✓ exits 12 when there is no versioned draft 30ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 32ms
     ✓ stamps the anchor from the runtime-resolved base commit 42ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 49ms
     ✓ promote copies the plan only 36ms
     ✓ rejects a workflow other than design or plan 27ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 57ms
     ✓ names the branch, not the remote-tracking ref, in each URL 55ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 151ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 84ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 61ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 55ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 210ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 74ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 224ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 84ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 79ms
     ✓ a second run's record does not let this FID's close commit 96ms
     ✓ record is present after workflows close and before the push 210ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 404ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 399ms
       ✓ a run closed by workflow-failed keeps no parked copy 397ms
       ✓ a run closed by workflow-done keeps no parked copy 408ms
       ✓ a FAILED run gets no row 400ms
       ✓ a DONE run gets no row 388ms
     ✓ failed handover from dev removes the record and keeps recorded paths 377ms
   ✓ bkit workflows input (17)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 41ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 41ms
     ✓ a run with no issue holds the prompt alone 41ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 100ms
     ✓ --plan is appended when the file exists and skipped when it does not 56ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 90ms
     ✓ workflows input keeps the text a conversion read 1084ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 119ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 126ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 101ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 100ms
     ✓ a plan that quotes its own input heading keeps its whole section 121ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 101ms
     ✓ a missing prompt file exits 13 42ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 59ms
     ✓ a grill file that was never appended is appended once, after a blank line 41ms
     ✓ a workflow with no grill file writes exactly the sections 41ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 295ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 278ms
     ✓ a debug run in place on dev leaves the localDev report to its push 400ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 305ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 283ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 448ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 200ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 158ms
     ✓ puts each --line after the summary, in flag order 150ms
     ✓ refuses --final-return without --summary-file 27ms
     ✓ --summary prints the file and keeps a copy in --outbox 151ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 159ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 30ms
     ✓ a missing summary file exits 13 before anything is written 27ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 37ms
     ✓ a folder outside the outbox sessions folder is kept 34ms
     ✓ without --session-dir prints no sessionRemoved 32ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 16ms
     ✓ lists ship-failure rows from a run started before their removal 4ms
     ✓ counts an assumed item in an engine file once 11ms
     ✓ summary is FAIL when a plan task is not done 6ms
     ✓ summary is CONCERNS when a deferral was written 5ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 7ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 5ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 7ms
     ✓ summary recommends /bkit-debug on FAIL 9ms
     ✓ summary reports the last attempt 4ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 4ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 6ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 4ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 51ms
     ✓ a resumed start with another session keeps the run's first link 76ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 56ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 277ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 90ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 194ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 85ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 241ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 76ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 46ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 91ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 70ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 87ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 107ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 46ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 894ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 666ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1552ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 615ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 645ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 478ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 642ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 1813ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1222ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2420ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1097ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 4091ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2093ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1462ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1072ms
     ✓ workflows start resumes the open run and prints the step to continue at 1113ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1366ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 818ms
     ✓ workflows start takes debug's PR push mode and number from the probe 366ms
     ✓ workflows start prints the open decision of a resumed build 785ms
     ✓ workflows start checks the language server and books in the prepared worktree 1703ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 108ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1366ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1195ms
     ✓ workflows start prints exactly its declared output keys in text and json 4225ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 3786ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 1903ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 403ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1083ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1019ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 994ms
     ✓ workflows start judges a session blocker with no open field by its state 147ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1157ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 406ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 431ms
     ✓ tells the owner who holds the lock and since when on a held design start 289ms
     ✓ tells the owner who holds the lock and since when on a held plan start 286ms
     ✓ tells the owner who holds the lock and since when on a held build start 316ms
     ✓ tells the owner who holds the lock and since when on a held debug start 281ms
     ✓ tells the owner who holds the lock and since when on a held ship start 288ms
     ✓ tags a diagnostic line with the verb's prefix once 369ms
     ✓ refuses an invalid --open-pr before it takes the lock 95ms
     ✓ prints no route when the start fails 958ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 313ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 345ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 804ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 665ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1033ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 475ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 462ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 3719ms
     ✓ workflows start stops on the full Stop option of the branch question 273ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 667ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 951ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 564ms
     ✓ workflows start asks again when the issue reply names two issues 399ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 553ms
     ✓ workflows start takes the name given with the letter of Name another branch 1785ms
     ✓ workflows start reads an option letter in bold 1918ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 717ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 991ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 360ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 286ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 3129ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 3163ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 3213ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 657ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 727ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 969ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1620ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2146ms
     ✓ workflows start asks again when the answer names more than one issue 2542ms
     ✓ workflows start does not take the issue an answer rules out 685ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 489ms
     ✓ workflows start ships the feature branch for `onto dev` 489ms
     ✓ workflows start ships the feature branch for `into the dev branch` 513ms
     ✓ workflows start ships the feature branch for `and merge to main.` 496ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 1145ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1166ms
     ✓ workflows start reads a reference followed only by `continue` 2235ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 234ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 222ms
     ✓ workflows start does not take a reference from inside the word `!#101` 222ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 228ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 4506ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 552ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 547ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 570ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 618ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 753ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 701ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 682ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 697ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 686ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 556ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 556ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 592ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 595ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 575ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 612ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 856ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 554ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 605ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 510ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 498ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 488ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 484ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 528ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 419ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 431ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 626ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 641ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 539ms
     ✓ workflows start stops ship on `main.` 322ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 578ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 506ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 543ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 502ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 543ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 530ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 537ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 477ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 479ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 475ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 496ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 500ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 479ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 507ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 533ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 531ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 253ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 263ms
     ✓ workflows start asks when a sentence holds a longer linear reference 261ms
     ✓ workflows start asks when a sentence holds a longer jira reference 263ms
   ❯ bkit workflows start — one rule for the branch words of a prompt (10)
     × workflows start ships the picked branch outside the feature of the session's checkout 916ms
     × workflows start ships a branch the prompt names outside the feature of the session's checkout 766ms
     × workflows start ships a wrapped or punctuated branch name with a slash 3634ms
     × workflows start ignores a merge target with a slash 2902ms
     × workflows start asks about a branch word after switch, change or set 722ms
     × workflows start ships a branch word next to a merge target 1647ms
     × workflows start ignores a merge target with a slash in its name 2412ms
     × workflows start asks when the prompt rules out a branch with a slash in its name 728ms
     × workflows start ships a branch with a slash named in quotes or with end punctuation 3794ms
     × workflows start reads origin/ before a branch name as that branch 1404ms

⎯⎯⎯⎯⎯⎯ Failed Tests 10 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ships the picked branch outside the feature of the session's checkout
AssertionError: answer B: [bkit-workflows] [bkit-ship] WARNING branch claude/b not named for 101-export — shipping it as named
: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', issueId: '' }
(100 matching properties omitted from actual)

- Expected
+ Received

  {
-   "issueId": "",
+   "issueId": "101",
    "route": "go",
  }

 ❯ expectOwnFeature .bkit/core/engine/commands/workflow/workflows.test.ts:9591:42
    9589|   /** An issue-less run under a feature id of its own, with nothing wr…
    9590|   const expectOwnFeature = (t: Repo, r: Awaited<ReturnType<typeof run>…
    9591|     expect(r.json, `${label}: ${r.err}`).toMatchObject({ route: "go", …
       |                                          ^
    9592|     expect(r.json.fid, label).not.toBe("101-export");
    9593|     expect(commentsOn(t, "101"), label).toEqual([]);
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9606:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ships a branch the prompt names outside the feature of the session's checkout
AssertionError: ship hotfix-login: [bkit-workflows] [bkit-ship] WARNING branch hotfix-login not named for 101-export — shipping it as named
: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', issueId: '' }
(100 matching properties omitted from actual)

- Expected
+ Received

  {
-   "issueId": "",
+   "issueId": "101",
    "route": "go",
  }

 ❯ expectOwnFeature .bkit/core/engine/commands/workflow/workflows.test.ts:9591:42
    9589|   /** An issue-less run under a feature id of its own, with nothing wr…
    9590|   const expectOwnFeature = (t: Repo, r: Awaited<ReturnType<typeof run>…
    9591|     expect(r.json, `${label}: ${r.err}`).toMatchObject({ route: "go", …
       |                                          ^
    9592|     expect(r.json.fid, label).not.toBe("101-export");
    9593|     expect(commentsOn(t, "101"), label).toEqual([]);
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9613:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ships a wrapped or punctuated branch name with a slash
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(2) ]

- Expected
+ Received

  [
    {
      "route": "go",
-     "shipBranch": "claude/fix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 `claude/fix-login`",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 claude/fix-login.",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 origin/claude/fix-login",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 (claude/fix-login),",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 **\"claude/fix-login\"**",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9640:64
    9638|     ];
    9639|     const cases: Cases = named.map((word) => [`#101 ${word}`, "claude/…
    9640|     expect(await shipped(cases, [BRANCH, "claude/fix-login"])).toEqual…
       |                                                                ^
    9641|   });
    9642|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ignores a merge target with a slash
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ]

- Expected
+ Received

@@ -1,9 +1,9 @@
  [
    {
      "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "shipBranch": "release/2.0",
      "words": "#101 to release/2.0",
    },
    {
      "route": "go",
      "shipBranch": "feat/101-export-csv-report",

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9651:59
    9649|     ];
    9650|     const cases: Cases = targets.map((words) => [`#101 ${words}`, BRAN…
    9651|     expect(await shipped(cases, [BRANCH, "release/2.0"])).toEqual(with…
       |                                                           ^
    9652|   });
    9653|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start asks about a branch word after switch, change or set
AssertionError: #101 switch to hotfix-login: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "route": "ask",
+   "locks": [
+     "/tmp/bkit-workflows-PykSvp/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "route": "go",
    "saved": undefined,
-   "writes": [],
+   "writes": [
+     "api repos/tmp/bkit-start-origin-FiqmrX/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-FiqmrX/issues/101/comments --method POST --input -",
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9663:43
    9661|     for (const [words, offered] of cases) {
    9662|       const { t, s, r } = await ship(words, [BRANCH, "hotfix-login"]);
    9663|       expect(outcome(t, s.dir, r), words).toEqual(asksBranch);
       |                                           ^
    9664|       const options = offered.map((b, i) => `${"AB".charAt(i)}) Use br…
    9665|       for (const option of options) expect(r.json.question, words).toC…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ships a branch word next to a merge target
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(2) ]

- Expected
+ Received

  [
    {
-     "route": "go",
-     "shipBranch": "hotfix-login",
+     "route": "ask",
+     "shipBranch": null,
      "words": "hotfix-login to dev",
    },
    {
-     "route": "go",
-     "shipBranch": "hotfix-login",
+     "route": "ask",
+     "shipBranch": null,
      "words": "#101 hotfix-login to main",
    },
    {
-     "route": "go",
-     "shipBranch": "hotfix-login",
+     "route": "ask",
+     "shipBranch": null,
      "words": "#101 hotfix-login into the dev branch",
    },
    {
-     "route": "go",
-     "shipBranch": "hotfix-login",
+     "route": "ask",
+     "shipBranch": null,
      "words": "#101 hotfix-login onto `staging`.",
    },
    {
-     "route": "go",
-     "shipBranch": "hotfix-login",
+     "route": "ask",
+     "shipBranch": null,
      "words": "#101 hotfix-login to release/2.0",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9685:41
    9683|     const cases: Cases = words.map((w) => [w, "hotfix-login"]);
    9684|     const names = ["main", BRANCH, "hotfix-login", "staging", "release…
    9685|     expect(await shipped(cases, names)).toEqual(without(cases));
       |                                         ^
    9686|   });
    9687|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ignores a merge target with a slash in its name
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(1) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(1) ]

- Expected
+ Received

  [
    {
      "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "shipBranch": "release/1.0",
      "words": "#101 to release/1.0",
    },
    {
      "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "shipBranch": "release/1.0",
      "words": "#101 into release/1.0",
    },
    {
      "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "shipBranch": "release/1.0",
      "words": "#101 onto the release/1.0",
    },
    {
-     "route": "go",
-     "shipBranch": "feat/101-export-csv-report",
+     "route": "ask",
+     "shipBranch": null,
      "words": "#101 feat/101-export-csv-report to release/1.0",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9696:59
    9694|     ];
    9695|     const cases: Cases = targets.map((words) => [`#101 ${words}`, BRAN…
    9696|     expect(await shipped(cases, [BRANCH, "release/1.0"])).toEqual(with…
       |                                                           ^
    9697|   });
    9698|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start asks when the prompt rules out a branch with a slash in its name
AssertionError: not claude/fix-export: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "route": "ask",
+   "locks": [
+     "/tmp/bkit-workflows-goUenh/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "route": "go",
    "saved": undefined,
-   "writes": [],
+   "writes": [
+     "api repos/tmp/bkit-start-origin-6IvGJS/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-6IvGJS/issues/101/comments --method POST --input -",
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9707:43
    9705|     for (const words of ruledOut) {
    9706|       const { t, s, r } = await ship(`#101 ${words}`, [BRANCH, "claude…
    9707|       expect(outcome(t, s.dir, r), words).toEqual(asksBranch);
       |                                           ^
    9708|       expect(r.json.question, words).toContain("A) Use branch claude/f…
    9709|       expect(r.json.question, words).toContain(`B) Use branch ${BRANCH…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start ships a branch with a slash named in quotes or with end punctuation
AssertionError: expected [ { …(3) }, { …(3) }, { …(3) }, …(2) ] to deeply equal [ { …(3) }, { …(3) }, { …(3) }, …(2) ]

- Expected
+ Received

  [
    {
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 claude/fix-export.",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 `claude/fix-export`",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 \"claude/fix-export\"",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 [claude/fix-export]!",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 `branch=claude/fix-export`",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9728:65
    9726|     ];
    9727|     const cases: Cases = named.map((word) => [`#101 ${word}`, "claude/…
    9728|     expect(await shipped(cases, [BRANCH, "claude/fix-export"])).toEqua…
       |                                                                 ^
    9729|
    9730|     const debugging = withBranches([BRANCH, "claude/fix-export"]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/10]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start reads origin/ before a branch name as that branch
AssertionError: expected [ { …(3) }, { …(3) } ] to deeply equal [ { …(3) }, { …(3) } ]

- Expected
+ Received

  [
    {
      "route": "go",
-     "shipBranch": "hotfix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 origin/hotfix-login",
    },
    {
      "route": "go",
-     "shipBranch": "claude/fix-export",
+     "shipBranch": "feat/101-export-csv-report",
      "words": "#101 `origin/claude/fix-export`.",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9741:41
    9739|       ["#101 `origin/claude/fix-export`.", "claude/fix-export"],
    9740|     ];
    9741|     expect(await shipped(cases, names)).toEqual(without(cases));
       |                                         ^
    9742|
    9743|     const remoteOnly = withBranches([BRANCH, "hotfix-login"]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/10]⎯


 Test Files  1 failed (1)
      Tests  10 failed | 366 passed (376)
   Start at  22:13:08
   Duration  207.67s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-YqMUa8/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
