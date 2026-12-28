Enforced: true
Red: 5
Accepted: 1
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 14 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "handover --post completes with route stop when status.jsonl contains a malformed line" | red | failure: [bkit-workflows] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-workflows-QwNl3U/docs/plans/202607/logs/12-export-csv/status.jsonl line 3 is not JSON : expected 3 to be +0 // Object.is equality |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting keeps a later headless stop open after an earlier answered owner-pause in the same step" | red | failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |
| 15 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting keeps a lowercase stop owner-answer open instead of treating it as answered" | red | failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |
| 16 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate fails closed on bkit:question when pr-head has no pushed pause record" | passed-accepted | passes; accepted by the tests step: Task 9 in Group 3 already updated `bkit_gate` in `.bkit/templates/.github/workflows/bkit-cloud.yml:556` and `.github/workflows/bkit-cloud.yml` to fail closed with `waiting` whenever `wait_answered != "true"` or `wait_handover` is empty. |
| 17 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop" | red | failure: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop" | red | failure: ship: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) } (3 matching properties omitted from actual) |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 340ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (201 tests | 5 failed) 258714ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 452ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1570ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 359ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 731ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 346ms
     ✓ writes no limits for a workflow with no ask point 375ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 341ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 405ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 717ms
       ✓ a new run in the same chat gets its own session row 398ms
       ✓ names the host with no session field when the host sets no chat-id variable 345ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 597ms
       ✓ workflows start writes a session row with platform unknown when no host is found 570ms
       ✓ a run resumed in another host gets a second session row naming that host 825ms
     ✓ opens the next run after a finished one, and after another workflow's run 417ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 377ms
     ✓ design / plan / build / debug book in the current worktree 406ms
     ✓ refuses when the lock is live, writing no row 273ms
     ✓ --lock-held checks the lock is ours 364ms
     ✓ rejects an unknown workflow 152ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 347ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 682ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 345ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 312ms
     ✓ an OPEN decision of an earlier run never resurfaces 374ms
     ✓ an OPEN decision mid-build prints its header fields 346ms
     ✓ openDecision carries the Gate header 317ms
     ✓ openDecision carries the Source changed header 327ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 325ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 619ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 299ms
     ✓ openDecision gate is null without the header 310ms
     ✓ openDecision gate ignores a Gate line below the header 349ms
     ✓ reads Test attempt from a tests pause 318ms
   ❯ waiting question handovers (8)
     ✓ handover --post --question sets bkit:question and prints label transition 792ms
     ✓ handover --post without --question leaves bkit:question unset 429ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 691ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 422ms
     ✓ fail --post drops bkit:question when adding bkit:failed 510ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1733ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 741ms
     × handover --post completes with route stop when status.jsonl contains a malformed line 444ms
   ❯ unattended workflow waiting (17)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 301ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 588ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 1138ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 2987ms
     ✓ waiting locates the feature build from main for ship and debug 1234ms
     ✓ waiting exits 0 for a completed or failed run 514ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 264ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 849ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 778ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1226ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 253ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 264ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 450ms
     × waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 297ms
     × waiting keeps a lowercase stop owner-answer open instead of treating it as answered 292ms
     × waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 358ms
     × waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 249ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 885ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 967ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1053ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 898ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 687ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 313ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 261ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2086ms
     ✓ --flush with nothing to record commits and pushes nothing 1012ms
     ✓ --flush carries the named worktree's logs into the dev commit 1956ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2414ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2718ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2501ms
     ✓ closePr titles the PR by the record it carries 2516ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15190ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3807ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4203ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2533ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2313ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2640ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2770ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2920ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3746ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14213ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2581ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2969ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3863ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2742ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2676ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3071ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2986ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3085ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2990ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3359ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2998ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4241ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4585ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4231ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2750ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2655ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3950ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2942ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2897ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 907ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 647ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 871ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 856ms
       ✓ --ref, no push → route stop, no message 520ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 884ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2279ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2788ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2363ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2595ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2143ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2273ms
     ✓ --push on dev never carries a row whose references name another feature 2238ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2180ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3750ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1835ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1079ms
     ✓ rejects --push with --flush, and --flush outside ship 190ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 5739ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 242ms
     ✓ exits 12 when there is no versioned draft 209ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 225ms
     ✓ stamps the anchor from the runtime-resolved base commit 328ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 379ms
     ✓ promote copies the plan only 269ms
     ✓ rejects a workflow other than design or plan 254ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 450ms
     ✓ names the branch, not the remote-tracking ref, in each URL 444ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1013ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 478ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 435ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 388ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1884ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 598ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1547ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 618ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 610ms
     ✓ a second run's record does not let this FID's close commit 751ms
     ✓ record is present after workflows close and before the push 1606ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2872ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2804ms
       ✓ a run closed by workflow-failed keeps no parked copy 2671ms
       ✓ a run closed by workflow-done keeps no parked copy 2762ms
       ✓ a FAILED run gets no row 2596ms
       ✓ a DONE run gets no row 2620ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2328ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 305ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 269ms
     ✓ a run with no issue holds the prompt alone 291ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 639ms
     ✓ --plan is appended when the file exists and skipped when it does not 348ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 598ms
     ✓ a missing prompt file exits 13 335ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 406ms
     ✓ a grill file that was never appended is appended once, after a blank line 279ms
     ✓ a workflow with no grill file writes exactly the sections 275ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1108ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 927ms
     ✓ puts each --line after the summary, in flag order 803ms
     ✓ refuses --final-return without --summary-file 186ms
     ✓ --summary prints the file and keeps a copy in --outbox 879ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 792ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 161ms
     ✓ a missing summary file exits 13 before anything is written 233ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 244ms
     ✓ a folder outside the outbox sessions folder is kept 249ms
     ✓ without --session-dir prints no sessionRemoved 219ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 55ms
     ✓ lists ship-failure rows from a run started before their removal 34ms
     ✓ counts an assumed item in an engine file once 51ms
     ✓ summary is FAIL when a plan task is not done 23ms
     ✓ summary is CONCERNS when a deferral was written 21ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 27ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 28ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 32ms
     ✓ summary recommends /bkit-debug on FAIL 48ms
     ✓ summary reports the last attempt 25ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 24ms
     ✓ a design summary carries the organised design's open questions 26ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 23ms
     ✓ ship rolls up choice rows written after a resumed ship run started 24ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 22ms
     ✓ refuses a status file with no run of the workflow, and a missing one 8ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 20ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 365ms
     ✓ a resumed start with another session keeps the run's first link 620ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 444ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1742ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 745ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1498ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 631ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1841ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 541ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 372ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 643ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 578ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 689ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 841ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 327ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > waiting question handovers > handover --post completes with route stop when status.jsonl contains a malformed line
AssertionError: [bkit-workflows] /private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-workflows-QwNl3U/docs/plans/202607/logs/12-export-csv/status.jsonl line 3 is not JSON
: expected 3 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 3

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1058:45
    1056|       failureCase.args.filter((a) => a !== "--question"),
    1057|     );
    1058|     expect(failureRes.code, failureRes.err).toBe(0);
       |                                             ^
    1059|     expect(failureRes.json).toMatchObject({ route: "stop" });
    1060|     expect(failureCase.tracker.comments).toHaveLength(1);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting keeps a later headless stop open after an earlier answered owner-pause in the same step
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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1866:25
    1864|     const result = await inspectWaiting(cwd, "debug", "--check-answere…
    1865|     expect(result.code, result.err).toBe(0);
    1866|     expect(result.json).toMatchObject({
       |                         ^
    1867|       waiting: true,
    1868|       answered: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting keeps a lowercase stop owner-answer open instead of treating it as answered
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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1891:27
    1889|     const debugRes = await inspectWaiting(debugCwd, "debug", "--check-…
    1890|     expect(debugRes.code, debugRes.err).toBe(0);
    1891|     expect(debugRes.json).toMatchObject({
       |                           ^
    1892|       waiting: true,
    1893|       answered: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop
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
    "workflow": "build",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2013:31
    2011|     const ownerVetoRes = await inspectWaiting(ownerVetoCwd, "build", "…
    2012|     expect(ownerVetoRes.code, ownerVetoRes.err).toBe(0);
    2013|     expect(ownerVetoRes.json).toMatchObject({
       |                               ^
    2014|       waiting: true,
    2015|       answered: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop
AssertionError: ship: expected { Object (waiting, answered, ...) } to match object { Object (waiting, answered, ...) }
(3 matching properties omitted from actual)

- Expected
+ Received

  {
-   "answered": false,
+   "answered": true,
    "fid": "12-export-csv",
-   "waiting": true,
+   "waiting": false,
    "workflow": "ship",
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2117:39
    2115|       const replayed = await inspectWaiting(cwd, workflow, "--check-an…
    2116|       expect(replayed.code, replayed.err).toBe(0);
    2117|       expect(replayed.json, workflow).toMatchObject({
       |                                       ^
    2118|         waiting: true,
    2119|         answered: false,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 196 passed (201)
   Start at  21:26:06
   Duration  260.21s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-XVRium/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 391ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ✓ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (79 tests) 313990ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 4093ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 516ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 2631ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 2905ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 2158ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 4337ms
       ✓ label removed gives label-absent, skip and a summary row 4838ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 3988ms
       ✓ jira marker AB2-12 dispatches 2518ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 2465ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 2248ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 4406ms
       ✓ %s fetch output is unreadable reason=output-unparseable 2734ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 556ms
       ✓ feat branch with no marker and no feature row gives no-issue 1501ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 3910ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 2642ms
       ✓ dev subject naming several issues is a no-FID no-op 4025ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 443ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 4366ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 4092ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 7810ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 3094ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 891ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2399ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 4239ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 7793ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 442ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 2254ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 2455ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 2842ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 1503ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 1176ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1160ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1400ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 2457ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 4566ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 3971ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 4934ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 5573ms
       ✓ a branch with no status.jsonl dispatches as before 4366ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 6053ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 7614ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 3320ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 2907ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 3477ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 2355ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 2569ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 3360ms
   ✓ bkit-cloud.yml waiting-question gate and build resume (8)
     ✓ both CI triggers skip an unanswered build and report waiting 13954ms
     ✓ CI success routes ship to the answered build 21810ms
     ✓ CI failure routes debug to the answered build 13192ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 52797ms
     ✓ recent activity permits only a released and answered build to resume 25774ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 9008ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 7404ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 10863ms

 Test Files  1 passed (1)
      Tests  79 passed (79)
   Start at  21:30:29
   Duration  314.73s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-NYfGuB/junit.xml
```
