Enforced: true
Red: 3
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start stops ship when the prompt names dev or main without branch=" | red | failure: expected [ …(2) ] to deeply equal [ …(2) ] |
| 11 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start ships an existing branch the prompt names without a slash" | red | failure: expected [ { …(5) }, …(2) ] to deeply equal [ { …(5) }, …(2) ] |
| 12 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start asks again when the answer names more than one issue" | passed-accepted | passes; accepted by the tests step: `answeredIssue` in .bkit/core/engine/commands/workflow/workflows.ts:646 already returns no issue for a reply naming more than one, so `readAnswer` asks again |
| 12 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start does not take the issue an answer rules out" | red | failure: expected [ { …(10) }, { …(10) }, { …(10) } ] to deeply equal [ { …(10) }, { …(10) }, { …(10) } ] |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (305 tests | 3 failed) 221271ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 152ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 454ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 93ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 143ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 71ms
     ✓ writes no limits for a workflow with no ask point 70ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 69ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 108ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 137ms
       ✓ a new run in the same chat gets its own session row 112ms
       ✓ names the host with no session field when the host sets no chat-id variable 77ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 106ms
       ✓ workflows start writes a session row with platform unknown when no host is found 105ms
       ✓ a run resumed in another host gets a second session row naming that host 108ms
     ✓ opens the next run after a finished one, and after another workflow's run 94ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 84ms
     ✓ design / plan / build / debug book in the current worktree 87ms
     ✓ refuses when the lock is live, writing no row 901ms
     ✓ the same session gets its own lock back; --lock-held and --token are refused 1403ms
     ✓ rejects an unknown workflow 112ms
     ✓ --branch is refused as an unknown flag (exit 2), taking no lock and making no worktree 119ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 133ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 70ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 70ms
     ✓ an OPEN decision of an earlier run never resurfaces 104ms
     ✓ an OPEN decision mid-build prints its header fields 64ms
     ✓ openDecision carries the Gate header 66ms
     ✓ openDecision carries the Source changed header 68ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 61ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 129ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 65ms
     ✓ openDecision gate is null without the header 66ms
     ✓ openDecision gate ignores a Gate line below the header 71ms
     ✓ reads Test attempt from a tests pause 72ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 221ms
     ✓ handover --post without --question leaves bkit:question unset 118ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 178ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 116ms
     ✓ fail --post drops bkit:question when adding bkit:failed 112ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 415ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 185ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 229ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1092ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 383ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 97ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 163ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 327ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 799ms
     ✓ waiting locates the feature build from main for ship and debug 398ms
     ✓ waiting exits 0 for a completed or failed run 163ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 94ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 279ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 262ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 394ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 96ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 86ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 119ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 82ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 185ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 130ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 205ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 372ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 87ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 192ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 85ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 256ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 127ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 82ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 240ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 219ms
   ✓ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 219ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 231ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 219ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 202ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 166ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 88ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 79ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 655ms
     ✓ --flush with nothing to record commits and pushes nothing 280ms
     ✓ --flush carries the named worktree's logs into the dev commit 696ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 563ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 624ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 611ms
     ✓ closePr titles the PR by the record it carries 602ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11344ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 826ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1034ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 639ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 524ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 506ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 523ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 630ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 843ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10891ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 580ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 605ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 788ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 572ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 537ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 630ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 648ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 655ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 543ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 623ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 569ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 778ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 862ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 962ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 640ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 591ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 828ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 574ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 548ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 161ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 131ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 162ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 150ms
       ✓ --ref, no push → route stop, no message 104ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 122ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 560ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 665ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 565ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 918ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 555ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 498ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 836ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 547ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 586ms
     ✓ abort-mode --push on a feature branch emits localDev null 259ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 599ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 566ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 556ms
     ✓ --push on dev never carries a row whose references name another feature 568ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 578ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1091ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 429ms
     ✓ --push commits in the named worktree, not the checkout it runs from 206ms
     ✓ rejects --push with --flush, and --flush outside ship 47ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 1478ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 42ms
     ✓ exits 12 when there is no versioned draft 52ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 35ms
     ✓ stamps the anchor from the runtime-resolved base commit 52ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 66ms
     ✓ promote copies the plan only 39ms
     ✓ rejects a workflow other than design or plan 36ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 81ms
     ✓ names the branch, not the remote-tracking ref, in each URL 62ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 177ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 111ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 79ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 63ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 279ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 102ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 337ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 142ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 126ms
     ✓ a second run's record does not let this FID's close commit 159ms
     ✓ record is present after workflows close and before the push 317ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 608ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 597ms
       ✓ a run closed by workflow-failed keeps no parked copy 599ms
       ✓ a run closed by workflow-done keeps no parked copy 611ms
       ✓ a FAILED run gets no row 606ms
       ✓ a DONE run gets no row 626ms
     ✓ failed handover from dev removes the record and keeps recorded paths 593ms
   ✓ bkit workflows input (17)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 71ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 60ms
     ✓ a run with no issue holds the prompt alone 68ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 158ms
     ✓ --plan is appended when the file exists and skipped when it does not 103ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 181ms
     ✓ workflows input keeps the text a conversion read 1626ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 198ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 179ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 160ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 156ms
     ✓ a plan that quotes its own input heading keeps its whole section 206ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 182ms
     ✓ a missing prompt file exits 13 65ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 95ms
     ✓ a grill file that was never appended is appended once, after a blank line 70ms
     ✓ a workflow with no grill file writes exactly the sections 72ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 466ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 450ms
     ✓ a debug run in place on dev leaves the localDev report to its push 636ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 443ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 440ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 683ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 294ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 242ms
     ✓ puts each --line after the summary, in flag order 221ms
     ✓ refuses --final-return without --summary-file 51ms
     ✓ --summary prints the file and keeps a copy in --outbox 245ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 232ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 46ms
     ✓ a missing summary file exits 13 before anything is written 38ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 62ms
     ✓ a folder outside the outbox sessions folder is kept 54ms
     ✓ without --session-dir prints no sessionRemoved 56ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 25ms
     ✓ lists ship-failure rows from a run started before their removal 6ms
     ✓ counts an assumed item in an engine file once 13ms
     ✓ summary is FAIL when a plan task is not done 6ms
     ✓ summary is CONCERNS when a deferral was written 7ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 10ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 8ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 10ms
     ✓ summary recommends /bkit-debug on FAIL 19ms
     ✓ summary reports the last attempt 8ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 8ms
     ✓ a design summary carries the organised design's open questions 8ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 8ms
     ✓ ship rolls up choice rows written after a resumed ship run started 6ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 7ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 6ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 82ms
     ✓ a resumed start with another session keeps the run's first link 120ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 92ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 409ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 156ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 280ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 129ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 330ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 94ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 66ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 129ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 102ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 127ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 165ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 73ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 1231ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 961ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 2546ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 969ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 1054ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 795ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 1047ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 3199ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1857ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 3345ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1676ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 6881ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 3537ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 2289ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 1575ms
     ✓ workflows start resumes the open run and prints the step to continue at 1656ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 2519ms
   ✓ bkit workflows start — what the prepared run prints and keeps (15)
     ✓ workflows start sets debug on dev or main to LOCAL without a PR probe 1403ms
     ✓ workflows start takes debug's PR push mode and number from the probe 585ms
     ✓ workflows start prints the open decision of a resumed build 1372ms
     ✓ workflows start checks the language server and books in the prepared worktree 2692ms
     ✓ workflows start exits 3 with its reason outside a repository or without owner/repo 176ms
     ✓ workflows start commits dirty core ledgers before it makes the worktree 2111ms
     ✓ workflows start saves its lock token before the worktree and reuses it after an interruption 1718ms
     ✓ workflows start prints exactly its declared output keys in text and json 7165ms
     ✓ workflows start resumes a second call for every phase workflow without a second run 7013ms
     ✓ workflows start resumes a second call of an issue-less run under its first name and lock 3573ms
     ✓ workflows start keeps an issue-less debug run's name and lock across the --open-pr re-run 652ms
     ✓ workflows start names an issue-less run of its own for another prompt or another session 1834ms
     ✓ workflows start warns about a ship branch named for neither the FID nor the issue 1713ms
     ✓ workflows start warns and ships on when the Actions permissions cannot be read 1573ms
     ✓ workflows start judges a session blocker with no open field by its state 280ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1882ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 638ms
   ✓ bkit workflows start — output contract and failures (9)
     ✓ prints parentFid and parentMonth as "" for a plan with no parent design 763ms
     ✓ tells the owner who holds the lock and since when on a held design start 546ms
     ✓ tells the owner who holds the lock and since when on a held plan start 486ms
     ✓ tells the owner who holds the lock and since when on a held build start 495ms
     ✓ tells the owner who holds the lock and since when on a held debug start 414ms
     ✓ tells the owner who holds the lock and since when on a held ship start 391ms
     ✓ tags a diagnostic line with the verb's prefix once 520ms
     ✓ refuses an invalid --open-pr before it takes the lock 154ms
     ✓ prints no route when the start fails 1277ms
   ✓ bkit workflows start — a refused worktree setup exits with the setup code (2)
     ✓ exits 3, not 7, when the setup refuses a main checkout already on feat/{fid} 420ms
     ✓ exits 3, not 13, while another setup holds the shared checkout 503ms
   ✓ bkit workflows start — answered branches and issue replies (24)
     ✓ workflows start ships the picked branch under its own feature and issue 1085ms
     ✓ workflows start ships the picked branch when the other branch of the issue has a worktree 940ms
     ✓ workflows start takes the feature id from the answered branch when the prompt names a missing feature 1698ms
     ✓ workflows start opens the run of the answered branch, not of the missing one the prompt names 810ms
     ✓ workflows start refuses to ship a named branch when the feature's worktree is on another branch 660ms
     ✓ workflows start reads an option's own text and letter forms as that branch option 5140ms
     ✓ workflows start stops on the full Stop option of the branch question 413ms
     ✓ workflows start ships after a mistyped branch answer is corrected in the same session 1020ms
     ✓ workflows start asks again when a Linear or Jira reply is a bare number 1624ms
     ✓ workflows start takes a corrected issue answer after the first could not be read 846ms
     ✓ workflows start asks again when the issue reply names two issues 703ms
     ✓ workflows start reads no issue from a branch the answer did not pick, whatever its prefix 856ms
     ✓ workflows start takes the name given with the letter of Name another branch 2832ms
     ✓ workflows start reads an option letter in bold 2688ms
     ✓ workflows start reads a new answer after the picked branch belonged to another issue 1015ms
     ✓ workflows start reads a new answer after the worktree setup refused the picked branch 1337ms
     ✓ workflows start drops an unread Linear issue on a new reply that picks none 536ms
     ✓ workflows start drops an unread GitHub issue on a new reply that names two 493ms
     ✓ workflows start reads the linear issue from the picked branch, whatever its prefix 4872ms
     ✓ workflows start reads the jira issue from the picked branch, whatever its prefix 4510ms
     ✓ workflows start reads the github issue from the picked branch, whatever its prefix 4582ms
     ✓ workflows start keeps a valid branch answer across an exit 80 and its re-run 875ms
     ✓ workflows start reads a new answer when an exit 80 came before the other issue's branch was refused 1000ms
     ✓ workflows start reads a new answer when an exit 80 came before the worktree setup refused 1329ms
   ❯ bkit workflows start — branch words and ruled-out issue replies (4)
     × workflows start stops ship when the prompt names dev or main without branch= 1483ms
     × workflows start ships an existing branch the prompt names without a slash 2060ms
     ✓ workflows start asks again when the answer names more than one issue 3898ms
     × workflows start does not take the issue an answer rules out 2351ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — branch words and ruled-out issue replies > workflows start stops ship when the prompt names dev or main without branch=
AssertionError: expected [ …(2) ] to deeply equal [ …(2) ]

- Expected
+ Received

  [
    {
      "code": 0,
-     "locks": [],
-     "message": StringContaining "refusing to ship main",
-     "route": "stop",
+     "locks": [
+       "/tmp/bkit-workflows-bp89iy/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
+     "message": null,
+     "route": "go",
      "shared": "main",
-     "shipBranch": null,
+     "shipBranch": "feat/101-export-csv-report",
    },
    {
      "code": 0,
-     "locks": [],
-     "message": StringContaining "refusing to ship dev",
-     "route": "stop",
+     "locks": [
+       "/tmp/bkit-workflows-xQrUJg/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
+     "message": null,
+     "route": "go",
      "shared": "dev",
-     "shipBranch": null,
+     "shipBranch": "feat/101-export-csv-report",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8875:21
    8873|       results.push({ shared, code: r.code, route, message, shipBranch,…
    8874|     }
    8875|     expect(results).toEqual(
       |                     ^
    8876|       ["main", "dev"].map((shared) => ({
    8877|         shared,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — branch words and ruled-out issue replies > workflows start ships an existing branch the prompt names without a slash
AssertionError: expected [ { …(5) }, …(2) ] to deeply equal [ { …(5) }, …(2) ]

- Expected
+ Received

  [
    {
      "code": 0,
      "issueId": "101",
      "route": "go",
-     "shipBranch": "hotfix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "where": "local and origin",
    },
    {
      "code": 0,
      "issueId": "101",
      "route": "go",
-     "shipBranch": "hotfix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "where": "origin only",
    },
    {
      "code": 0,
      "issueId": "101",
      "route": "go",
-     "shipBranch": "hotfix-login",
+     "shipBranch": "feat/101-export-csv-report",
      "where": "local only",
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8921:21
    8919|       results.push({ where, code: r.code, route, issueId, shipBranch }…
    8920|     }
    8921|     expect(results).toEqual(
       |                     ^
    8922|       held.map(([where]) => ({
    8923|         where,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start — branch words and ruled-out issue replies > workflows start does not take the issue an answer rules out
AssertionError: expected [ { …(10) }, { …(10) }, { …(10) } ] to deeply equal [ { …(10) }, { …(10) }, { …(10) } ]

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
+       "/tmp/bkit-workflows-ZYbzWG/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
      "prompt": "/bkit-plan #101 #102",
-     "question": "**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?
- A) Use #101 — the run works on #101
- B) Use #102 — the run works on #102
- C) Stop — nothing changes; the run can be started again
- Recommended: none — only you know which issue you meant
- Default if unanswered: the run waits for you; the run stops when nobody can be asked
- Reply with a letter per question. \"stop\" ends here; nothing has changed yet, so the run can be started again.",
+     "question": null,
      "reply": "B, not #101",
-     "route": "ask",
-     "saved": undefined,
-     "writes": [],
+     "route": "go",
+     "saved": "101",
+     "writes": [
+       "api repos/tmp/bkit-start-origin-RdqmIV/issues/101/labels --method POST --input -",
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
+       "/tmp/bkit-workflows-kteYrM/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
      "prompt": "/bkit-plan #101 #102",
-     "question": "**Q1 — Issue:** the prompt names more than one issue. Which one did you mean?
- A) Use #101 — the run works on #101
- B) Use #102 — the run works on #102
- C) Stop — nothing changes; the run can be started again
- Recommended: none — only you know which issue you meant
- Default if unanswered: the run waits for you; the run stops when nobody can be asked
- Reply with a letter per question. \"stop\" ends here; nothing has changed yet, so the run can be started again.",
+     "question": null,
      "reply": "not #101",
-     "route": "ask",
-     "saved": undefined,
-     "writes": [],
+     "route": "go",
+     "saved": "101",
+     "writes": [
+       "api repos/tmp/bkit-start-origin-4te5QH/issues/101/labels --method POST --input -",
+     ],
    },
    {
-     "askKind": "issue-reference",
+     "askKind": null,
      "code": 0,
-     "issueId": null,
-     "locks": [],
+     "issueId": "101",
+     "locks": [
+       "/tmp/bkit-workflows-V5TojP/docs/plans/202701/logs/101-export-csv-report/.lock",
+     ],
      "prompt": "/bkit-plan 101",
-     "question": "**Action needed — Issue reference:** name the issue as #N, its key or its URL. Then say \"continue\".",
+     "question": null,
      "reply": "not #101",
-     "route": "ask",
-     "saved": undefined,
-     "writes": [],
+     "route": "go",
+     "saved": "101",
+     "writes": [
+       "api repos/tmp/bkit-start-origin-m1DZK4/issues/101/labels --method POST --input -",
+     ],
    },
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:9034:21
    9032|       });
    9033|     }
    9034|     expect(results).toEqual(expected);
       |                     ^
    9035|   });
    9036| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 302 passed (305)
   Start at  16:50:50
   Duration  222.12s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-SJezTr/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
