Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 3, attempt 1

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 4 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out the handover of a stop that the failed run resumed from" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 5 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out an earlier run's handover that was committed during the failed run" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 6 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover when the failed run has no start row of its own" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

````

> @cbartens/bkit@6.4.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1374-put-failed-run

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (223 tests | 3 failed) 284493ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 435ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1311ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 343ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 549ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 326ms
     ✓ writes no limits for a workflow with no ask point 292ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 327ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 385ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 583ms
       ✓ a new run in the same chat gets its own session row 327ms
       ✓ names the host with no session field when the host sets no chat-id variable 286ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 513ms
       ✓ workflows start writes a session row with platform unknown when no host is found 512ms
       ✓ a run resumed in another host gets a second session row naming that host 770ms
     ✓ opens the next run after a finished one, and after another workflow's run 430ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 464ms
     ✓ design / plan / build / debug book in the current worktree 382ms
     ✓ refuses when the lock is live, writing no row 231ms
     ✓ --lock-held checks the lock is ours 360ms
     ✓ rejects an unknown workflow 140ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 309ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 573ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 297ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 293ms
     ✓ an OPEN decision of an earlier run never resurfaces 357ms
     ✓ an OPEN decision mid-build prints its header fields 277ms
     ✓ openDecision carries the Gate header 286ms
     ✓ openDecision carries the Source changed header 319ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 310ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 565ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 275ms
     ✓ openDecision gate is null without the header 295ms
     ✓ openDecision gate ignores a Gate line below the header 284ms
     ✓ reads Test attempt from a tests pause 296ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 597ms
     ✓ handover --post without --question leaves bkit:question unset 394ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 602ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 390ms
     ✓ fail --post drops bkit:question when adding bkit:failed 468ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1818ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 626ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 842ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 4921ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 1916ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 468ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 939ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 1815ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 4089ms
     ✓ waiting locates the feature build from main for ship and debug 1602ms
     ✓ waiting exits 0 for a completed or failed run 640ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 348ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 1123ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 1134ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1357ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 271ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 290ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 386ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 273ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 532ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 416ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 598ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 1094ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 322ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 645ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 309ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 1011ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 420ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 283ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 903ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 1120ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 1105ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 1178ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 1250ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 1267ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 958ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 510ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 413ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 3099ms
     ✓ --flush with nothing to record commits and pushes nothing 1381ms
     ✓ --flush carries the named worktree's logs into the dev commit 2700ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2289ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2652ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2623ms
     ✓ closePr titles the PR by the record it carries 2339ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16602ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3948ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4969ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3567ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3211ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3140ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 3270ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 3746ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 5038ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15470ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2395ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2318ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4500ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3460ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3334ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3950ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 4175ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3864ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 3212ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2822ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2426ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3704ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3878ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3986ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2492ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2458ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 3689ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2495ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2325ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 769ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 546ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 752ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 680ms
       ✓ --ref, no push → route stop, no message 436ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 557ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1858ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2315ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1886ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 2341ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1880ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1896ms
     ✓ --push on dev never carries a row whose references name another feature 1824ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1819ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 3380ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1796ms
     ✓ --push commits in the named worktree, not the checkout it runs from 980ms
     ✓ rejects --push with --flush, and --flush outside ship 175ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 4846ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 179ms
     ✓ exits 12 when there is no versioned draft 185ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 165ms
     ✓ stamps the anchor from the runtime-resolved base commit 209ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 254ms
     ✓ promote copies the plan only 161ms
     ✓ rejects a workflow other than design or plan 203ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 339ms
     ✓ names the branch, not the remote-tracking ref, in each URL 307ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 831ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 445ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 410ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 357ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1433ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 443ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1207ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 481ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 460ms
     ✓ a second run's record does not let this FID's close commit 557ms
     ✓ record is present after workflows close and before the push 1335ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2280ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2198ms
       ✓ a run closed by workflow-failed keeps no parked copy 2161ms
       ✓ a run closed by workflow-done keeps no parked copy 2098ms
       ✓ a FAILED run gets no row 2186ms
       ✓ a DONE run gets no row 2068ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1981ms
   ❯ bkit workflows input (21)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 247ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 233ms
     ✓ a run with no issue holds the prompt alone 282ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 562ms
     ✓ --plan is appended when the file exists and skipped when it does not 353ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 559ms
     ✓ a missing prompt file exits 13 242ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 390ms
     ✓ a grill file that was never appended is appended once, after a blank line 218ms
     ✓ a workflow with no grill file writes exactly the sections 242ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 750ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 2962ms
     ✓ the next input takes a ship handover that is only on origin/dev 581ms
     ✓ without a handover every input stays the same 1516ms
     ✓ a build started again after a failed build gets the handover start moved aside 1999ms
     ✓ a shallow clone leaves out a handover whose date was cut off 2064ms
     ✓ a shallow clone leaves out a handover only on origin/dev whose date was cut off 798ms
     ✓ a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off 1825ms
     × the next input leaves out the handover of a stop that the failed run resumed from 430ms
     × the next input leaves out an earlier run's handover that was committed during the failed run 499ms
     × the next input leaves out a handover when the failed run has no start row of its own 408ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 969ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 703ms
     ✓ puts each --line after the summary, in flag order 726ms
     ✓ refuses --final-return without --summary-file 178ms
     ✓ --summary prints the file and keeps a copy in --outbox 707ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 703ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 160ms
     ✓ a missing summary file exits 13 before anything is written 174ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 225ms
     ✓ a folder outside the outbox sessions folder is kept 201ms
     ✓ without --session-dir prints no sessionRemoved 206ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 60ms
     ✓ lists ship-failure rows from a run started before their removal 21ms
     ✓ counts an assumed item in an engine file once 43ms
     ✓ summary is FAIL when a plan task is not done 24ms
     ✓ summary is CONCERNS when a deferral was written 22ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 30ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 26ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 24ms
     ✓ summary recommends /bkit-debug on FAIL 47ms
     ✓ summary reports the last attempt 20ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 22ms
     ✓ a design summary carries the organised design's open questions 20ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 18ms
     ✓ ship rolls up choice rows written after a resumed ship run started 20ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 17ms
     ✓ refuses a status file with no run of the workflow, and a missing one 4ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 19ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 337ms
     ✓ a resumed start with another session keeps the run's first link 524ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 399ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1320ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 578ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1146ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 470ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1481ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 424ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 336ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 524ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 409ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 530ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 639ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 273ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > the next input leaves out the handover of a stop that the failed run resumed from
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,5 +2,19 @@

  /bkit-design #12

  please

+ ## Handover — docs/plans/202607/logs/12-export-csv/build-handover.md — last committed 2026-07-01T03:00:00.000Z
+
+ # Handover
+
+ ## What was tried
+
+ - `pnpm build` failed: $& \n stays as typed.
+
+ ## Do not roll back
+
+ ```sh
+ git log -1
+ ```
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5402:36
    5400|
    5401|     // The stop's own text: the run went on after it.
    5402|     expect(await inputAfter(5, 3)).toBe(PROMPT);
       |                                    ^
    5403|     // Written after the run went on: added, before or after the failu…
    5404|     expect(await inputAfter(6, 5)).toBe(`${PROMPT}\n${section("build",…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > the next input leaves out an earlier run's handover that was committed during the failed run
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,5 +2,19 @@

  /bkit-design #12

  please

+ ## Handover — docs/plans/202607/logs/12-export-csv/ship-handover.md — last committed 2026-07-01T06:00:00.000Z
+
+ # Handover
+
+ ## What was tried
+
+ - `pnpm build` failed: $& \n stays as typed.
+
+ ## Do not roll back
+
+ ```sh
+ git log -1
+ ```
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5424:33
    5422|
    5423|     // Written by the first run; the second run only committed it.
    5424|     expect(await inputAfter(3)).toBe(PROMPT);
       |                                 ^
    5425|     // Written and committed in the failed run.
    5426|     expect(await inputAfter(6)).toBe(`${PROMPT}\n${section("ship", com…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > the next input leaves out a handover when the failed run has no start row of its own
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,5 +2,19 @@

  /bkit-design #12

  please

+ ## Handover — docs/plans/202607/logs/12-export-csv/build-handover.md — last committed 2026-07-01T03:00:00.000Z
+
+ # Handover
+
+ ## What was tried
+
+ - `pnpm build` failed: $& \n stays as typed.
+
+ ## Do not roll back
+
+ ```sh
+ git log -1
+ ```
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5433:53
    5431|     write(borrowed, STATUS, jsonl([started("build", 2), done("build", …
    5432|     committedHandover(borrowed, "build", 3);
    5433|     expect((await inputOf(borrowed, "debug")).text).toBe(PROMPT);
       |                                                     ^
    5434|
    5435|     // An earlier failure closes that run's start as a done row does.

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 220 passed (223)
   Start at  01:03:59
   Duration  285.36s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-jy4CKD/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
