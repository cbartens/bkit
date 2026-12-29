Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input holds the failed run's handover word for word under a dated heading" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "the next input takes a ship handover that is only on origin/dev" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "without a handover every input stays the same" | red | failure: expected '' to contain 'cannot read origin/dev' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

````

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (216 tests | 4 failed) 60069ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 95ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 259ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 48ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 93ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 44ms
     ✓ writes no limits for a workflow with no ask point 43ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 42ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 65ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 72ms
       ✓ a new run in the same chat gets its own session row 74ms
       ✓ names the host with no session field when the host sets no chat-id variable 48ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 55ms
       ✓ workflows start writes a session row with platform unknown when no host is found 57ms
       ✓ a run resumed in another host gets a second session row naming that host 59ms
     ✓ opens the next run after a finished one, and after another workflow's run 58ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 51ms
     ✓ design / plan / build / debug book in the current worktree 57ms
     ✓ refuses when the lock is live, writing no row 40ms
     ✓ --lock-held checks the lock is ours 58ms
     ✓ rejects an unknown workflow 26ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 48ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 93ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 48ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 46ms
     ✓ an OPEN decision of an earlier run never resurfaces 64ms
     ✓ an OPEN decision mid-build prints its header fields 47ms
     ✓ openDecision carries the Gate header 42ms
     ✓ openDecision carries the Source changed header 46ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 40ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 88ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 40ms
     ✓ openDecision gate is null without the header 41ms
     ✓ openDecision gate ignores a Gate line below the header 42ms
     ✓ reads Test attempt from a tests pause 43ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 124ms
     ✓ handover --post without --question leaves bkit:question unset 71ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 107ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 63ms
     ✓ fail --post drops bkit:question when adding bkit:failed 73ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 257ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 114ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 146ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 656ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 226ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 56ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 103ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 223ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 523ms
     ✓ waiting locates the feature build from main for ship and debug 254ms
     ✓ waiting exits 0 for a completed or failed run 98ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 61ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 164ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 152ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 238ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 56ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 53ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 77ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 52ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 109ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 73ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 113ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 214ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 55ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 111ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 58ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 162ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 81ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 52ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 145ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 127ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 127ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 133ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 127ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 134ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 98ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 53ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 48ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 321ms
     ✓ --flush with nothing to record commits and pushes nothing 159ms
     ✓ --flush carries the named worktree's logs into the dev commit 311ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 358ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 362ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 361ms
     ✓ closePr titles the PR by the record it carries 376ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10936ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 590ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 598ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 393ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 333ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 362ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 359ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 413ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 549ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10644ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 468ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 460ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 613ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 457ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 459ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 535ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 517ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 486ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 461ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 529ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 499ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 671ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 677ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 700ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 516ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 457ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 647ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 480ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 460ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 135ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 112ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 138ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 132ms
       ✓ --ref, no push → route stop, no message 84ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 103ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 397ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 455ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 378ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 449ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 393ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 393ms
     ✓ --push on dev never carries a row whose references name another feature 384ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 362ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 688ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 332ms
     ✓ --push commits in the named worktree, not the checkout it runs from 172ms
     ✓ rejects --push with --flush, and --flush outside ship 34ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 948ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 36ms
     ✓ exits 12 when there is no versioned draft 29ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 35ms
     ✓ stamps the anchor from the runtime-resolved base commit 46ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 54ms
     ✓ promote copies the plan only 31ms
     ✓ rejects a workflow other than design or plan 27ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 54ms
     ✓ names the branch, not the remote-tracking ref, in each URL 59ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 155ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 70ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 64ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 56ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 218ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 81ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 223ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 98ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 89ms
     ✓ a second run's record does not let this FID's close commit 110ms
     ✓ record is present after workflows close and before the push 221ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 427ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 409ms
       ✓ a run closed by workflow-failed keeps no parked copy 396ms
       ✓ a run closed by workflow-done keeps no parked copy 400ms
       ✓ a FAILED run gets no row 416ms
       ✓ a DONE run gets no row 403ms
     ✓ failed handover from dev removes the record and keeps recorded paths 393ms
   ❯ bkit workflows input (14)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 47ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 54ms
     ✓ a run with no issue holds the prompt alone 45ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 110ms
     ✓ --plan is appended when the file exists and skipped when it does not 65ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 100ms
     ✓ a missing prompt file exits 13 49ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 71ms
     ✓ a grill file that was never appended is appended once, after a blank line 49ms
     ✓ a workflow with no grill file writes exactly the sections 50ms
     × the next input holds the failed run's handover word for word under a dated heading 71ms
     × the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 64ms
     × the next input takes a ship handover that is only on origin/dev 83ms
     × without a handover every input stays the same 51ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 226ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 158ms
     ✓ puts each --line after the summary, in flag order 155ms
     ✓ refuses --final-return without --summary-file 37ms
     ✓ --summary prints the file and keeps a copy in --outbox 158ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 155ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 29ms
     ✓ a missing summary file exits 13 before anything is written 28ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 43ms
     ✓ a folder outside the outbox sessions folder is kept 39ms
     ✓ without --session-dir prints no sessionRemoved 38ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 18ms
     ✓ lists ship-failure rows from a run started before their removal 5ms
     ✓ counts an assumed item in an engine file once 12ms
     ✓ summary is FAIL when a plan task is not done 5ms
     ✓ summary is CONCERNS when a deferral was written 5ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 8ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 7ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 8ms
     ✓ summary recommends /bkit-debug on FAIL 10ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 5ms
     ✓ ship rolls up choice rows written after a resumed ship run started 5ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 2ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 6ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 59ms
     ✓ a resumed start with another session keeps the run's first link 94ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 63ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 273ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 99ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 212ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 92ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 260ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 84ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 54ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 101ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 75ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 91ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 120ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 49ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 4 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > the next input holds the failed run's handover word for word under a dated heading
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,19 +2,5 @@

  /bkit-design #12

  please

- ## Handover — docs/plans/202607/logs/12-export-csv/build-handover.md — last committed 2026-07-01T03:00:00.000Z
-
- # Handover
-
- ## What was tried
-
- - `pnpm build` failed: $& \n stays as typed.
-
- ## Do not roll back
-
- ```sh
- git log -1
- ```
-

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5153:55
    5151|     );
    5152|     committedHandover(afterBuild, "build", 3);
    5153|     expect((await inputOf(afterBuild, "debug")).text).toBe(
       |                                                       ^
    5154|       `${PROMPT}\n${section("build", committed(3))}`,
    5155|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,19 +2,5 @@

  /bkit-design #12

  please

- ## Handover — docs/plans/202607/logs/12-export-csv/build-handover.md — last committed 2026-07-01T02:00:00.000Z
-
- # Handover
-
- ## What was tried
-
- - `pnpm build` failed: $& \n stays as typed.
-
- ## Do not roll back
-
- ```sh
- git log -1
- ```
-

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5177:52
    5175|     write(current, STATUS, jsonl(failedBuild));
    5176|     committedHandover(current, "build", 2);
    5177|     expect((await inputOf(current, "debug")).text).toBe(
       |                                                    ^
    5178|       `${PROMPT}\n${section("build", committed(2))}`,
    5179|     );

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > the next input takes a ship handover that is only on origin/dev
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,19 +2,5 @@

  /bkit-design #12

  please

- ## Handover — docs/plans/202607/logs/12-export-csv/ship-handover.md — last committed 2026-07-01T03:00:00.000Z
-
- # Handover
-
- ## What was tried
-
- - `pnpm build` failed: $& \n stays as typed.
-
- ## Do not roll back
-
- ```sh
- git log -1
- ```
-

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5240:48
    5238|     write(cwd, handoverOf("ship"), "An older ship handover.\n");
    5239|
    5240|     expect((await inputOf(cwd, "debug")).text).toBe(`${PROMPT}\n${sect…
       |                                                ^
    5241|   });
    5242|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/4]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > without a handover every input stays the same
AssertionError: expected '' to contain 'cannot read origin/dev'

- Expected
+ Received

- cannot read origin/dev

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5258:19
    5256|       expect(text).toBe(today);
    5257|       // This repo has no origin/dev ref: the run says so and goes on.
    5258|       expect(err).toContain("cannot read origin/dev");
       |                   ^
    5259|     }
    5260|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/4]⎯


 Test Files  1 failed (1)
      Tests  4 failed | 212 passed (216)
   Start at  23:11:38
   Duration  60.56s (tests 99%)

JUNIT report written to /tmp/bkit-test-report-j3ighQ/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
