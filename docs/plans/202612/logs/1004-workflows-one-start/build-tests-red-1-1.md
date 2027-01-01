Enforced: true
Red: 25
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes design across go ask and stop with held values and start comment" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes plan across go ask and stop with parent design audits and workstreams" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes build across go ask and stop and exits 14 on open blockers" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be 4 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be 80 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes debug across go ask and stop for branch selection and start modes" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors" | red | failure: expected undefined to match object { route: 'ask', …(1) } |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits uniform held-value keys in text and json across all five workflows" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start prepares the worktree and opens the run for every phase workflow" | red | failure: design: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start releases the lock before the run opens and keeps it with its token after" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be 3 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resumes the open run and prints the step to continue at" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start commits dirty core ledgers before the worktree and pushes nothing" | red | failure: design: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2" | red | failure: design: WORKFLOW_STEPS number 2: expected [ [ 'design-worktree-setup', …(1) ] ] to deeply equal [ [ 'design-prepare-input', …(1) ] ] |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "Step 1 shared clauses in instructions.md cover all five phase workflows without five copies" | red | failure: expected [] to not deeply equal [] |
| 4 | `.bkit/core/engine/audits/workflows/workflow-shape.test.ts` "every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks" | red | failure: design: cd is not after workflows start: expected -1 to be greater than 32027 |
| 4 | `.bkit/core/engine/audits/workflows/question-option-format.test.ts` "workflows start formats every Step 1 ask question and Action needed prompt in the shared shape" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 4 | `.bkit/core/engine/audits/workflows/catalog-parity.test.ts` "every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir" | red | failure: expected [ 'bkit-build/github/claude', …(74) ] to deeply equal [] |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start drives an ask-then-go start opens the run and resumes it in a real git repo" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" | red | failure: [bkit-workflows] unknown flag --prompt-file : expected 2 to be +0 // Object.is equality |
| 5 | `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts` "extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders" | red | failure: expected [ 'build', 'debug', 'design', …(2) ] to deeply equal [] |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (249 tests | 17 failed) 61468ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 83ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 231ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 46ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 79ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 41ms
     ✓ writes no limits for a workflow with no ask point 41ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 37ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 59ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 64ms
       ✓ a new run in the same chat gets its own session row 64ms
       ✓ names the host with no session field when the host sets no chat-id variable 42ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 49ms
       ✓ workflows start writes a session row with platform unknown when no host is found 54ms
       ✓ a run resumed in another host gets a second session row naming that host 56ms
     ✓ opens the next run after a finished one, and after another workflow's run 56ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 50ms
     ✓ design / plan / build / debug book in the current worktree 50ms
     ✓ refuses when the lock is live, writing no row 37ms
     ✓ --lock-held checks the lock is ours 54ms
     ✓ rejects an unknown workflow 22ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 46ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 88ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 41ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 39ms
     ✓ an OPEN decision of an earlier run never resurfaces 58ms
     ✓ an OPEN decision mid-build prints its header fields 39ms
     ✓ openDecision carries the Gate header 39ms
     ✓ openDecision carries the Source changed header 39ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 37ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 76ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 40ms
     ✓ openDecision gate is null without the header 37ms
     ✓ openDecision gate ignores a Gate line below the header 37ms
     ✓ reads Test attempt from a tests pause 37ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 111ms
     ✓ handover --post without --question leaves bkit:question unset 60ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 95ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 60ms
     ✓ fail --post drops bkit:question when adding bkit:failed 69ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 239ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 104ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 133ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 652ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 193ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 52ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 96ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 203ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 462ms
     ✓ waiting locates the feature build from main for ship and debug 220ms
     ✓ waiting exits 0 for a completed or failed run 83ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 48ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 146ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 133ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 217ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 50ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 51ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 67ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 45ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 96ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 64ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 106ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 182ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 52ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 99ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 47ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 147ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 74ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 46ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 120ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 112ms
   ✓ bkit workflows handover (69)
     ✓ --push commits and pushes the record on the feature branch without a handover 114ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 116ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 122ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 123ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 93ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 49ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 45ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 366ms
     ✓ --flush with nothing to record commits and pushes nothing 138ms
     ✓ --flush carries the named worktree's logs into the dev commit 367ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 319ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 350ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 338ms
     ✓ closePr titles the PR by the record it carries 338ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10770ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 532ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 604ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 356ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 295ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 311ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 329ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 373ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 505ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10564ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 363ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 359ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 490ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 356ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 353ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 395ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 376ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 385ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 351ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 396ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 359ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 520ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 523ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 602ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 397ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 361ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 517ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 343ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 356ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 103ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 79ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 97ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 98ms
       ✓ --ref, no push → route stop, no message 61ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 78ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 379ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 418ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 332ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 604ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 320ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 314ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 535ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 346ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 379ms
     ✓ abort-mode --push on a feature branch emits localDev null 167ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 359ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 342ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 326ms
     ✓ --push on dev never carries a row whose references name another feature 340ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 352ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 668ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 285ms
     ✓ --push commits in the named worktree, not the checkout it runs from 127ms
     ✓ rejects --push with --flush, and --flush outside ship 26ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 870ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 25ms
     ✓ exits 12 when there is no versioned draft 24ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 25ms
     ✓ stamps the anchor from the runtime-resolved base commit 34ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 41ms
     ✓ promote copies the plan only 26ms
     ✓ rejects a workflow other than design or plan 21ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 44ms
     ✓ names the branch, not the remote-tracking ref, in each URL 40ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 127ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 62ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 50ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 45ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 182ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 63ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 200ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 76ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 69ms
     ✓ a second run's record does not let this FID's close commit 87ms
     ✓ record is present after workflows close and before the push 185ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 372ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 352ms
       ✓ a run closed by workflow-failed keeps no parked copy 348ms
       ✓ a run closed by workflow-done keeps no parked copy 346ms
       ✓ a FAILED run gets no row 346ms
       ✓ a DONE run gets no row 352ms
     ✓ failed handover from dev removes the record and keeps recorded paths 355ms
   ✓ bkit workflows input (17)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 40ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 40ms
     ✓ a run with no issue holds the prompt alone 37ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 92ms
     ✓ --plan is appended when the file exists and skipped when it does not 53ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 83ms
     ✓ workflows input keeps the text a conversion read 979ms
     ✓ a comment newer than the converted plan keeps the earlier plan text and prints no converted key 111ms
     ✓ the kept plan section holds the plan's own Design and Audit Report headings 107ms
     ✓ a plan converted from the issue alone leaves the input without a plan section 85ms
     ✓ a deleted comment that quotes the plan heading does not come back as the plan section 87ms
     ✓ a plan that quotes its own input heading keeps its whole section 109ms
     ✓ a plan that quotes the plan heading below its criteria loses none of them in the plan check 93ms
     ✓ a missing prompt file exits 13 38ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 53ms
     ✓ a grill file that was never appended is appended once, after a blank line 36ms
     ✓ a workflow with no grill file writes exactly the sections 36ms
   ✓ bkit workflows close --final-return (14)
     ✓ a build close re-observes local dev and adds its line to finalReturn 282ms
     ✓ a debug close re-observes local dev and adds its line to finalReturn 263ms
     ✓ a debug run in place on dev leaves the localDev report to its push 388ms
     ✓ a build close on a feature branch keeps its localDev line beside a left-over dev record 277ms
     ✓ a debug close on a feature branch keeps its localDev line beside a left-over dev record 253ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 393ms
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 183ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 139ms
     ✓ puts each --line after the summary, in flag order 137ms
     ✓ refuses --final-return without --summary-file 25ms
     ✓ --summary prints the file and keeps a copy in --outbox 138ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 131ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 25ms
     ✓ a missing summary file exits 13 before anything is written 26ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 36ms
     ✓ a folder outside the outbox sessions folder is kept 32ms
     ✓ without --session-dir prints no sessionRemoved 29ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 14ms
     ✓ lists ship-failure rows from a run started before their removal 4ms
     ✓ counts an assumed item in an engine file once 10ms
     ✓ summary is FAIL when a plan task is not done 4ms
     ✓ summary is CONCERNS when a deferral was written 4ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 6ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 5ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 6ms
     ✓ summary recommends /bkit-debug on FAIL 8ms
     ✓ summary reports the last attempt 4ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 4ms
     ✓ ship rolls up choice rows written after a resumed ship run started 4ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 4ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 5ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 53ms
     ✓ a resumed start with another session keeps the run's first link 74ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 52ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 244ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 79ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 176ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 82ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 226ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 67ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 45ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 82ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 65ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 79ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 106ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 41ms
   ❯ bkit workflows start from the session prompt: design, plan and build (7)
     × workflows start routes design across go ask and stop with held values and start comment 81ms
     × workflows start routes plan across go ask and stop with parent design audits and workstreams 69ms
     × workflows start routes build across go ask and stop and exits 14 on open blockers 93ms
     × workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 67ms
     × workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 67ms
     × workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 66ms
     × workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 70ms
   ❯ bkit workflows start from the session prompt: debug and ship (5)
     × workflows start routes debug across go ask and stop for branch selection and start modes 66ms
     × workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 66ms
     × workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 80ms
     × workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 85ms
     × workflows start emits uniform held-value keys in text and json across all five workflows 65ms
   ❯ bkit workflows start prepares the worktree and opens the run (5)
     × workflows start prepares the worktree and opens the run for every phase workflow 67ms
     × workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 109ms
     × workflows start releases the lock before the run opens and keeps it with its token after 63ms
     × workflows start resumes the open run and prints the step to continue at 64ms
     × workflows start commits dirty core ledgers before the worktree and pushes nothing 68ms

⎯⎯⎯⎯⎯⎯ Failed Tests 17 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start routes design across go ask and stop with held values and start comment
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7125:31
    7123|
    7124|     const ask = await asking.start("--post");
    7125|     expect(ask.code, ask.err).toBe(0);
       |                               ^
    7126|     expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-amb…
    7127|     for (const part of [

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start routes plan across go ask and stop with parent design audits and workstreams
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7204:31
    7202|     const asking = t.session("plan", "/bkit-plan 101");
    7203|     const ask = await asking.start();
    7204|     expect(ask.code, ask.err).toBe(0);
       |                               ^
    7205|     expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-ref…
    7206|     expect(ask.json.question).toContain("**Action needed — Issue refer…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start routes build across go ask and stop and exits 14 on open blockers
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7239:29
    7237|     t.advanceDev({ "b.txt": "moved\n" });
    7238|     const go = await t.session("build", "/bkit-build #101").start();
    7239|     expect(go.code, go.err).toBe(0);
       |                             ^
    7240|     expect(go.json).toMatchObject({ route: "go", issueId: "101", fid: …
    7241|     expect(go.json.advisories.join("\n")).toMatch(/1 commits behind de…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7288:27
    7286|     const wired = startRepo();
    7287|     const a = await wired.session("design", "/bkit-design add csv expo…
    7288|     expect(a.code, a.err).toBe(0);
       |                           ^
    7289|     expect(a.json).toMatchObject({ route: "go", issueId: "", fid: "add…
    7290|     expect(a.json.noIssueWarning).toEqual(expect.any(String));

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be 4 // Object.is equality

- Expected
+ Received

- 4
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7316:33
    7314|     });
    7315|     const many = await several.session("design", "/bkit-design #101").…
    7316|     expect(many.code, many.err).toBe(4);
       |                                 ^
    7317|     expect(many.json.fids).toEqual(["101-first", "101-second"]);
    7318|     expect(several.locks()).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be 80 // Object.is equality

- Expected
+ Received

- 80
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7346:37
    7344|
    7345|     const unread = await s.start("--post");
    7346|     expect(unread.code, unread.err).toBe(80);
       |                                     ^
    7347|     expect(unread.json).toMatchObject({ mcpStep: "issue-fetch", reason…
    7348|     expect(t.locks()).toEqual([]);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[6/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: design, plan and build > workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7389:29
    7387|     s.write("start-state.json", "{ not json");
    7388|     const go = await s.start("--no-fetch");
    7389|     expect(go.code, go.err).toBe(0);
       |                             ^
    7390|     expect(go.json).toMatchObject({ route: "go", behindDev: null, dive…
    7391|     expect(go.json.advisories.join("\n")).not.toContain("null");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[7/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: debug and ship > workflows start routes debug across go ask and stop for branch selection and start modes
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7414:29
    7412|     const t = startRepo();
    7413|     const go = await t.session("debug", "/bkit-debug #101 [repro]").st…
    7414|     expect(go.code, go.err).toBe(0);
       |                             ^
    7415|     expect(go.json).toMatchObject({
    7416|       route: "go",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[8/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: debug and ship > workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7473:35
    7471|     shared.setGh({ prExit: 4 });
    7472|     const local = await shared.session("debug", "/bkit-debug #101").st…
    7473|     expect(local.code, local.err).toBe(0);
       |                                   ^
    7474|     expect(local.json).toMatchObject({ route: "go", pushMode: "LOCAL",…
    7475|     expect(shared.ghCalls().filter((c) => c.startsWith("pr list"))).to…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[9/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: debug and ship > workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7508:29
    7506|     const s = t.session("ship", "/bkit-ship #101");
    7507|     const go = await s.start("--post");
    7508|     expect(go.code, go.err).toBe(0);
       |                             ^
    7509|     expect(go.json).toMatchObject({
    7510|       route: "go",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[10/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: debug and ship > workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors
AssertionError: expected undefined to match object { route: 'ask', …(1) }

- Expected:
{
  "askKind": "issue-ambiguous",
  "route": "ask",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7564:36
    7562|     const prompt = "/bkit-debug #101 #102 branch=gone [soak]";
    7563|     const s = t.session("debug", prompt);
    7564|     expect((await s.start()).json).toMatchObject({ route: "ask", askKi…
       |                                    ^
    7565|     const second = await s.answer("A");
    7566|     expect(second.code, second.err).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[11/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start from the session prompt: debug and ship > workflows start emits uniform held-value keys in text and json across all five workflows
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7618:35
    7616|       const asJson = prepared(workflow);
    7617|       const json = await asJson.session(workflow, `/bkit-${workflow} #…
    7618|       expect(json.code, json.err).toBe(0);
       |                                   ^
    7619|       expect(json.json.route, workflow).toBe("go");
    7620|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[12/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start prepares the worktree and opens the run > workflows start prepares the worktree and opens the run for every phase workflow
AssertionError: design: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7669:47
    7667|       const { t, wt, mode } = readyFor(workflow);
    7668|       const r = await t.session(workflow, `/bkit-${workflow} #101`).st…
    7669|       expect(r.code, `${workflow}: ${r.err}`).toBe(0);
       |                                               ^
    7670|       expect(r.json, workflow).toMatchObject({
    7671|         route: "go",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[13/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start prepares the worktree and opens the run > workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7719:29
    7717|     );
    7718|     const ok = await ledgers.t.session("build", "/bkit-build #101").st…
    7719|     expect(ok.code, ok.err).toBe(0);
       |                             ^
    7720|     expect(ok.json).toMatchObject({ route: "go", mode: "resumed" });
    7721|     expect(rebaseInProgress(ledgers.gitDir)).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[14/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start prepares the worktree and opens the run > workflows start releases the lock before the run opens and keeps it with its token after
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be 3 // Object.is equality

- Expected
+ Received

- 3
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7738:35
    7736|     write(before.cwd, `.worktrees/${CSV_FID}/stray.txt`, "x\n");
    7737|     const setup = await before.session("design", "/bkit-design #101").…
    7738|     expect(setup.code, setup.err).toBe(3);
       |                                   ^
    7739|     expect(before.locks()).toEqual([]);
    7740|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[15/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start prepares the worktree and opens the run > workflows start resumes the open run and prints the step to continue at
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7777:35
    7775|     const s = t.session("design", "/bkit-design #101");
    7776|     const first = await s.start();
    7777|     expect(first.code, first.err).toBe(0);
       |                                   ^
    7778|     expect(first.json.resume.number).toBe(3);
    7779|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[16/17]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows start prepares the worktree and opens the run > workflows start commits dirty core ledgers before the worktree and pushes nothing
AssertionError: design: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:7832:47
    7830|       fs.appendFileSync(path.join(t.cwd, file), '{"key":"B","ts":2}\n'…
    7831|       const r = await t.session(workflow, `/bkit-${workflow} #101`).st…
    7832|       expect(r.code, `${workflow}: ${r.err}`).toBe(0);
       |                                               ^
    7833|       expect(git(t.cwd, "status", "--porcelain", "--", file), workflow…
    7834|       expect(git(t.cwd, "rev-parse", "dev"), workflow).not.toBe(localD…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[17/17]⎯


 Test Files  1 failed (1)
      Tests  17 failed | 232 passed (249)
   Start at  02:20:50
   Duration  61.93s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-0COnIW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-shape.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-shape.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-shape.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (457 tests | 3 failed) 708ms
   ✓ bkit-build-install-skills maps Skills by Group and build code-writing prompts read Skills to read and log SKILL — read: 3ms
   ✓ build writers re-read briefed skills in each fresh invocation 7ms
   ✓ bkit-build Gate 6 checks group skill mapping and Step 10 Holistic remediate reads build-install-skills.md 1ms
   ✓ holistic remediation reads only the newest brief of each gap group 1ms
   ✓ build writers open only the linked skill files their brief lists 5ms
   ✓ checks installation and group mapping separately at Gate 6 2ms
   ✓ bkit-build-install-skills keeps the full third-party skill quality bar 0ms
   ✓ holistic remediation reads only engine-validated skill paths 0ms
   ✓ Steps 8, 9, 10 and 12 route fix loops through bkit loops next without re-deciding printed values 3ms
   ✓ Steps 8, 9 and 10 each have fewer condition occurrences (26, 19, 27) and condition lines (26, 14, 24) than at 138a8e9e1 2ms
   ✓ Step 10 deletes sub-steps 8-11, HOLISTIC_ATTEMPT resume checks, GATE_VERDICT resume read-backs, and dead Gate rerun overrides 1ms
   ✓ workflow queue handoffs (2)
     ✓ close issues labels lines pass the lifecycle --next value 61ms
     ✓ build Failure Path passes --next-step and Steps 7-14 hold /bkit-debug as NEXT_STEP 2ms
   ✓ challenge round 1 workflow findings (4)
     ✓ build Failure Path re-runs workflows fail without --next-step on exit 6 1ms
     ✓ close next-label writes carry a current label snapshot for the fallback 21ms
     ✓ close next-label snapshots single-quote each label name 21ms
     ✓ every rendered {LABEL_FLAGS} definition passes each label as one single-quoted argument 28ms
   ✓ interrupted reviewers (3)
     ✓ routes a different refused reviewer through its own continuation 2ms
     ✓ indexes interrupted review between Finish and Resume with its three carriers 2ms
     ✓ bounds interrupted reviewer recovery before completion 2ms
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
     ✓ no workflow names the engine decision file or the build reason file, or passes the owner's words in --reason 2ms
     ✓ bkit-build records owner answers with one decisions apply call and routes a resumed pause with no question to decisions check 1ms
     ✓ the steps finish re-ask passes the printed problem 2ms
   ✓ bkit lookup (6)
     ✓ auto resolves the binary once, in Step 1, and holds it as BKIT 0ms
     ✓ design resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ plan resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ build resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ debug resolves the binary once, in Step 1, and holds it as BKIT 1ms
     ✓ ship resolves the binary once, in Step 1, and holds it as BKIT 1ms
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
     ✓ decides attempt, mode, repro and gates with one `status route --prompt-file` 2ms
     ✓ reconstructs nothing in shell or prose 0ms
     ✓ Step 3 reads `[live=off]` from the gates, never from the input file 0ms
   ✓ Step 1 FID check (10)
     ✓ design resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ plan resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ build resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ debug resolves the FID at Step 1 with `fids resolve`, outside every tracker block 1ms
     ✓ ship resolves the FID at Step 1 with `fids resolve`, outside every tracker block 0ms
     ✓ design writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ plan writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ build writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ debug writes the session prompt to a file and reads it with `fids parse` 0ms
     ✓ ship writes the session prompt to a file and reads it with `fids parse` 0ms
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
     ✓ Resume asks every other open pause at Decision Pause step 3 0ms
     ✓ build leaves the red-gate re-run conditions to status resume 1ms
     ✓ bkit-build.md no longer mentions GATE_RERUN 1ms
     ✓ the Resume rule reads gateRerun and rerunFrom from status resume 0ms
   ✓ pre-worktree commit (3)
     ✓ design passes the repo root explicitly 0ms
     ✓ plan passes the repo root explicitly 0ms
     ✓ build passes the repo root explicitly 1ms
   ✓ Failure Path (26)
     ✓ every handover that pushes the record ends the final message with its localDev line 3ms
     ✓ design records the failure through one `workflows fail` call 1ms
     ✓ plan records the failure through one `workflows fail` call 0ms
     ✓ build records the failure through one `workflows fail` call 1ms
     ✓ debug records the failure through one `workflows fail` call 0ms
     ✓ ship records the failure through one `workflows fail` call 1ms
     ✓ every phase workflow Failure Path routes workflows fail exit 8 handoff, --escalate-declined, and exit 17 2ms
     ✓ Failure Path owner escalate allow stops and hands back to manager and workflows fail declares exit 3 2ms
     ✓ design always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ plan always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ build always keeps its record through one `workflows handover --push` in the run's worktree 1ms
     ✓ debug always keeps its record through one `workflows handover --push` in the run's worktree 0ms
     ✓ design follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ plan follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ build follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ debug follows the handover's printed `route` and `message`, never its exit code 1ms
     ✓ ship follows the handover's printed `route` and `message`, never its exit code 0ms
     ✓ bkit-debug.md: the Loop Question's Stop takes the Failure Path's handover route, exit 80 included 1ms
     ✓ bkit-build.md: a held run's Failure Path and Decision Pause never push the feature branch 1ms
     ✓ bkit-build.md: a Failure Path reached before publish is resolved never pushes the feature branch 1ms
     ✓ design removes only files the run created by mistake, never other agents' changes 0ms
     ✓ plan removes only files the run created by mistake, never other agents' changes 0ms
     ✓ build removes only files the run created by mistake, never other agents' changes 0ms
     ✓ debug removes only files the run created by mistake, never other agents' changes 0ms
     ✓ ship flushes through `workflows handover --flush` 0ms
     ✓ build routes exit 5 (lock left in place) on, like exit 0 2ms
   ✓ build (56)
     ✓ Step 13's diagnose agent reads the committed log, not the outbox copy 0ms
     ✓ writes the challenge attempt on every row, counted from the challenge's own rows 0ms
     ✓ Step 11 merges the findings into the plan and routes on the merge 0ms
     ✓ Step 11 records its round on the challenge row and reads it back from status.jsonl 1ms
     ✓ a resumed challenge pause rebuilds CHALLENGE_TASKS from `challenge merge`, not the decision file 0ms
     ✓ the decision row records its route, which `status resume` maps 0ms
     ✓ the last allowed challenge round never runs another 1ms
     ✓ challenge merge exit 23 gets the same one retry as exit 22 0ms
     ✓ an execute cap stop is a handover, never a FAIL attempt 0ms
     ✓ Step 7 sub-step 9 gates handover re-run on TASKS_HANDOVER = true rather than TASKS_VERDICT = HANDOVER 0ms
     ✓ build challenge runs the size gate first 1ms
     ✓ build challenge holds the merge's trend and overflow locations for the Decision Pause 1ms
     ✓ the challenge Decision Pause asks about each task on a stuck or worse trend 1ms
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
     ✓ Step 7 takes the next group's brief and hands execute its path 1ms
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
     ✓ a no-progress round after a red gate pauses with the loop question 1ms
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
     ✓ design: the Resume line calls `status resume` 0ms
     ✓ plan: the Resume line calls `status resume` 0ms
     ✓ build: the Resume line calls `status resume` 0ms
     ✓ debug: the Resume line calls `status resume` 0ms
     ✓ ship: the Resume line calls `status resume` 0ms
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
     ✓ debug hands no agent a raw `git diff` 1ms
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
     ✓ no prompt or workflow states a literal group cap 5ms
     ✓ plan and build hold the caps `repo info` prints 1ms
   ✓ plan (4)
     ✓ plan runs one review round 1ms
     ✓ bkit-plan runs plan-check after every plan-writing step 1ms
     ✓ Fetch Context passes related-issues.md as a derived artifact 0ms
     ✓ carries draft formatting findings through review and update, with a strict final check 1ms
   ✓ design and plan close (10)
     ✓ uses phase-owned related issue paths for every tracker 15ms
     ✓ replaces each phase fallback with one complete fenced result 8ms
     ✓ design lands on dev through `branches land` 0ms
     ✓ plan lands on dev through `branches land` 0ms
     ✓ design reads its related issues through one `issues related` call 0ms
     ✓ plan reads its related issues through one `issues related` call 0ms
     ✓ debug reads its related issues through one `issues related` call 0ms
     ✓ design close names the file that holds the open questions 0ms
     ✓ plan close names the file that holds the open questions 0ms
     ✓ shows the landing's localDev line after FINAL_RETURN 1ms
   ✓ PR fallback (6)
     ✓ auto: every create_pull_request step passes the printed bodyFile 0ms
     ✓ design: every create_pull_request step passes the printed bodyFile 0ms
     ✓ plan: every create_pull_request step passes the printed bodyFile 0ms
     ✓ build: every create_pull_request step passes the printed bodyFile 1ms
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
     ✓ build's Locks header no longer waits on the lock file's age 0ms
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
     ✓ build passes its summary file 1ms
     ✓ debug passes its summary file 0ms
     ✓ ship passes its summary path plus the missing-summary line 0ms
   ✓ issue-less runs (74)
     ✓ design: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ plan: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ build: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 2ms
     ✓ debug: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ ship: every tracker MCP call and bkit issues fence is guarded by ISSUE_ID empty 1ms
     ✓ design: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ plan: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ build: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ debug: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ ship: every issues labels --board fence has a Skip if ISSUE_ID empty line 1ms
     ✓ design: no wired-tracker block STOPs on a missing issue 1ms
     ✓ plan: no wired-tracker block STOPs on a missing issue 0ms
     ✓ build: no wired-tracker block STOPs on a missing issue 0ms
     ✓ debug: no wired-tracker block STOPs on a missing issue 0ms
     ✓ ship: no wired-tracker block STOPs on a missing issue 0ms
     ✓ design: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ plan: fids resolve and steps gate carry --issue in every workflow 1ms
     ✓ build: fids resolve and steps gate carry --issue in every workflow 3ms
     ✓ debug: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ ship: fids resolve and steps gate carry --issue in every workflow 2ms
     ✓ design: the No issue bullet sits in a tracker true block 0ms
     ✓ plan: the No issue bullet sits in a tracker true block 0ms
     ✓ build: the No issue bullet sits in a tracker true block 1ms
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
     ✓ design: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ plan: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ build: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 1ms
     ✓ debug: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship: Step 1 recovers ISSUE_ID from the branch in the true block, with a Route for every exit 0ms
     ✓ ship checks the plan with `fids plans`; build checks it with `tests plan-check` 1ms
     ✓ plan reads the parent design and audit reports from `fids design` 0ms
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
     ✓ plan: tracker gate items name the attempt, never its skip rule 1ms
     ✓ build: tracker gate items name the attempt, never its skip rule 1ms
     ✓ debug: tracker gate items name the attempt, never its skip rule 1ms
     ✓ ship: tracker gate items name the attempt, never its skip rule 1ms
     ✓ design: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ plan: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ build: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ debug: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ ship: every Failure Path comment post sits behind the ISSUE_ID guard 0ms
     ✓ design: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ plan: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ debug: the no-issue warning flag sits outside every issue-only span 3ms
     ✓ ship: the no-issue warning flag sits outside every issue-only span 1ms
     ✓ build 16.9 and debug 11.9 post-push label re-reads skip when ISSUE_ID is empty 2ms
     ✓ build 16.9 and debug 11.9 report a removed bkit:auto and stop nothing 1ms
     ✓ build Step 1 blocker check skips when ISSUE_ID is empty 1ms
     ✓ design Step 11 requires an issue 0ms
     ✓ design Step 11 posts plans 0ms
     ✓ debug Step 1 never probes for a PR on dev or main 0ms
   ✓ workflow routing (5)
     ✓ AGENTS.md sends only a bkit-{command} prompt to router.md 0ms
     ✓ router.md hands back a prompt that only mentions a workflow 0ms
     ✓ router.md reads the issue through bkit verbs, never a tracker MCP tool 0ms
     ✓ router.md names an existing command file for every host and command 1ms
     ✓ phase workflows read the issue themselves, never from AGENTS.md 1ms
   ✓ debug on dev (6)
     ✓ debug passes --base only when it runs in place on dev, outside the no-leak scan 1ms
     ✓ build migration scan and debug off-dev no-leak scan pass --base=origin/dev 1ms
     ✓ debug Steps 9 and 10 push nothing on dev 0ms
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
     ✓ resolves publish through status route 0ms
     ✓ re-derives publish on resume 1ms
     ✓ warns when a non-LOCAL run resolves publish false 0ms
     ✓ skips push, PR and CI on a held close 0ms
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
     ✓ build gaps-fix no-progress blocks run the plan fallback under set -e and avoid exiting the host shell on exit 0 11ms
     ✓ build gaps-fix no-progress blocks route non-0 and non-1 exits to Failure Path before Fixed 0 1ms
   ✓ Owner Answers comment posts (1)
     ✓ plan and design post the Owner Answers comment with the run's status file before the round's commit 1ms
   ✓ rendered workflow header ceiling (1)
     ✓ keeps every rendered workflow header under 20000 characters across trackers and flags an oversized header 28ms
   ✓ challenge reviewer prompts (3)
     ✓ each challenge prompt's Output format task block parses with a Goal mark 4ms
     ✓ the security challenge prompt still checks the rest of the OWASP Top 10 0ms
     ✓ the security challenge prompt still has an Input validation line 0ms
   ✓ challenge trend pause recommendation (1)
     ✓ a challenge trend pause recommends Fix now for every CRITICAL or HIGH task 0ms
   ✓ plan conversion goal sections (1)
     ✓ plan conversion creates every goal section the challenge reviewers judge against 0ms
   ✓ Decision Pause routing and Debug loop questions live in the engine (7)
     ✓ bkit-build Decision Pause delegates routing, grants, and task ticking to decisions route preserving VERIFY_VERDICT and HOLISTIC_VERDICT with no prose route table, second tasks tick, or --source-changed 1ms
     ✓ bkit-build Decision Pause has fewer condition lines than 72 and 76 and DECISION_ROUTES is the sole copy of the route table 2ms
     ✓ bkit-debug Loop Question composes Q1 through decisions counts --loop with LOOP_FIX removed and guarded options 0ms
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
     ✓ holistic integration step applies the partial-diff and lowered-ceiling rules on its ceiling bullet 0ms
     ✓ verify's partial-diff ceiling lookup triggers on partial diff coverage and scopes git diff to scripts/gate/bkit-text-ceiling.json 0ms
   ✓ build challenge shared findings workflow shape (7)
     ✓ bkit-build Step 11 routes validate, bounds second validate to Failure Path, and uses bkit review open on round 2 9ms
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
     ✓ gaps remediate and failure diagnose scope retry rules to repeated items and keep targeted first-attempt handling for new items in mixed rounds 0ms
   ✓ challenge round 2 prompt invariants (group 4) (1)
     ✓ bkit-debug-failure-remediate Step 5 scopes BLOCKED handling per remediation step and advances to the next remediation 1ms
   ✓ plan and design shared findings prompts and workflows (8)
     ✓ plan and design review prompts declare shared confidence, evidence, and list-item shape without adding Failures to design review 2ms
     ✓ plan and design update prompts read the open-findings artifact, skip rejected items with reasons without Verdict FAIL, and surface unsettled CRITICAL items 1ms
     ✓ bkit-plan.md binds RUNTIME_HEADLESS in Step 2, carries round-1 open findings into round 2, bypasses checks on round-2 FAIL, and runs resume-safe validation in Step 6 1ms
     ✓ bkit-design.md binds RUNTIME_HEADLESS in Step 2 and Step 8 records committed design-spike.md checks before validating remaining possible CRITICAL findings 1ms
     ✓ bkit-plan.md and bkit-design.md render plan and design review open and check flows across all five hosts 36ms
     ✓ plan and design review check commands single-quote FINDING_KEY, CHECK_WHY, and CHECK_RUN to prevent shell expansion 1ms
     ✓ plan and design review check commands single-quote EVIDENCE_FILE so a dollar sign in a file name is not expanded 1ms
     ✓ Step 15 wires bkit tests replay, @bkit-build-test-proof untrusted context, single retry, and build-test-proof steps finish 2ms
   ✓ build Decision Pause shows the owner's words beside each recorded answer 1ms
   ✓ build Decision Pause guards the Owner quote and decisions answers echo on an owner answer 1ms
   ✓ manage prompts do not reference an undefined BKIT placeholder in Owner answers 2ms
   ✓ the Claude manage prompt starts CLI workers with a one-hour prompt cache 1ms
   ✓ fix-loop tier raising and trend recording (#1192) (6)
     ✓ shared Step 9 calls counters progress for verify and holistic, dispatches raised gaps-remediate on stuck, and records trend and tier 1ms
     ✓ build.tests Step 13 calls counters progress, dispatches raised diagnose on stuck, keeps remediate normal, and records trend and tier 1ms
     ✓ build.challenge records challenge merge trend on fix group rows and never dispatches a raised agent 1ms
     ✓ debug.fix Loop Question raises and continues when ask is false, Step 6 dispatches raised diagnose on stuck and records trend and tier, and remediate and soak stay unraised 1ms
     ✓ debug Loop Question clears LOOP_RECOMMENDED before decisions counts so non-zero exit fails closed to Stop 0ms
     ✓ debug.fix Loop Question clears LOOP_RECOMMENDED before error fallback and restricts auto-continue to non-limit fix rounds 1ms
   ✓ a planned test that is itself wrong (2)
     ✓ verify sends a wrong planned test back to the tests step 1ms
     ✓ the fixer skips a wrong planned test 0ms
   ✓ accepted conditions at Plan Convert (2)
     ✓ Step 4 compares a converted plan with its input 1ms
     ✓ Step 4 compares an earlier conversion with its input on a resume 1ms
   ❯ Step 1 runs one workflows start (3)
     × every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2 9ms
     × Step 1 shared clauses in instructions.md cover all five phase workflows without five copies 7ms
     × every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks 1ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Step 1 runs one workflows start > every phase workflow starts with bare repo info and one workflows start and keeps no replaced command in Steps 1 and 2
AssertionError: design: WORKFLOW_STEPS number 2: expected [ [ 'design-worktree-setup', …(1) ] ] to deeply equal [ [ 'design-prepare-input', …(1) ] ]

- Expected
+ Received

  [
    [
-     "design-prepare-input",
-     "Prepare Input",
+     "design-worktree-setup",
+     "Worktree Setup",
    ],
  ]

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:6149:9
    6147|         WORKFLOW_STEPS[phase].filter((s) => s.number === 2).map((s) =>…
    6148|         `${phase}: WORKFLOW_STEPS number 2`,
    6149|       ).toEqual([[step, title]]);
       |         ^
    6150|
    6151|       const text = workflow(phase);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Step 1 runs one workflows start > Step 1 shared clauses in instructions.md cover all five phase workflows without five copies
AssertionError: expected [] to not deeply equal []

Compared values have no visual difference.

 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:6199:53
    6197|     const store = fs.readFileSync(path.join(REPO_ROOT, ".bkit/instruct…
    6198|     const shared = startClauses(store);
    6199|     expect(shared.map((clause) => clause.name)).not.toEqual([]);
       |                                                     ^
    6200|     for (const clause of shared) {
    6201|       const forms = clause.texts.map(compileText);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-shape.test.ts > Step 1 runs one workflows start > every phase workflow enters the worktree after workflows start and none-tracker rendering strips wired Step 1 blocks
AssertionError: design: cd is not after workflows start: expected -1 to be greater than 32027
 ❯ .bkit/core/engine/audits/workflows/workflow-shape.test.ts:6225:68
    6223|       const done = text.indexOf('"{BKIT}" steps done');
    6224|       expect(start, `${phase}: no workflows start`).toBeGreaterThan(-1…
    6225|       expect(entered, `${phase}: cd is not after workflows start`).toB…
       |                                                                    ^
    6226|       expect(done, `${phase}: cd is not before the first steps done`).…
    6227|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 454 passed (457)
   Start at  02:21:53
   Duration  1.20s (tests 65%, import 20%, transform 14%, setup 1%)

JUNIT report written to /tmp/bkit-test-report-RI8ZLW/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/question-option-format.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/question-option-format.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/question-option-format.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts (76 tests | 1 failed) 348ms
   ✓ question option format: one layout across the corpus (12)
     ✓ counts the option lines found per directory 122ms
     ✓ the canonical layout letters every option and recommendation 2ms
     ✓ every option line in the workflows letters every entry 6ms
     ✓ every option line in the prompts, the templates and the authoring docs letters every entry 24ms
     ✓ every recommendation line in the workflows names a letter 4ms
     ✓ every recommendation line in the templates and the prompts names a letter 13ms
     ✓ every answer branch after a lettered question accepts the option letter 4ms
     ✓ every answer-routing step maps a lettered reply to its option name 3ms
     ✓ every open-question rule in the prompts names the lettered option form 5ms
     ✓ every open-question rule in the prompts index names the lettered option form 2ms
     ✓ the design review names every part the design prompts require 2ms
     ✓ the plan template letters every option of its Open Questions placeholder 1ms
   ✓ question option format: the rules fire on a synthetic list (10)
     ✓ RED-PROOF: a synthetic `Options: A / B` line fires the option rule 1ms
     ✓ RED-PROOF: a synthetic `Options: Accept / Fix now` line fires the option rule 0ms
     ✓ RED-PROOF: a synthetic letterless `Recommended:` line fires the recommendation rule 0ms
     ✓ RED-PROOF: a letter only inside a trailing parenthesis does not satisfy the recommendation rule 0ms
     ✓ RED-PROOF: a second letterless Recommended: on one line fires 1ms
     ✓ RED-PROOF: an answer branch with no lettered-reply clause in its step fires 0ms
     ✓ RED-PROOF: an owner-confirm step defaulting to --confirm fires 0ms
     ✓ RED-PROOF: a second Options: list on one line still fires the option rule 0ms
     ✓ an option list whose entries span code spans letters every entry 0ms
     ✓ a lettered list of named options passes both rules 0ms
   ✓ question option format: the shared shape in § Human questions (7)
     ✓ the canonical shape puts each option on its own line with its effect 1ms
     ✓ the canonical shape carries a Default if unanswered line from the fixed set 1ms
     ✓ the canonical shape gives a hard blocker Recommended: none 1ms
     ✓ the canonical shape ends a message with the reply line and the one-by-one offer 1ms
     ✓ the canonical shape keeps the plain-English rule for the question, each option and the recommendation's reason 1ms
     ✓ the Question layout bullet points to § Human questions 1ms
     ✓ RED-PROOF: an option line with no effect fires the option-line rule 0ms
   ✓ question option format: the reply-line clauses reach the workflows (3)
     ✓ no workflow carries the retired reply wording 2ms
     ✓ bkit-build: the Decision Pause yes line uses the shared reply wording 1ms
     ✓ every workflow that asks the owner states the question, each option and the recommendation's reason in plain English 1ms
   ✓ question option format: the build Decision Pause in the shared shape (4)
     ✓ bkit-build: every decision item option carries an effect 1ms
     ✓ bkit-build: the pause message shows the default line and Recommended: none 1ms
     ✓ bkit-build: a one-by-one reply asks the questions one at a time 1ms
     ✓ bkit-build: the one-by-one offer follows the asked count 1ms
   ✓ question option format: the debug questions in the shared shape (8)
     ✓ bkit-debug: the loop question gives each option its effect and the recommendation a reason 3ms
     ✓ bkit-debug: the loop question's recommendation reason matches its trigger 1ms
     ✓ bkit-debug: the branch check asks a formatted question 1ms
     ✓ bkit-debug: the CI-run stop asks a formatted question 1ms
     ✓ bkit-debug: the branch check and CI-run question show a Default if unanswered line 1ms
     ✓ bkit-debug: the CI-run question releases the lock only on Stop 1ms
     ✓ bkit-debug: the foreign-path stop shows the Action needed line 1ms
     ✓ bkit-debug: every question message ends with the reply line its point uses 2ms
   ✓ question option format: the ship questions in the shared shape (3)
     ✓ ship reports and defers assumed items without confirm reject or reply instructions 1ms
     ✓ bkit-ship: the merge question gives each option its effect 1ms
     ✓ bkit-ship: every question message ends with the reply line its point uses 1ms
   ✓ question option format: the design questions in the shared shape (9)
     ✓ bkit-design: the grill question gives each option its effect 1ms
     ✓ the Grill's smaller-change question defaults to the issue as written 1ms
     ✓ the Grill's smaller-change question never offers a cut of a safeguard, test or observability part 1ms
     ✓ the Grill records an unanswered question with its Default if unanswered 1ms
     ✓ bkit-design: the draft-scenario question gives each option its effect 1ms
     ✓ bkit-design: every question shows a Default if unanswered line 1ms
     ✓ bkit-design: the grill message ends with the reply line and the one-by-one offer 1ms
     ✓ bkit-design: a one-by-one grill round counts as one grill turn 1ms
     ✓ one-by-one owner questions preserve the options recommendation default and wait on either surface 2ms
   ✓ question option format: tool-first presentation, fallback and overflow rules (2)
     ✓ all owner question points use the available host tool and preserve the plain-text fallback 9ms
     ✓ question rounds split between whole questions and an oversized question keeps all options in text 5ms
   ✓ question option format: the Step 1 issue-and-branch stops in the shared shape (4)
     ✓ every workflow's Step 1 ambiguous-issue stop asks a formatted question 2ms
     ✓ every workflow's Step 1 issue question shows Recommended: none and a Default if unanswered line 2ms
     ✓ every workflow's Step 1 slug and bare-number stops show the Action needed line 2ms
     ✓ the Step 1 issue question re-runs fids parse on the owner's answer file 2ms
   ✓ question option format: open questions one option per line, in plain English (6)
     ✓ the plan template puts each open-question option on its own line 1ms
     ✓ every open-question rule in the prompts asks for one option per line 2ms
     ✓ the design review flags an open question whose options share one line 0ms
     ✓ the prompts index describes one option per line 1ms
     ✓ no workflow, prompt, template or authoring doc carries an inline Options: list 14ms
     ✓ every open-question writer asks for plain English 1ms
   ✓ question option format: recommendations name their deciding step (3)
     ✓ build pause Recommended lines name a step 1ms
     ✓ build design and debug Recommended lines name a step 2ms
     ✓ decision context reaches design and plan readers on every dispatch 2ms
   ✓ question option format: host question-tool matrix in providers.md (2)
     ✓ the provider guide describes question-tool availability and limits on all five hosts 1ms
     ✓ RED-PROOF: a host row missing its limits or unattended behavior fails the provider check 1ms
   ✓ question option format: Decision order and settled questions in writer prompts (2)
     ✓ the shared shape runs open questions through Decision order, and the four writer prompts carry the rule 4ms
     ✓ the design and plan update prompts turn a Settled questions entry into an assumption citing its evidence, and an owner answer overrides it 1ms
   ❯ question option format: the Step 1 questions workflows start prints (1)
     × workflows start formats every Step 1 ask question and Action needed prompt in the shared shape 70ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/question-option-format.test.ts > question option format: the Step 1 questions workflows start prints > workflows start formats every Step 1 ask question and Action needed prompt in the shared shape
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ asked .bkit/core/engine/audits/workflows/question-option-format.test.ts:1504:37
    1502|   async function asked(session: Session, kind: string): Promise<string…
    1503|     const result = await session.start();
    1504|     expect(result.code, result.err).toBe(0);
       |                                     ^
    1505|     expect(result.json).toMatchObject({ route: "ask", askKind: kind });
    1506|     return String(result.json.question);
 ❯ .bkit/core/engine/audits/workflows/question-option-format.test.ts:1527:19

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 75 passed (76)
   Start at  02:21:56
   Duration  795ms (tests 49%, import 26%, transform 22%, setup 2%)

JUNIT report written to /tmp/bkit-test-report-BRB66Z/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/catalog-parity.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/catalog-parity.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/catalog-parity.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (16 tests | 1 failed) 241ms
   ✓ catalog parity — workflows (4)
     ✓ has at least one workflow file (sanity) 1ms
     ✓ every .bkit/workflows/*.md file has a `### `/<name>`` section in workflows.md 1ms
     ✓ no workflow section holds a step table 1ms
     ✓ each workflow section names its workflow file 1ms
   ✓ catalog parity — prompts (2)
     ✓ has at least one prompt file (sanity) 0ms
     ✓ every .bkit/prompts/*.md agent is referenced in the prompts.md catalog 0ms
   ✓ rendered workflow comment contracts (8)
     ✓ preserves interrupted reviewer recovery across host and tracker renders 27ms
     ✓ reuses the complete immutable rendered workflow matrix 1ms
     ✓ renders explicit invocation association at fileless and lifecycle posting sites 21ms
     ✓ renders engine progress authority with verbatim create only agent fallback 15ms
     ✓ renders nonfatal comment fallback friction and attempted delivery gates 17ms
     ✓ every rendered issues comment call carries a workflow-run proof its workflow holds 13ms
     ✓ the audit prompt's issues comment call carries its outbox body file 1ms
     ✓ no rendered Comments clause tells an agent to omit its run proof 8ms
   ✓ #1079 — guide adoption conditions across host and tracker renders (1)
     ✓ all host and tracker renders preserve guide adoption conditions 7ms
   ❯ rendered workflows start posting sites (1)
     × every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir 12ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/catalog-parity.test.ts > rendered workflows start posting sites > every wired phase workflow renders a non-empty workflows start --post call with explicit session-dir
AssertionError: expected [ 'bkit-build/github/claude', …(74) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "bkit-build/github/claude",
+   "bkit-build/github/cursor",
+   "bkit-build/github/codex",
+   "bkit-build/github/antigravity",
+   "bkit-build/github/opencode",
+   "bkit-build/linear/claude",
+   "bkit-build/linear/cursor",
+   "bkit-build/linear/codex",
+   "bkit-build/linear/antigravity",
+   "bkit-build/linear/opencode",
+   "bkit-build/jira/claude",
+   "bkit-build/jira/cursor",
+   "bkit-build/jira/codex",
+   "bkit-build/jira/antigravity",
+   "bkit-build/jira/opencode",
+   "bkit-debug/github/claude",
+   "bkit-debug/github/cursor",
+   "bkit-debug/github/codex",
+   "bkit-debug/github/antigravity",
+   "bkit-debug/github/opencode",
+   "bkit-debug/linear/claude",
+   "bkit-debug/linear/cursor",
+   "bkit-debug/linear/codex",
+   "bkit-debug/linear/antigravity",
+   "bkit-debug/linear/opencode",
+   "bkit-debug/jira/claude",
+   "bkit-debug/jira/cursor",
+   "bkit-debug/jira/codex",
+   "bkit-debug/jira/antigravity",
+   "bkit-debug/jira/opencode",
+   "bkit-design/github/claude",
+   "bkit-design/github/cursor",
+   "bkit-design/github/codex",
+   "bkit-design/github/antigravity",
+   "bkit-design/github/opencode",
+   "bkit-design/linear/claude",
+   "bkit-design/linear/cursor",
+   "bkit-design/linear/codex",
+   "bkit-design/linear/antigravity",
+   "bkit-design/linear/opencode",
+   "bkit-design/jira/claude",
+   "bkit-design/jira/cursor",
+   "bkit-design/jira/codex",
+   "bkit-design/jira/antigravity",
+   "bkit-design/jira/opencode",
+   "bkit-plan/github/claude",
+   "bkit-plan/github/cursor",
+   "bkit-plan/github/codex",
+   "bkit-plan/github/antigravity",
+   "bkit-plan/github/opencode",
+   "bkit-plan/linear/claude",
+   "bkit-plan/linear/cursor",
+   "bkit-plan/linear/codex",
+   "bkit-plan/linear/antigravity",
+   "bkit-plan/linear/opencode",
+   "bkit-plan/jira/claude",
+   "bkit-plan/jira/cursor",
+   "bkit-plan/jira/codex",
+   "bkit-plan/jira/antigravity",
+   "bkit-plan/jira/opencode",
+   "bkit-ship/github/claude",
+   "bkit-ship/github/cursor",
+   "bkit-ship/github/codex",
+   "bkit-ship/github/antigravity",
+   "bkit-ship/github/opencode",
+   "bkit-ship/linear/claude",
+   "bkit-ship/linear/cursor",
+   "bkit-ship/linear/codex",
+   "bkit-ship/linear/antigravity",
+   "bkit-ship/linear/opencode",
+   "bkit-ship/jira/claude",
+   "bkit-ship/jira/cursor",
+   "bkit-ship/jira/codex",
+   "bkit-ship/jira/antigravity",
+   "bkit-ship/jira/opencode",
+ ]

 ❯ .bkit/core/engine/audits/workflows/catalog-parity.test.ts:443:89
    441|     expect(rendered).toHaveLength(5 * 3 * 5);
    442|     const calls = rendered.map(({ body, label }) => ({ label, starts: …
    443|     expect(calls.filter(({ starts }) => starts.length === 0).map(({ la…
       |                                                                                         ^
    444|     for (const { label, starts } of calls) {
    445|       for (const start of starts) expect(start, label).toContain('--se…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 15 passed (16)
   Start at  02:21:58
   Duration  466ms (tests 66%, transform 15%, import 13%, setup 4%, worker 1%)

JUNIT report written to /tmp/bkit-test-report-N06BtP/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (25 tests | 2 failed) 23529ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 190ms
   ✓ workflows summary documentation warnings (3)
     ✓ workflows summary lists unfilled project docs from disk and respects bkit.advisories.ignore 21ms
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 1365ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 1317ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 308ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 2215ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 297ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 2166ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 1212ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 1413ms
   ✓ workflows start (5)
     ✓ a new build run moves the earlier run's build files into build-run-1 364ms
     ✓ a resumed build run moves nothing 697ms
     ✓ a third run moves run 2's files into build-run-2 372ms
     ✓ a name clash in build-run-n fails the start and moves nothing 354ms
     ✓ context brief --next returns group 1 after the move 672ms
   ✓ plan ask settings real-CLI integration (8)
     ✓ plan max preserves legacy and ask-only frozen booleans 1211ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 608ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 906ms
     ✓ malformed plan ask advisory prints ask-only default and ignores retired limit 14ms
     ✓ valid plan ask with invalid retired limit emits no finding 13ms
     ✓ plan counters read new old-run and old-package ask values 1539ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 1837ms
     ✓ owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits 3999ms
   ❯ bkit workflows start through the built CLI (2)
     × workflows start drives an ask-then-go start opens the run and resumes it in a real git repo 216ms
     × workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held 221ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > bkit workflows start through the built CLI > workflows start drives an ask-then-go start opens the run and resumes it in a real git repo
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1761:31
    1759|
    1760|     const ask = built(t.cwd, s.argv());
    1761|     expect(ask.code, ask.err).toBe(0);
       |                               ^
    1762|     expect(ask.json).toMatchObject({ route: "ask", askKind: "issue-amb…
    1763|     expect(ask.json.question).toContain("**Q1 — Issue:**");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > bkit workflows start through the built CLI > workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held
AssertionError: [bkit-workflows] unknown flag --prompt-file
: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1793:39
    1791|     const beforeShip = gitState(onDev.cwd);
    1792|     const refused = built(onDev.cwd, shipping.argv());
    1793|     expect(refused.code, refused.err).toBe(0);
       |                                       ^
    1794|     expect(refused.json.route).toBe("stop");
    1795|     expect(refused.json.message).toBeTruthy();

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 23 passed (25)
   Start at  02:22:00
   Duration  23.95s (tests 99%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-1RNLiF/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts (53 tests | 1 failed | 5 skipped) 5103ms
   ✓ Resolve FID — issue lookup reuses only that issue's feature (36)
     ✓ every phase workflow carries the lookup 2ms
     ✓ bkit-build.md: names issue 68's feature, not 680's or a locked one 177ms
     ✓ bkit-debug.md: names issue 68's feature, not 680's or a locked one 164ms
     ✓ bkit-design.md: names issue 68's feature, not 680's or a locked one 162ms
     ✓ bkit-plan.md: names issue 68's feature, not 680's or a locked one 165ms
     ✓ bkit-ship.md: names issue 68's feature, not 680's or a locked one 175ms
     ✓ bkit-build.md: matches a Linear-style issue ID case-insensitively 166ms
     ✓ bkit-debug.md: matches a Linear-style issue ID case-insensitively 169ms
     ✓ bkit-design.md: matches a Linear-style issue ID case-insensitively 173ms
     ✓ bkit-plan.md: matches a Linear-style issue ID case-insensitively 168ms
     ✓ bkit-ship.md: matches a Linear-style issue ID case-insensitively 165ms
     ✓ bkit-build.md: matches a Jira-style issue key case-insensitively 166ms
     ✓ bkit-debug.md: matches a Jira-style issue key case-insensitively 168ms
     ✓ bkit-design.md: matches a Jira-style issue key case-insensitively 170ms
     ✓ bkit-plan.md: matches a Jira-style issue key case-insensitively 170ms
     ✓ bkit-ship.md: matches a Jira-style issue key case-insensitively 165ms
     ✓ bkit-build.md: lists both features when one issue has two (exit 4) 168ms
     ✓ bkit-debug.md: lists both features when one issue has two (exit 4) 174ms
     ✓ bkit-design.md: lists both features when one issue has two (exit 4) 163ms
     ✓ bkit-plan.md: lists both features when one issue has two (exit 4) 164ms
     ✓ bkit-ship.md: lists both features when one issue has two (exit 4) 161ms
     ✓ bkit-build.md: mints from the title for an issue with no logs 168ms
     ✓ bkit-debug.md: mints from the title for an issue with no logs 167ms
     ✓ bkit-design.md: mints from the title for an issue with no logs 166ms
     ✓ bkit-plan.md: mints from the title for an issue with no logs 171ms
     ✓ bkit-ship.md: mints from the title for an issue with no logs 169ms
     ✓ bkit-build.md: mints when docs/plans does not exist 172ms
     ✓ bkit-debug.md: mints when docs/plans does not exist 174ms
     ✓ bkit-design.md: mints when docs/plans does not exist 170ms
     ✓ bkit-plan.md: mints when docs/plans does not exist 170ms
     ✓ bkit-ship.md: mints when docs/plans does not exist 174ms
     ↓ bkit-build.md: runs the same under zsh
     ↓ bkit-debug.md: runs the same under zsh
     ↓ bkit-design.md: runs the same under zsh
     ↓ bkit-plan.md: runs the same under zsh
     ↓ bkit-ship.md: runs the same under zsh
   ✓ every phase takes its feature lock through bkit locks acquire (5)
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 0ms
     ✓ bkit-design.md 1ms
     ✓ bkit-plan.md 0ms
     ✓ bkit-ship.md 1ms
   ✓ a start refused by a live lock stops without the Failure Path (5)
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 1ms
     ✓ bkit-design.md 1ms
     ✓ bkit-plan.md 1ms
     ✓ bkit-ship.md 1ms
   ✓ no workflow guesses FID from a leftover lock or the newest bucket (6)
     ✓ bkit-auto.md 0ms
     ✓ bkit-build.md 1ms
     ✓ bkit-debug.md 1ms
     ✓ bkit-design.md 0ms
     ✓ bkit-plan.md 0ms
     ✓ bkit-ship.md 1ms
   ❯ Step 1 workflows start, run as each workflow writes it (1)
     × extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders 16ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts > Step 1 workflows start, run as each workflow writes it > extracted Step 1 workflows start lines resolve issue FIDs acquire locks and stop on live holders
AssertionError: expected [ 'build', 'debug', 'design', …(2) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "build",
+   "debug",
+   "design",
+   "plan",
+   "ship",
+ ]

 ❯ .bkit/core/engine/audits/workflows/workflow-lock-snippet.integration.test.ts:318:68
    316|
    317|   it("extracted Step 1 workflows start lines resolve issue FIDs acquir…
    318|     expect(PHASE_NAMES.filter((phase) => startLine(phase) === "")).toE…
       |                                                                    ^
    319|     for (const phase of PHASE_NAMES) check(phase);
    320|   }, 300_000);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 47 passed | 5 skipped (53)
   Start at  02:22:25
   Duration  5.52s (tests 94%, import 3%, transform 2%)

JUNIT report written to /tmp/bkit-test-report-Ld6Lpv/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
