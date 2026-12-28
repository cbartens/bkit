Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 7, attempt 1

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 24 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2" | red | failure: expected 'Try another verification round?\n\n**…' not to contain 'Try another verification round?' |
| 25 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting detects a post-merge dev debug question handover after handover --post --push --question hands back" | red | failure: expected +0 to be 1 // Object.is equality |
| 26 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak" | red | failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |
| 27 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover" | red | failure: expected { Object (waiting, answered, ...) } to match object { waiting: false, answered: false } (5 matching properties omitted from actual) |
| 28 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "answered debug wait dispatched on green CI succeeds through runs context without exit 8" | red | failure: [bkit-runs] no failed CI run of any workflow at 507fdad32d77dc973f7b6fd0e08c0c5a8f07a4dd on feat/1211-waiting-build : expected 8 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 237ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (208 tests | 4 failed) 144395ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 248ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 895ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 192ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 334ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 184ms
     ✓ writes no limits for a workflow with no ask point 165ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 151ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 180ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 463ms
       ✓ a new run in the same chat gets its own session row 466ms
       ✓ names the host with no session field when the host sets no chat-id variable 332ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 582ms
       ✓ workflows start writes a session row with platform unknown when no host is found 604ms
       ✓ a run resumed in another host gets a second session row naming that host 865ms
     ✓ opens the next run after a finished one, and after another workflow's run 413ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 396ms
     ✓ design / plan / build / debug book in the current worktree 396ms
     ✓ refuses when the lock is live, writing no row 314ms
     ✓ --lock-held checks the lock is ours 472ms
     ✓ rejects an unknown workflow 176ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 392ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 575ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 318ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 301ms
     ✓ an OPEN decision of an earlier run never resurfaces 363ms
     ✓ an OPEN decision mid-build prints its header fields 355ms
     ✓ openDecision carries the Gate header 349ms
     ✓ openDecision carries the Source changed header 345ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 322ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 580ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 306ms
     ✓ openDecision gate is null without the header 252ms
     ✓ openDecision gate ignores a Gate line below the header 175ms
     ✓ reads Test attempt from a tests pause 234ms
   ❯ waiting question handovers (9)
     ✓ handover --post --question sets bkit:question and prints label transition 405ms
     ✓ handover --post without --question leaves bkit:question unset 260ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 433ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 254ms
     ✓ fail --post drops bkit:question when adding bkit:failed 272ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 913ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 286ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 372ms
     × waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1563ms
   ❯ unattended workflow waiting (23)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 118ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 226ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 460ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1158ms
     ✓ waiting locates the feature build from main for ship and debug 558ms
     ✓ waiting exits 0 for a completed or failed run 215ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 126ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 368ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 316ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 506ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 118ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 117ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 176ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 120ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 258ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 309ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 643ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 167ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 349ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 165ms
     × waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 216ms
     × waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 218ms
     × waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 190ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 553ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 567ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 572ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 524ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 332ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 161ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 147ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1176ms
     ✓ --flush with nothing to record commits and pushes nothing 641ms
     ✓ --flush carries the named worktree's logs into the dev commit 982ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1086ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1784ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1494ms
     ✓ closePr titles the PR by the record it carries 1307ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12504ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3981ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3836ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2730ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1844ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1548ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1300ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 1243ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1979ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11700ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1004ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 780ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1087ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 833ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1025ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1369ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1104ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1034ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 988ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1115ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1064ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1707ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1471ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1461ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 865ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 854ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2517ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1270ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1196ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 354ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 265ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 571ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 281ms
       ✓ --ref, no push → route stop, no message 163ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 238ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 783ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 914ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 748ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1015ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 914ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 793ms
     ✓ --push on dev never carries a row whose references name another feature 780ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 733ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1377ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 736ms
     ✓ --push commits in the named worktree, not the checkout it runs from 366ms
     ✓ rejects --push with --flush, and --flush outside ship 65ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2269ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 102ms
     ✓ exits 12 when there is no versioned draft 100ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 105ms
     ✓ stamps the anchor from the runtime-resolved base commit 139ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 167ms
     ✓ promote copies the plan only 110ms
     ✓ rejects a workflow other than design or plan 114ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 216ms
     ✓ names the branch, not the remote-tracking ref, in each URL 209ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 502ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 243ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 205ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 213ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1120ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 451ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 939ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 362ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 334ms
     ✓ a second run's record does not let this FID's close commit 420ms
     ✓ record is present after workflows close and before the push 977ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1765ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1661ms
       ✓ a run closed by workflow-failed keeps no parked copy 1632ms
       ✓ a run closed by workflow-done keeps no parked copy 1651ms
       ✓ a FAILED run gets no row 1451ms
       ✓ a DONE run gets no row 1248ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1359ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 159ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 178ms
     ✓ a run with no issue holds the prompt alone 169ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 389ms
     ✓ --plan is appended when the file exists and skipped when it does not 209ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 377ms
     ✓ a missing prompt file exits 13 159ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 201ms
     ✓ a grill file that was never appended is appended once, after a blank line 149ms
     ✓ a workflow with no grill file writes exactly the sections 228ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 620ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 469ms
     ✓ puts each --line after the summary, in flag order 445ms
     ✓ refuses --final-return without --summary-file 126ms
     ✓ --summary prints the file and keeps a copy in --outbox 538ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 493ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 99ms
     ✓ a missing summary file exits 13 before anything is written 104ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 135ms
     ✓ a folder outside the outbox sessions folder is kept 120ms
     ✓ without --session-dir prints no sessionRemoved 113ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 34ms
     ✓ lists ship-failure rows from a run started before their removal 11ms
     ✓ counts an assumed item in an engine file once 26ms
     ✓ summary is FAIL when a plan task is not done 11ms
     ✓ summary is CONCERNS when a deferral was written 14ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 16ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 15ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 17ms
     ✓ summary recommends /bkit-debug on FAIL 27ms
     ✓ summary reports the last attempt 13ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 14ms
     ✓ a design summary carries the organised design's open questions 14ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 13ms
     ✓ ship rolls up choice rows written after a resumed ship run started 12ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 12ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 13ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 198ms
     ✓ a resumed start with another session keeps the run's first link 306ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 214ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 828ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 412ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 790ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 408ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1075ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 295ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 196ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 348ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 279ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 318ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 375ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 155ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > waiting question handovers > waiting detects a post-merge dev debug question handover after handover --post --push --question hands back
AssertionError: expected +0 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 0

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1139:39
    1137|       `--summary-file=${summary}`,
    1138|     ]);
    1139|     expect(waiting.code, waiting.err).toBe(1);
       |                                       ^
    1140|     expect(waiting.json).toMatchObject({
    1141|       waiting: true,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2
AssertionError: expected 'Try another verification round?\n\n**…' not to contain 'Try another verification round?'

- Expected
+ Received

  Try another verification round?
+
+ **Q2 — Unnamed sensitive file:** Allow editing `.github/workflows/ci.yml`?
+ A) Fix now — allow this edit
+ B) Stop — wait here
+ Recommended: none — owner decision required
+ Default if unanswered: the run waits for you

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2479:47
    2477|     expect(openRes.json).toMatchObject({ waiting: true, answered: fals…
    2478|     expect(String(openRes.json.question)).toContain(blockerQuestion);
    2479|     expect(String(openRes.json.question)).not.toContain(WAIT_QUESTION);
       |                                               ^
    2480|
    2481|     // Once owner answers Q2: loop+hard-blocker pause settles as answe…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak
AssertionError: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "answered": false,
+   "answered": true,
    "fid": "12-export-csv",
-   "waiting": true,
+   "waiting": false,
    "workflow": "debug",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2566:25
    2564|     const mgrRes = await inspectWaiting(cwd, "debug", "--check-answere…
    2565|     expect(mgrRes.code, mgrRes.err).toBe(0);
    2566|     expect(mgrRes.json).toMatchObject({
       |                         ^
    2567|       waiting: true,
    2568|       answered: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover
AssertionError: expected { Object (waiting, answered, ...) } to match object { waiting: false, answered: false }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "answered": false,
+   "answered": true,
    "waiting": false,
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2710:26
    2708|     const liveRes = await inspectWaiting(cwd, "build", "--check-answer…
    2709|     expect(liveRes.code, liveRes.err).toBe(0);
    2710|     expect(liveRes.json).toMatchObject({ waiting: false, answered: fal…
       |                          ^
    2711|   });
    2712| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 204 passed (208)
   Start at  09:02:48
   Duration  145.01s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-BkI311/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 179ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (81 tests | 1 failed) 107290ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 2346ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 205ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 1050ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 1240ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 1043ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 1168ms
       ✓ label removed gives label-absent, skip and a summary row 1371ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 1313ms
       ✓ jira marker AB2-12 dispatches 831ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 827ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 816ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 1348ms
       ✓ %s fetch output is unreadable reason=output-unparseable 1266ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 247ms
       ✓ feat branch with no marker and no feature row gives no-issue 585ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 2210ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 979ms
       ✓ dev subject naming several issues is a no-FID no-op 1068ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 217ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 1220ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 1242ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 2556ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 2786ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 946ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2382ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1989ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 4218ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 251ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 861ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 836ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1474ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 779ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 721ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 894ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 630ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1191ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 1522ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 1580ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 1690ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1661ms
       ✓ a branch with no status.jsonl dispatches as before 2146ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 2941ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 3728ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 2590ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 2356ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 1924ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 1127ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 1322ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 1290ms
   ✓ bkit-cloud.yml Select agent job — routing config source (1)
     ✓ Select agent job dispatches the agent recorded on dev for a feat branch that predates the recording 18ms
   ✓ bkit-cloud.yml gate step — per-job credential detection (21)
     ✓ BKIT_ANTHROPIC_API_KEY alone enables the run 11ms
     ✓ both federation variables, no key, enable the run 10ms
     ✓ only ANTHROPIC_FEDERATION_RULE_ID set: claude job no-ops with a notice naming ANTHROPIC_ORGANIZATION_ID 10ms
     ✓ only ANTHROPIC_ORGANIZATION_ID set: claude job no-ops with a notice naming ANTHROPIC_FEDERATION_RULE_ID 10ms
     ✓ no claude credential: notice names both the secret and the federation variables 10ms
     ✓ BKIT_ANTHROPIC_API_KEY alone sets enabled true 10ms
     ✓ BKIT_OPENCODE_API_KEY alone sets enabled true 10ms
     ✓ BKIT_OPENROUTER_API_KEY alone sets enabled true 11ms
     ✓ BKIT_OLLAMA_API_KEY alone sets enabled true 12ms
     ✓ BKIT_OPENAI_API_KEY alone sets enabled true 10ms
     ✓ enabled is true when any agent BKIT_ secret is set and false when none is 64ms
     ✓ absent bkit.cloud.agent selects no job and the notice names bkit install --auto= 17ms
     ✓ recorded claude with BKIT_ANTHROPIC_API_KEY selects only the claude job 17ms
     ✓ recorded claude with both federation variables and no API key selects the claude job 17ms
     ✓ recorded opencode with BKIT_OPENCODE_API_KEY selects only the opencode job 16ms
     ✓ recorded opencode with BKIT_OPENROUTER_API_KEY selects only the opencode job 17ms
     ✓ recorded opencode with BKIT_OLLAMA_API_KEY selects only the opencode job 17ms
     ✓ recorded codex selects only codex while BKIT_ANTHROPIC_API_KEY is also set 17ms
     ✓ recorded agent without its secret selects no job and names the missing secret 17ms
     ✓ recorded cursor selects no router job 16ms
     ✓ recorded none selects no router job 18ms
   ❯ bkit-cloud.yml waiting-question gate and build resume (10)
     ✓ both CI triggers skip an unanswered build and report waiting 2897ms
     ✓ CI success routes ship to the answered build 4081ms
     ✓ CI failure routes debug to the answered build 2761ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 9778ms
     ✓ recent activity permits only a released and answered build to resume 4866ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 2473ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 2413ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 2306ms
     ✓ bkit_gate routes an answered debug wait on green CI to debug instead of ship 1797ms
     × answered debug wait dispatched on green CI succeeds through runs context without exit 8 2578ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > answered debug wait dispatched on green CI succeeds through runs context without exit 8
AssertionError: [bkit-runs] no failed CI run of any workflow at 507fdad32d77dc973f7b6fd0e08c0c5a8f07a4dd on feat/1211-waiting-build
: expected 8 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 8

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2335:44
    2333|       },
    2334|     );
    2335|     expect(autoCtx.status, autoCtx.stderr).toBe(0);
       |                                            ^
    2336|     const parsedAuto = JSON.parse(autoCtx.stdout) as {
    2337|       phase: string;

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 80 passed (81)
   Start at  09:05:14
   Duration  107.65s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-Lt4TQG/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
