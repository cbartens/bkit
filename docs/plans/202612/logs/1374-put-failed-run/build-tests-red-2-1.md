Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 2, attempt 1

Plan: `docs/plans/202612/1374-put-failed-run-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a shallow clone leaves out a handover whose date was cut off" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a shallow clone leaves out a handover only on origin/dev whose date was cut off" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off" | red | failure: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality |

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

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (220 tests | 3 failed) 264292ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 317ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1219ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 214ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 372ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 203ms
     ✓ writes no limits for a workflow with no ask point 179ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 181ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 171ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 411ms
       ✓ a new run in the same chat gets its own session row 139ms
       ✓ names the host with no session field when the host sets no chat-id variable 117ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 335ms
       ✓ workflows start writes a session row with platform unknown when no host is found 347ms
       ✓ a run resumed in another host gets a second session row naming that host 644ms
     ✓ opens the next run after a finished one, and after another workflow's run 135ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 119ms
     ✓ design / plan / build / debug book in the current worktree 117ms
     ✓ refuses when the lock is live, writing no row 74ms
     ✓ --lock-held checks the lock is ours 126ms
     ✓ rejects an unknown workflow 48ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 112ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 193ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 205ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 219ms
     ✓ an OPEN decision of an earlier run never resurfaces 240ms
     ✓ an OPEN decision mid-build prints its header fields 210ms
     ✓ openDecision carries the Gate header 207ms
     ✓ openDecision carries the Source changed header 206ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 189ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 414ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 200ms
     ✓ openDecision gate is null without the header 190ms
     ✓ openDecision gate ignores a Gate line below the header 174ms
     ✓ reads Test attempt from a tests pause 167ms
   ✓ waiting question handovers (10)
     ✓ handover --post --question sets bkit:question and prints label transition 328ms
     ✓ handover --post without --question leaves bkit:question unset 176ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 247ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 189ms
     ✓ fail --post drops bkit:question when adding bkit:failed 226ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 951ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 416ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 594ms
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 1964ms
     ✓ handover --post --push --question reports push failure when pushing the handover receipt commit is rejected 774ms
   ✓ unattended workflow waiting (26)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 90ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 181ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 393ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 1043ms
     ✓ waiting locates the feature build from main for ship and debug 1412ms
     ✓ waiting exits 0 for a completed or failed run 766ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 251ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 575ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 422ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 523ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 107ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 118ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 232ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 133ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 232ms
     ✓ waiting ignores broken symlinks and regular files in .worktrees while discovering sibling worktrees 153ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 213ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 413ms
     ✓ waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 103ms
     ✓ waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 219ms
     ✓ waiting scrubs secrets and credential shapes from question output and summary file 108ms
     ✓ waiting marks a loop-plus-hard-blocker pause answered when worker applied Q1 Decide and the owner answered Q2 306ms
     ✓ waiting rejects manager owner-answer on a debug Step 8 soak sensitive-file handover after Switch to soak 152ms
     ✓ waiting does not treat a live-session Step 4 owner-pause with a stale Pause 1 build-handover.md as a released handover 126ms
     ✓ waiting keeps debug Step 8 sensitive-file handover owner-only after Switch to soak 385ms
     ✓ waiting detects and resumes question-handover pauses when the handover markdown file is absent 399ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 435ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 528ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 463ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 401ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 250ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 112ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 96ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 697ms
     ✓ --flush with nothing to record commits and pushes nothing 344ms
     ✓ --flush carries the named worktree's logs into the dev commit 639ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 869ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1336ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1128ms
     ✓ closePr titles the PR by the record it carries 1125ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12598ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2449ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3524ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2250ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3121ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3079ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 5839ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 6280ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 8055ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 16988ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2229ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2093ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2751ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2052ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2401ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2399ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2102ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2150ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1985ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2069ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2038ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2716ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2724ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3635ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3892ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3523ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5498ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 4303ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 4237ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 1339ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 1116ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1384ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 1117ms
       ✓ --ref, no push → route stop, no message 630ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 799ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 3135ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 3443ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 3156ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3677ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2775ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 3135ms
     ✓ --push on dev never carries a row whose references name another feature 3107ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2674ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 5090ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2550ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1308ms
     ✓ rejects --push with --flush, and --flush outside ship 248ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 7554ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 255ms
     ✓ exits 12 when there is no versioned draft 269ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 232ms
     ✓ stamps the anchor from the runtime-resolved base commit 307ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 359ms
     ✓ promote copies the plan only 279ms
     ✓ rejects a workflow other than design or plan 205ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 436ms
     ✓ names the branch, not the remote-tracking ref, in each URL 395ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1190ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 656ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 693ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 470ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2288ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 746ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 2209ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 879ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 891ms
     ✓ a second run's record does not let this FID's close commit 1244ms
     ✓ record is present after workflows close and before the push 2541ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3988ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 4058ms
       ✓ a run closed by workflow-failed keeps no parked copy 3139ms
       ✓ a run closed by workflow-done keeps no parked copy 2960ms
       ✓ a FAILED run gets no row 2644ms
       ✓ a DONE run gets no row 2117ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1933ms
   ❯ bkit workflows input (18)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 202ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 203ms
     ✓ a run with no issue holds the prompt alone 205ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 455ms
     ✓ --plan is appended when the file exists and skipped when it does not 280ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 452ms
     ✓ a missing prompt file exits 13 186ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 268ms
     ✓ a grill file that was never appended is appended once, after a blank line 194ms
     ✓ a workflow with no grill file writes exactly the sections 196ms
     ✓ the next input holds the failed run's handover word for word under a dated heading 585ms
     ✓ the next input leaves out a handover after a done run and one older than the failed run, and keeps a current one 2596ms
     ✓ the next input takes a ship handover that is only on origin/dev 677ms
     ✓ without a handover every input stays the same 2161ms
     ✓ a build started again after a failed build gets the handover start moved aside 2617ms
     × a shallow clone leaves out a handover whose date was cut off 917ms
     × a shallow clone leaves out a handover only on origin/dev whose date was cut off 908ms
     × a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off 1169ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 927ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 516ms
     ✓ puts each --line after the summary, in flag order 509ms
     ✓ refuses --final-return without --summary-file 108ms
     ✓ --summary prints the file and keeps a copy in --outbox 517ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 520ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 120ms
     ✓ a missing summary file exits 13 before anything is written 128ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 195ms
     ✓ a folder outside the outbox sessions folder is kept 174ms
     ✓ without --session-dir prints no sessionRemoved 180ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 65ms
     ✓ lists ship-failure rows from a run started before their removal 18ms
     ✓ counts an assumed item in an engine file once 41ms
     ✓ summary is FAIL when a plan task is not done 21ms
     ✓ summary is CONCERNS when a deferral was written 23ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 28ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 26ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 23ms
     ✓ summary recommends /bkit-debug on FAIL 42ms
     ✓ summary reports the last attempt 21ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 25ms
     ✓ a design summary carries the organised design's open questions 24ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 27ms
     ✓ ship rolls up choice rows written after a resumed ship run started 22ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 18ms
     ✓ refuses a status file with no run of the workflow, and a missing one 5ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 18ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 294ms
     ✓ a resumed start with another session keeps the run's first link 452ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 411ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1362ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 571ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1364ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 474ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1402ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 428ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 306ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 448ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 420ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 454ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 700ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 244ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > a shallow clone leaves out a handover whose date was cut off
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,5 +2,19 @@

  /bkit-design #12

  please

+ ## Handover — docs/plans/202607/logs/12-export-csv/build-handover.md — last committed 2026-07-01T08:00:00.000Z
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

 ❯ leftOutAsUndated .bkit/core/engine/commands/workflow/workflows.test.ts:5337:18
    5335|   const leftOutAsUndated = async (cwd: string) => {
    5336|     const { text, err } = await inputOf(cwd, "debug");
    5337|     expect(text).toBe(PROMPT);
       |                  ^
    5338|     expect(unshallowLines(err)).toHaveLength(1);
    5339|     expect(unshallowLines(err)[0]).toContain("build-handover.md");
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5344:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > a shallow clone leaves out a handover only on origin/dev whose date was cut off
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,5 +2,19 @@

  /bkit-design #12

  please

+ ## Handover — docs/plans/202607/logs/12-export-csv/build-handover.md — last committed 2026-07-01T08:00:00.000Z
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

 ❯ leftOutAsUndated .bkit/core/engine/commands/workflow/workflows.test.ts:5337:18
    5335|   const leftOutAsUndated = async (cwd: string) => {
    5336|     const { text, err } = await inputOf(cwd, "debug");
    5337|     expect(text).toBe(PROMPT);
       |                  ^
    5338|     expect(unshallowLines(err)).toHaveLength(1);
    5339|     expect(unshallowLines(err)[0]).toContain("build-handover.md");
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5363:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows input > a shallow clone leaves out a handover moved to build-run-{n} whose date was cut off
AssertionError: expected '## Session Prompt — this run\'s, newe…' to be '## Session Prompt — this run\'s, newe…' // Object.is equality

- Expected
+ Received

@@ -2,5 +2,19 @@

  /bkit-design #12

  please

+ ## Handover — docs/plans/202607/logs/12-export-csv/build-run-2/build-handover.md — last committed 2026-07-01T08:00:00.000Z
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

 ❯ leftOutAsUndated .bkit/core/engine/commands/workflow/workflows.test.ts:5337:18
    5335|   const leftOutAsUndated = async (cwd: string) => {
    5336|     const { text, err } = await inputOf(cwd, "debug");
    5337|     expect(text).toBe(PROMPT);
       |                  ^
    5338|     expect(unshallowLines(err)).toHaveLength(1);
    5339|     expect(unshallowLines(err)[0]).toContain("build-handover.md");
 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:5373:5

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 217 passed (220)
   Start at  14:18:01
   Duration  264.97s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-2hpIXg/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
````
