Enforced: true
Red: 1
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 4, attempt 2

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks about a branch word after switch, change or set" | red | failure: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) } |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (432 tests | 1 failed) 224328ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 83ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 230ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 44ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 85ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 41ms
     ✓ writes no limits for a workflow with no ask point 41ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 41ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 62ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 84ms
       ✓ a new run in the same chat gets its own session row 69ms
       ✓ names the host with no session field when the host sets no chat-id variable 45ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 61ms
       ✓ workflows start writes a session row with platform unknown when no host is found 64ms
       ✓ a run resumed in another host gets a second session row naming that host 67ms
     ✓ opens the next run after a finished one, and after another workflow's run 55ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 52ms
     ✓ design / plan / build / debug book in the current worktree 56ms
     ✓ refuses when the lock is live, writing no row 570ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 815ms
     ✓ rejects an unknown workflow 66ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 70ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 92ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 44ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 41ms
     ✓ an OPEN decision of an earlier run never resurfaces 60ms
     ✓ an OPEN decision mid-build prints its header fields 40ms
     ✓ openDecision carries the Gate header 38ms
     ✓ openDecision carries the Source changed header 42ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 39ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 77ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 39ms
     ✓ openDecision gate is null without the header 39ms
     ✓ openDecision gate ignores a Gate line below the header 38ms
     ✓ reads Test attempt from a tests pause 38ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 125ms
     ✓ handover --post without --question leaves bkit:question unset 69ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 100ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 61ms
     ✓ fail --post drops bkit:question when adding bkit:failed 66ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 240ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 99ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 131ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 660ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 195ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 49ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 90ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 193ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 465ms
     ✓ waiting locates the feature build from main for ship and debug 214ms
     ✓ waiting exits 0 for a completed or failed run 79ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 49ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 143ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 133ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 211ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 47ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 49ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 63ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 43ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 91ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 66ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 100ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 177ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 49ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 96ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 47ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 142ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 72ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 47ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 125ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 120ms
   ✓ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 113ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 112ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 124ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 118ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 90ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 51ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 47ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 377ms
     ✓ --flush with nothing to record commits and pushes nothing 149ms
     ✓ --flush carries the named worktree's logs into the dev commit 360ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 306ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 349ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 337ms
     ✓ closePr titles the PR by the record it carries 327ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10781ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 548ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 643ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 379ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 337ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 356ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 351ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 413ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 545ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10604ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 376ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 373ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 511ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 372ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 357ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 411ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 425ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 402ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 363ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 399ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 392ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 564ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 578ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 625ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 416ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 396ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 547ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 404ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 395ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 118ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 89ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 109ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 111ms
       ✓ --ref, no push → route stop, no message 68ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 86ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 415ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 450ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 354ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 655ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 358ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 335ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 584ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 376ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 402ms
     ✓ abort-mode --push on a feature branch emits localDev null 173ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 385ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 376ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 375ms
     ✓ --push on dev never carries a row whose references name another feature 372ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 390ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 694ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 281ms
     ✓ --push commits in the named worktree, not the checkout it runs from 133ms
     ✓ rejects --push with --flush, and --flush outside ship 29ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 914ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 27ms
     ✓ exits 12 when there is no versioned draft 24ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 26ms
     ✓ stamps the anchor from the runtime-resolved base commit 34ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 41ms
     ✓ promote copies the plan only 25ms
     ✓ rejects a workflow other than design or plan 21ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 46ms
     ✓ names the branch, not the remote-tracking ref, in each URL 41ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 121ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 60ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 51ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 49ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 195ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 65ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 207ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 81ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 74ms
     ✓ a second run's record does not let this FID's close commit 93ms
     ✓ record is present after workflows close and before the push 202ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 375ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 366ms
       ✓ a run closed by workflow-failed keeps no parked copy 367ms
       ✓ a run closed by workflow-done keeps no parked copy 376ms
       ✓ a FAILED run gets no row 376ms
       ✓ a DONE run gets no row 373ms
     ✓ failed handover from dev removes the record and keeps recorded paths 356ms
   ✓ bkit workflows input (17)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 38ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 40ms
     ✓ a run with no issue holds the prompt alone 39ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 91ms
     ✓ --plan is appended when the file exists and skipped when it does not 53ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 85ms
     ✓ workflows input keeps the text a conversion read 997ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 112ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 113ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 92ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 92ms
     ✓ a plan that quotes its own input heading keeps its whole section 111ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 97ms
     ✓ a missing prompt file exits 13 37ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 54ms
     ✓ a grill file that was never appended is appended once, after a blank line 39ms
     ✓ a workflow with no grill file writes exactly the sections 39ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 278ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 264ms
     ✓ a debug run in place on dev leaves the localDev report to its push 385ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 270ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 260ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 399ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 184ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 142ms
     ✓ puts each --line after the summary, in flag order 145ms
     ✓ refuses --final-return without --summary-file 26ms
     ✓ --summary prints the file and keeps a copy in --outbox 146ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 141ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 26ms
     ✓ a missing summary file exits 13 before anything is written 26ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 36ms
     ✓ a folder outside the outbox sessions folder is kept 34ms
     ✓ without --session-dir prints no sessionRemoved 30ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 15ms
     ✓ lists ship-failure rows from a run started before their removal 4ms
     ✓ counts an assumed item in an engine file once 11ms
     ✓ summary is FAIL when a plan task is not done 4ms
     ✓ summary is CONCERNS when a deferral was written 5ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 6ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 5ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 6ms
     ✓ summary recommends /bkit-debug on FAIL 9ms
     ✓ summary reports the last attempt 4ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 4ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 5ms
     ✓ ship rolls up choice rows written after a resumed ship run started 4ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 4ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 4ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 49ms
     ✓ a resumed start with another session keeps the run's first link 75ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 54ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 248ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 80ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 178ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 81ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 226ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 70ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 45ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 82ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 65ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 80ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 100ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 38ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 851ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 619ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1530ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 599ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 606ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 447ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 616ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 1755ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1127ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2181ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1079ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 3792ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 1871ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1285ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 923ms
     ✓ workflows start resumes the open run and prints the step to continue at 996ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1256ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 754ms
     ✓ workflows start takes debug's PR push mode and number from the probe 344ms
     ✓ workflows start prints the open decision of a resumed build 757ms
     ✓ workflows start checks the language server and books in the prepared worktree 1580ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 91ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 1234ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1069ms
     ✓ workflows start prints exactly its declared output keys in text and json 3998ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 3441ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 1811ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 368ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1001ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 915ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 877ms
     ✓ workflows start judges a session blocker with no open field by its state 134ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1035ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 348ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 358ms
     ✓ tells the owner who holds the lock and since when on a held design start 230ms
     ✓ tells the owner who holds the lock and since when on a held plan start 227ms
     ✓ tells the owner who holds the lock and since when on a held build start 251ms
     ✓ tells the owner who holds the lock and since when on a held debug start 223ms
     ✓ tells the owner who holds the lock and since when on a held ship start 238ms
     ✓ tags a diagnostic line with the verb's prefix once 300ms
     ✓ refuses an invalid --open-pr before it takes the lock 73ms
     ✓ prints no route when the start fails 714ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 245ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 288ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 686ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 558ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 959ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 436ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 442ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 3365ms
     ✓ workflows start stops on the full Stop option of the branch question 277ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 629ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 900ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 538ms
     ✓ workflows start asks again when the issue reply names two issues 404ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 533ms
     ✓ workflows start takes the name given with the letter of Name another branch 1682ms
     ✓ workflows start reads an option letter in bold 1688ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 634ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 825ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 339ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 275ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 3004ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 2907ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 2930ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 602ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 653ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 842ms
   ✓ bkit workflows start — branch words and ruled-out issue replies (4)
     ✓ workflows start stops ship when the prompt names dev or main without branch= 1451ms
     ✓ workflows start ships an existing branch the prompt names without a slash 2091ms
     ✓ workflows start asks again when the answer names more than one issue 2429ms
     ✓ workflows start does not take the issue an answer rules out 606ms
   ✓ bkit workflows start — words that only name the merge target (4)
     ✓ workflows start ships the feature branch for `into main` 481ms
     ✓ workflows start ships the feature branch for `onto dev` 483ms
     ✓ workflows start ships the feature branch for `into the dev branch` 486ms
     ✓ workflows start ships the feature branch for `and merge to main.` 479ms
   ✓ bkit workflows start — key-named branches and the edges of an issue reply (12)
     ✓ workflows start keeps the linear issue of the prompt when a branch has its key as its name 996ms
     ✓ workflows start keeps the jira issue of the prompt when a branch has its key as its name 1031ms
     ✓ workflows start reads a reference followed only by `continue` 2026ms
     ✓ workflows start does not take a reference from inside the word `#101/#102` 224ms
     ✓ workflows start does not take a reference from inside the word `not:#101` 224ms
     ✓ workflows start does not take a reference from inside the word `!#101` 228ms
     ✓ workflows start does not take a reference from inside the word `!ENG-101` 227ms
     ✓ workflows start takes one whole reference in its wrapping and end punctuation 4402ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on linear after a branch answer 519ms
     ✓ workflows start keeps the issue `/bkit-ship issue ENG-101 release-2` names on jira after a branch answer 517ms
     ✓ workflows start keeps the issue `/bkit-ship GitHub issue: 101 release-2` names on github after a branch answer 508ms
     ✓ workflows start keeps the issue `/bkit-ship ENG-101 release-2 fix/ENG-101` names on linear after a branch answer 567ms
   ✓ bkit workflows start — which branch an answer or a ship prompt picks (45)
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 681ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `not feat/101-one` 664ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B feat/101-one` 662ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B) feat/101-one` 672ms
     ✓ workflows start does not take the branch an answer rules out: ship `/bkit-ship #101 feat/101-one feat/101-two` answered `B. Use branch feat/101-one` 677ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `B, not feat/101-one` 536ms
     ✓ workflows start does not take the branch an answer rules out: debug `/bkit-debug #101 feat/101-one feat/101-two` answered `not feat/101-one` 528ms
     ✓ workflows start picks the branch for the answer `branch=feat/101-two` 548ms
     ✓ workflows start picks the branch for the answer `use `feat/101-two`.` 548ms
     ✓ workflows start picks the branch for the answer `Use branch feat/101-two — ship ships feat/101-two` 542ms
     ✓ workflows start picks the branch for the answer `B) Use branch feat/101-two — ship ships feat/101-two` 560ms
     ✓ workflows start ships after the refused answer dev is corrected in the same session 716ms
     ✓ workflows start picks option B of plan `#101 #102` for the answer `B. continue` 464ms
     ✓ workflows start picks option B of ship `#101 feat/101-one feat/101-two` for the answer `B. continue` 564ms
     ✓ workflows start ignores a merge target that is not dev or main: `to staging` 472ms
     ✓ workflows start ignores a merge target that is not dev or main: `into staging` 467ms
     ✓ workflows start ignores a merge target that is not dev or main: `to the `staging` branch` 472ms
     ✓ workflows start ignores a merge target that is not dev or main: `and merge to production` 492ms
     ✓ workflows start ignores a merge target that is not dev or main: `feat/101-export-csv-report to staging` 497ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on linear 419ms
     ✓ workflows start ships the feature branch when the prompt names only the issue key on jira 408ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101 not hotfix-login` 561ms
     ✓ workflows start asks when a branch word stands in a sentence: `#101, fix the docs first` 545ms
     ✓ workflows start ships `hotfix-login.` as the branch hotfix-login 472ms
     ✓ workflows start stops ship on `main.` 299ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue #101` 470ms
     ✓ workflows start ships the branch word next to the GitHub reference `issue: #101` 490ms
     ✓ workflows start ships the branch word next to the GitHub reference `GitHub issue: 101` 495ms
     ✓ workflows start ships the branch word next to the GitHub reference `(GitHub issue: #101),` 496ms
     ✓ workflows start ships the branch word next to the GitHub reference `<id> 101 </id>` 492ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue>101</github_issue>` 476ms
     ✓ workflows start ships the branch word next to the GitHub reference `<github_issue> 101 </github_issue>` 472ms
     ✓ workflows start ships the branch word next to the linear reference `issue ENG-101` 431ms
     ✓ workflows start ships the branch word next to the linear reference `issue: ENG-101` 433ms
     ✓ workflows start ships the branch word next to the linear reference `Linear issue: ENG-101` 438ms
     ✓ workflows start ships the branch word next to the linear reference `<id>ENG-101</id>` 418ms
     ✓ workflows start ships the branch word next to the linear reference `<linear_issue> ENG-101 </linear_issue>` 436ms
     ✓ workflows start ships the branch word next to the jira reference `issue ENG-101` 436ms
     ✓ workflows start ships the branch word next to the jira reference `Jira issue: ENG-101` 431ms
     ✓ workflows start ships the branch word next to the jira reference `<id>ENG-101</id>` 434ms
     ✓ workflows start ships the branch word next to the jira reference `<jira_issue> ENG-101 </jira_issue>` 441ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `GitHub issue: 101 fix the docs first` 219ms
     ✓ workflows start asks when a sentence holds a longer reference or a bare label: `#101 issue hotfix-login` 212ms
     ✓ workflows start asks when a sentence holds a longer linear reference 216ms
     ✓ workflows start asks when a sentence holds a longer jira reference 213ms
   ❯ bkit workflows start — one rule for the branch words of a prompt (10)
     ✓ workflows start ships the picked branch outside the feature of the session's checkout 605ms
     ✓ workflows start ships a branch the prompt names outside the feature of the session's checkout 1334ms
     ✓ workflows start ships a wrapped or punctuated branch name with a slash 3056ms
     ✓ workflows start ignores a merge target with a slash 2393ms
     × workflows start asks about a branch word after switch, change or set 2001ms
     ✓ workflows start ships a branch word next to a merge target 3220ms
     ✓ workflows start ignores a merge target with a slash in its name 2535ms
     ✓ workflows start asks when the prompt rules out a branch with a slash in its name 3050ms
     ✓ workflows start ships a branch with a slash named in quotes or with end punctuation 3678ms
     ✓ workflows start reads origin/ before a branch name as that branch 2517ms
   ✓ bkit workflows start — switch, change and set as nouns (3)
     ✓ workflows start keeps the merge target in `#101 ship the change to dev` 466ms
     ✓ workflows start keeps the merge target in `#101 merge this change to main` 455ms
     ✓ workflows start keeps the merge target in `#101 ship the change set to dev` 471ms
   ✓ bkit workflows start — the words around a merge target (32)
     ✓ workflows start ships the branch `claude/change-login to dev` names 454ms
     ✓ workflows start ships the branch `#101 claude/change-login to dev` names 538ms
     ✓ workflows start ships the branch `#101 claude/switch-db to main` names 561ms
     ✓ workflows start ships the branch `feat/102-set-password to dev` names 477ms
     ✓ workflows start ships the branch `#101 branch=claude/change-login to dev` names 530ms
     ✓ workflows start ships the branch `#101 claude/change-login to staging` names 548ms
     ✓ workflows start ships the branch `#101 change-password to dev` names 543ms
     ✓ workflows start ships the branch `#101 fix/login-(v2)` names 539ms
     ✓ workflows start ships the branch `#101 branch=fix/login-(v2)` names 533ms
     ✓ workflows start ships the branch `#101 claude/done!` names 555ms
     ✓ workflows start reads a merge target after `to` in `#101 https://x.io/change-log to dev` 525ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the CSV change to dev` 534ms
     ✓ workflows start reads a merge target after `to` in `#101 merge the login change to main` 524ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the full set to main` 523ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the config switch to dev` 527ms
     ✓ workflows start reads a merge target after `to` in `#101 ship all change to dev` 528ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge and ship to dev` 539ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge
and ship to dev` 533ms
     ✓ workflows start reads a merge target after `to` in `#101 the login change is approved and goes to dev` 542ms
     ✓ workflows start reads a merge target after `to` in `#101 merge the last change to staging` 549ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the CSV change to release/2.0` 558ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the change-set to release/2.0` 555ms
     ✓ workflows start reads a merge target after `to` in `#101 ship the feature switch to release/2.0` 567ms
     ✓ workflows start reads a merge target after `to` in `#101 set auto-merge and ship to release/2.0` 576ms
     ✓ workflows start asks about the branch in `#101 please switch it over to hotfix-login` 232ms
     ✓ workflows start asks about the branch in `#101 ship this, then change back to hotfix-login` 232ms
     ✓ workflows start asks about the branch in `#101 ship this
set this branch to hotfix-login` 250ms
     ✓ workflows start asks about the branch in `#101 and switch to the hotfix-login` 236ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 and release/2.0` 253ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0 or release/2.0` 256ms
     ✓ workflows start asks about a name joined to a merge target: `#101 into release/1.0, release/2.0` 262ms
     ✓ workflows start asks about a name joined to a merge target: `#101 to release/1.0, and release/2.0` 259ms
   ✓ bkit workflows start — switch, change and set as verbs (21)
     ✓ workflows start ships the branch after the verb in `#101 set branch to claude/fix-login` 551ms
     ✓ workflows start ships the branch after the verb in `#101 change branch to claude/fix-login` 519ms
     ✓ workflows start ships the branch after the verb in `#101 now switch to claude/fix-login` 535ms
     ✓ workflows start ships the branch after the verb in `#101 can you switch to claude/fix-login` 518ms
     ✓ workflows start ships the branch after the verb in `#101 but switch to claude/fix-login` 515ms
     ✓ workflows start ships the branch after the verb in `#101 ship it but change the branch to claude/fix-login` 522ms
     ✓ workflows start ships the branch after the verb in `now switch to claude/fix-login` 458ms
     ✓ workflows start ships the branch after the verb in `#101 switch branches to claude/fix-login` 514ms
     ✓ workflows start ships the branch after the verb in `#101 first switch to claude/fix-login` 526ms
     ✓ workflows start ships the branch after the verb in `#101 change this to claude/fix-login` 569ms
     ✓ workflows start ships the branch after the verb in `#101 set the ship branch to claude/fix-login` 523ms
     ✓ workflows start asks about the branch after the verb in `#101 switch from feat/101-export-csv-report to claude/fix-login` 268ms
     ✓ workflows start asks about the branch after the verb in `#101 set branch to hotfix-login` 244ms
     ✓ workflows start asks about the branch after the verb in `#101 change branch to hotfix-login` 245ms
     ✓ workflows start asks about the branch after the verb in `#101 now switch to hotfix-login` 247ms
     ✓ workflows start asks about the branch after the verb in `#101 can you switch to hotfix-login` 239ms
     ✓ workflows start asks about the branch after the verb in `#101 (switch to hotfix-login)` 242ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 & release/2.0` 236ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 / release/2.0` 250ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 + release/2.0` 244ms
     ✓ workflows start asks about a name added to a merge target: `#101 to release/1.0 plus release/2.0` 238ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — one rule for the branch words of a prompt > workflows start asks about a branch word after switch, change or set
AssertionError: expected { code: +0, route: 'go', …(4) } to deeply equal { code: +0, route: 'ask', …(4) }

- Expected
+ Received

  {
-   "askKind": "branch-select",
+   "askKind": null,
    "code": 0,
-   "locks": [],
-   "route": "ask",
+   "locks": [
+     "/tmp/bkit-workflows-mkMDkd/docs/plans/202701/logs/101-export-csv-report/.lock",
+   ],
+   "route": "go",
    "saved": undefined,
-   "writes": [],
+   "writes": [
+     "api repos/tmp/bkit-start-origin-8KPyvd/issues/101/labels --method POST --input -",
+     "api repos/tmp/bkit-start-origin-8KPyvd/issues/101/comments --method POST --input -",
+   ],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9672:52
    9670|     // A name with a slash asks too after `switch`, `change` or `set`.
    9671|     const slash = await ship("#101 switch to claude/fix-login", [BRANC…
    9672|     expect(outcome(slash.t, slash.s.dir, slash.r)).toEqual(asksBranch);
       |                                                    ^
    9673|     expect(slash.r.json.question).toContain("A) Use branch claude/fix-…
    9674|     expect(slash.r.json.question).toContain(`B) Use branch ${BRANCH}`);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 431 passed (432)
   Start at  04:52:58
   Duration  224.83s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-FNMx1f/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
