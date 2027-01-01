Enforced: true
Red: 11
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the picked branch under its own feature and issue" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { Object (route, fid, ...) } (97 matching properties omitted from actual) |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships the picked branch when the other branch of the issue has a worktree" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(3) } (92 matching properties omitted from actual) |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start takes the feature id from the answered branch when the prompt names a missing feature" | red | failure: expected [ Array(2) ] to deeply equal [ …(2) ] |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start opens the run of the answered branch, not of the missing one the prompt names" | red | failure: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', fid: '101-real', …(2) } (92 matching properties omitted from actual) |
| 7 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start refuses to ship a named branch when the feature's worktree is on another branch" | red | failure: expected { code: +0, route: 'go', …(1) } to deeply equal { code: 3, route: null, …(1) } |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start reads an option's own text and letter forms as that branch option" | red | failure: expected [ { …(4) }, …(5) ] to deeply equal [ { …(4) }, …(5) ] |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start stops on the full Stop option of the branch question" | red | failure: [bkit-workflows] branch Stop does not exist : expected 3 to be +0 // Object.is equality |
| 8 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships after a mistyped branch answer is corrected in the same session" | red | failure: expected 'feat/101-exprt' to be undefined |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks again when a Linear or Jira reply is a bare number" | red | failure: expected [ { tracker: 'linear', …(6) }, …(3) ] to deeply equal [ { tracker: 'linear', …(5) }, …(3) ] |
| 9 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start takes a corrected issue answer after the first could not be read" | red | failure: expected '999' to be '101' // Object.is equality |
| 10 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks again when the issue reply names two issues" | red | failure: expected [ { …(7) }, { …(7) } ] to deeply equal [ { …(7) }, { …(7) } ] |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (288 tests | 11 failed) 150152ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 111ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 298ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 61ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 100ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 48ms
     ✓ writes no limits for a workflow with no ask point 53ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 50ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 74ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 101ms
       ✓ a new run in the same chat gets its own session row 77ms
       ✓ names the host with no session field when the host sets no chat-id variable 54ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 77ms
       ✓ workflows start writes a session row with platform unknown when no host is found 72ms
       ✓ a run resumed in another host gets a second session row naming that host 83ms
     ✓ opens the next run after a finished one, and after another workflow's run 74ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 59ms
     ✓ design / plan / build / debug book in the current worktree 68ms
     ✓ refuses when the lock is live, writing no row 641ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 935ms
     ✓ rejects an unknown workflow 86ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 91ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 105ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 49ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 52ms
     ✓ an OPEN decision of an earlier run never resurfaces 77ms
     ✓ an OPEN decision mid-build prints its header fields 50ms
     ✓ openDecision carries the Gate header 46ms
     ✓ openDecision carries the Source changed header 45ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 43ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 90ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 48ms
     ✓ openDecision gate is null without the header 44ms
     ✓ openDecision gate ignores a Gate line below the header 50ms
     ✓ reads Test attempt from a tests pause 44ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 133ms
     ✓ handover --post without --question leaves bkit:question unset 74ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 114ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 74ms
     ✓ fail --post drops bkit:question when adding bkit:failed 83ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 290ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 122ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 182ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 848ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 262ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 66ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 126ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 278ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 652ms
     ✓ waiting locates the feature build from main for ship and debug 305ms
     ✓ waiting exits 0 for a completed or failed run 124ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 73ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 207ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 195ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 284ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 65ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 66ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 93ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 59ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 121ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 91ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 136ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 235ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 70ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 126ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 62ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 173ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 88ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 58ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 172ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 151ms
   ✓ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 167ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 152ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 166ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 165ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 126ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 71ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 61ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 508ms
     ✓ --flush with nothing to record commits and pushes nothing 184ms
     ✓ --flush carries the named worktree's logs into the dev commit 476ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 403ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 446ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 440ms
     ✓ closePr titles the PR by the record it carries 422ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10977ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 593ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 762ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 520ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 458ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 453ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 487ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 485ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 709ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10825ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 503ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 488ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 639ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 478ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 503ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 598ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 550ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 554ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 507ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 531ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 514ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 744ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 751ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 801ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 537ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 477ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 682ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 528ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 505ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 136ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 119ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 142ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 138ms
       ✓ --ref, no push → route stop, no message 85ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 109ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 514ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 548ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 462ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 769ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 447ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 461ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 771ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 511ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 506ms
     ✓ abort-mode --push on a feature branch emits localDev null 237ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 544ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 484ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 461ms
     ✓ --push on dev never carries a row whose references name another feature 476ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 464ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 979ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 385ms
     ✓ --push commits in the named worktree, not the checkout it runs from 171ms
     ✓ rejects --push with --flush, and --flush outside ship 37ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1205ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 42ms
     ✓ exits 12 when there is no versioned draft 39ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 42ms
     ✓ stamps the anchor from the runtime-resolved base commit 49ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 52ms
     ✓ promote copies the plan only 30ms
     ✓ rejects a workflow other than design or plan 29ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 59ms
     ✓ names the branch, not the remote-tracking ref, in each URL 55ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 174ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 94ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 66ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 57ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 229ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 87ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 275ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 106ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 96ms
     ✓ a second run's record does not let this FID's close commit 137ms
     ✓ record is present after workflows close and before the push 252ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 476ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 505ms
       ✓ a run closed by workflow-failed keeps no parked copy 497ms
       ✓ a run closed by workflow-done keeps no parked copy 485ms
       ✓ a FAILED run gets no row 493ms
       ✓ a DONE run gets no row 540ms
     ✓ failed handover from dev removes the record and keeps recorded paths 469ms
   ✓ bkit workflows input (17)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 48ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 49ms
     ✓ a run with no issue holds the prompt alone 45ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 108ms
     ✓ --plan is appended when the file exists and skipped when it does not 61ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 100ms
     ✓ workflows input keeps the text a conversion read 1214ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 149ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 176ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 140ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 128ms
     ✓ a plan that quotes its own input heading keeps its whole section 158ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 140ms
     ✓ a missing prompt file exits 13 62ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 94ms
     ✓ a grill file that was never appended is appended once, after a blank line 64ms
     ✓ a workflow with no grill file writes exactly the sections 54ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 399ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 363ms
     ✓ a debug run in place on dev leaves the localDev report to its push 524ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 393ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 424ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 544ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 243ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 208ms
     ✓ puts each --line after the summary, in flag order 176ms
     ✓ refuses --final-return without --summary-file 33ms
     ✓ --summary prints the file and keeps a copy in --outbox 189ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 210ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 41ms
     ✓ a missing summary file exits 13 before anything is written 34ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 56ms
     ✓ a folder outside the outbox sessions folder is kept 41ms
     ✓ without --session-dir prints no sessionRemoved 43ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 18ms
     ✓ lists ship-failure rows from a run started before their removal 5ms
     ✓ counts an assumed item in an engine file once 12ms
     ✓ summary is FAIL when a plan task is not done 7ms
     ✓ summary is CONCERNS when a deferral was written 6ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 9ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 8ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 9ms
     ✓ summary recommends /bkit-debug on FAIL 13ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 6ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 5ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 63ms
     ✓ a resumed start with another session keeps the run's first link 111ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 81ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 314ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 117ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 209ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 116ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 287ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 84ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 55ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 100ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 76ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 103ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 123ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 48ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1048ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 851ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2037ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 783ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 817ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 627ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 853ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 2532ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1590ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2986ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1571ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 5743ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 2861ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1899ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1395ms
     ✓ workflows start resumes the open run and prints the step to continue at 1481ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1926ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1090ms
     ✓ workflows start takes debug's PR push mode and number from the probe 495ms
     ✓ workflows start prints the open decision of a resumed build 1087ms
     ✓ workflows start checks the language server and books in the prepared worktree 2315ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 140ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1822ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1476ms
     ✓ workflows start prints exactly its declared output keys in text and json 5388ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 4989ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 2468ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 529ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1267ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1259ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1194ms
     ✓ workflows start judges a session blocker with no open field by its state 189ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1516ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 488ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 455ms
     ✓ tells the owner who holds the lock and since when on a held design start 313ms
     ✓ tells the owner who holds the lock and since when on a held plan start 341ms
     ✓ tells the owner who holds the lock and since when on a held build start 394ms
     ✓ tells the owner who holds the lock and since when on a held debug start 337ms
     ✓ tells the owner who holds the lock and since when on a held ship start 336ms
     ✓ tags a diagnostic line with the verb's prefix once 439ms
     ✓ refuses an invalid --open-pr before it takes the lock 96ms
     ✓ prints no route when the start fails 1083ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 373ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 420ms
   ❯ bkit workflows start — answered branches and issue replies (11)
     × workflows start ships the picked branch under its own feature and issue 1112ms
     × workflows start ships the picked branch when the other branch of the issue has a worktree 831ms
     × workflows start takes the feature id from the answered branch when the prompt names a missing feature 973ms
     × workflows start opens the run of the answered branch, not of the missing one the prompt names 633ms
     × workflows start refuses to ship a named branch when the feature's worktree is on another branch 729ms
     × workflows start reads an option's own text and letter forms as that branch option 2207ms
     × workflows start stops on the full Stop option of the branch question 403ms
     × workflows start ships after a mistyped branch answer is corrected in the same session 397ms
     × workflows start asks again when a Linear or Jira reply is a bare number 1210ms
     × workflows start takes a corrected issue answer after the first could not be read 451ms
     × workflows start asks again when the issue reply names two issues 1415ms

⎯⎯⎯⎯⎯⎯ Failed Tests 11 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start ships the picked branch under its own feature and issue
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { Object (route, fid, ...) }
(97 matching properties omitted from actual)

- Expected
+ Received

  {
-   "fid": "102-import",
-   "issueId": "102",
+   "fid": "101-export",
+   "issueId": "101",
    "route": "go",
    "shipBranch": "feat/102-import",
-   "worktreePath": "/tmp/bkit-workflows-jJKSqB/.worktrees/102-import",
+   "worktreePath": "/tmp/bkit-workflows-jJKSqB/.worktrees/101-export",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8370:21
    8368|
    8369|     expect(go.code, go.err).toBe(0);
    8370|     expect(go.json).toMatchObject({
       |                     ^
    8371|       route: "go",
    8372|       fid: "102-import",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start ships the picked branch when the other branch of the issue has a worktree
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', …(3) }
(92 matching properties omitted from actual)

- Expected
+ Received

  {
-   "fid": "101-other",
+   "fid": "101-export",
    "route": "go",
-   "shipBranch": "feat/101-other",
-   "worktreePath": "/tmp/bkit-workflows-eDoCJE/.worktrees/101-other",
+   "shipBranch": "feat/101-export",
+   "worktreePath": "/tmp/bkit-workflows-eDoCJE/.worktrees/101-export",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8394:21
    8392|
    8393|     expect(go.code, go.err).toBe(0);
    8394|     expect(go.json).toMatchObject({
       |                     ^
    8395|       route: "go",
    8396|       shipBranch: "feat/101-other",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start takes the feature id from the answered branch when the prompt names a missing feature
AssertionError: expected [ Array(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    {
-     "code": 0,
-     "fid": "101-real",
+     "code": 3,
+     "fid": null,
      "issueId": "101",
      "namedBranch": "feat/101-real",
-     "route": "go",
+     "route": null,
    },
    {
-     "code": 0,
-     "fid": "102-real",
+     "code": 3,
+     "fid": null,
      "issueId": "102",
      "namedBranch": "feat/102-real",
-     "route": "go",
+     "route": null,
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8417:21
    8415|       results.push({ code: last.code, route, fid, issueId, namedBranch…
    8416|     }
    8417|     expect(results).toEqual([
       |                     ^
    8418|       {
    8419|         code: 0,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start opens the run of the answered branch, not of the missing one the prompt names
AssertionError: expected { route: 'go', askKind: null, …(75) } to match object { route: 'go', fid: '101-real', …(2) }
(92 matching properties omitted from actual)

- Expected
+ Received

  {
    "branch": "feat/101-real",
-   "fid": "101-real",
+   "fid": "101-nope",
    "namedBranch": "feat/101-real",
    "route": "go",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8444:21
    8442|
    8443|     expect(go.code, go.err).toBe(0);
    8444|     expect(go.json).toMatchObject({
       |                     ^
    8445|       route: "go",
    8446|       fid: "101-real",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start refuses to ship a named branch when the feature's worktree is on another branch
AssertionError: expected { code: +0, route: 'go', …(1) } to deeply equal { code: 3, route: null, …(1) }

- Expected
+ Received

  {
-   "code": 3,
-   "route": null,
-   "shipBranch": null,
+   "code": 0,
+   "route": "go",
+   "shipBranch": "feat/101-export",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8464:8
    8462|       route: refused.json.route,
    8463|       shipBranch: refused.json.shipBranch,
    8464|     }).toEqual({ code: 3, route: null, shipBranch: null });
       |        ^
    8465|     expect(refused.json.reason).toContain("claude/fix-export");
    8466|     expect(refused.json.reason).toContain("feat/101-export");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start reads an option's own text and letter forms as that branch option
AssertionError: expected [ { …(4) }, …(5) ] to deeply equal [ { …(4) }, …(5) ]

- Expected
+ Received

  [
    {
-     "code": 0,
+     "code": 3,
      "reply": "Use branch feat/101-two",
-     "route": "go",
-     "shipBranch": "feat/101-two",
+     "route": null,
+     "shipBranch": null,
    },
    {
-     "code": 0,
+     "code": 3,
      "reply": "Q1: B",
-     "route": "go",
-     "shipBranch": "feat/101-two",
+     "route": null,
+     "shipBranch": null,
    },
    {
-     "code": 0,
+     "code": 3,
      "reply": "B.",
-     "route": "go",
-     "shipBranch": "feat/101-two",
+     "route": null,
+     "shipBranch": null,
    },
    {
-     "code": 0,
+     "code": 3,
      "reply": "use feat/101-two",
-     "route": "go",
-     "shipBranch": "feat/101-two",
+     "route": null,
+     "shipBranch": null,
    },
    {
-     "code": 0,
+     "code": 3,
      "reply": "`feat/101-two`",
-     "route": "go",
-     "shipBranch": "feat/101-two",
+     "route": null,
+     "shipBranch": null,
    },
    {
-     "code": 0,
+     "code": 3,
      "reply": "feat/101-two.",
-     "route": "go",
-     "shipBranch": "feat/101-two",
+     "route": null,
+     "shipBranch": null,
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8491:21
    8489|       results.push({ reply, code: r.code, route, shipBranch });
    8490|     }
    8491|     expect(results).toEqual(
       |                     ^
    8492|       replies.map((reply) => ({ reply, code: 0, route: "go", shipBranc…
    8493|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start stops on the full Stop option of the branch question
AssertionError: [bkit-workflows] branch Stop does not exist
: expected 3 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 3

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8504:39
    8502|     const stopped = await s.answer(option);
    8503|
    8504|     expect(stopped.code, stopped.err).toBe(0);
       |                                       ^
    8505|     expect(stopped.json).toMatchObject({ route: "stop", message: "" });
    8506|     expect(t.locks()).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start ships after a mistyped branch answer is corrected in the same session
AssertionError: expected 'feat/101-exprt' to be undefined

- Expected:
undefined

+ Received:
"feat/101-exprt"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8516:35
    8514|     expect(mistyped.code, mistyped.err).toBe(3);
    8515|     expect(mistyped.json.reason).toContain("feat/101-exprt");
    8516|     expect(stateOf(s.dir).branch).toBeUndefined();
       |                                   ^
    8517|
    8518|     const go = await s.answer("feat/101-export");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start asks again when a Linear or Jira reply is a bare number
AssertionError: expected [ { tracker: 'linear', …(6) }, …(3) ] to deeply equal [ { tracker: 'linear', …(5) }, …(3) ]

- Expected
+ Received

  [
    {
-     "askKind": "issue-reference",
-     "code": 0,
+     "askKind": null,
+     "code": 80,
      "locks": [],
      "reply": "#1004",
-     "route": "ask",
+     "route": null,
+     "saved": "1004",
      "tracker": "linear",
    },
    {
-     "askKind": "issue-reference",
-     "code": 0,
+     "askKind": null,
+     "code": 80,
      "locks": [],
      "reply": "1004",
-     "route": "ask",
+     "route": null,
+     "saved": "1004",
      "tracker": "linear",
    },
    {
-     "askKind": "issue-reference",
-     "code": 0,
+     "askKind": null,
+     "code": 80,
      "locks": [],
      "reply": "#1004",
-     "route": "ask",
+     "route": null,
+     "saved": "1004",
      "tracker": "jira",
    },
    {
-     "askKind": "issue-reference",
-     "code": 0,
+     "askKind": null,
+     "code": 80,
      "locks": [],
      "reply": "1004",
-     "route": "ask",
+     "route": null,
+     "saved": "1004",
      "tracker": "jira",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8538:21
    8536|     }
    8537|     const again = { code: 0, route: "ask", askKind: "issue-reference",…
    8538|     expect(results).toEqual([
       |                     ^
    8539|       { tracker: "linear", reply: "#1004", ...again },
    8540|       { tracker: "linear", reply: "1004", ...again },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start takes a corrected issue answer after the first could not be read
AssertionError: expected '999' to be '101' // Object.is equality

Expected: "101"
Received: "999"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8556:34
    8554|     const go = await s.answer("#101");
    8555|
    8556|     expect(stateOf(s.dir).issue).toBe("101");
       |                                  ^
    8557|     expect(go.code, go.err).toBe(0);
    8558|     expect(go.json).toMatchObject({ route: "go", issueId: "101", fid: …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/11]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — answered branches and issue replies > workflows start asks again when the issue reply names two issues
AssertionError: expected [ { …(7) }, { …(7) } ] to deeply equal [ { …(7) }, { …(7) } ]

- Expected
+ Received

  [
    {
-     "askKind": "issue-ambiguous",
+     "askKind": null,
      "code": 0,
-     "issueId": null,
-     "locks": [],
+     "issueId": "101",
+     "locks": [
+       "/tmp/bkit-workflows-4qZQfO/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
      "reply": "not #101 but #102",
-     "route": "ask",
-     "writes": [],
+     "route": "go",
+     "writes": [
+       "api repos/tmp/bkit-start-origin-fMdZV1/issues/101/labels --method POST --input -",
+       "api repos/tmp/bkit-start-origin-fMdZV1/issues/101/comments --method POST --input -",
+     ],
    },
    {
-     "askKind": "issue-ambiguous",
+     "askKind": null,
      "code": 0,
-     "issueId": null,
-     "locks": [],
+     "issueId": "101",
+     "locks": [
+       "/tmp/bkit-workflows-MLCRLS/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
      "reply": "#101 is done, use #102",
-     "route": "ask",
-     "writes": [],
+     "route": "go",
+     "writes": [
+       "api repos/tmp/bkit-start-origin-OOtxFi/issues/101/labels --method POST --input -",
+       "api repos/tmp/bkit-start-origin-OOtxFi/issues/101/comments --method POST --input -",
+     ],
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8573:21
    8571|       results.push({ reply, code: r.code, route, askKind, issueId, loc…
    8572|     }
    8573|     expect(results).toEqual(
       |                     ^
    8574|       replies.map((reply) => ({
    8575|         reply,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/11]⎯


 Test Files  1 failed (1)
      Tests  11 failed | 277 passed (288)
   Start at  13:56:28
   Duration  150.79s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-souzk6/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
