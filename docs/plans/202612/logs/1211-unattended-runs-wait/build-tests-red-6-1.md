Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 6, attempt 1

Plan: `docs/plans/202612/1211-unattended-runs-wait-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 19 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing" | red | failure: [bkit-workflows] --month must be YYYYMM : expected 2 to be 1 // Object.is equality |
| 20 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file" | red | failure: expected 'Try another verification round?' to contain 'Allow editing `.github/workflows/ci.y…' |
| 21 | `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts` "bkit_gate routes an answered debug wait on green CI to debug instead of ship" | red | failure: expected 'ship' to be 'debug' // Object.is equality |
| 22 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "waiting scrubs secrets and credential shapes from question output and summary file" | red | failure: expected '# Handover\n\n**Q1 — Debug blocker:**…' not to contain 'super-secret-env-token-98765' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 334ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (204 tests | 3 failed) 278262ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 393ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1554ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 320ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 659ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 299ms
     ✓ writes no limits for a workflow with no ask point 338ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 315ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 366ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 642ms
       ✓ a new run in the same chat gets its own session row 302ms
       ✓ names the host with no session field when the host sets no chat-id variable 289ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 524ms
       ✓ workflows start writes a session row with platform unknown when no host is found 640ms
       ✓ a run resumed in another host gets a second session row naming that host 868ms
     ✓ opens the next run after a finished one, and after another workflow's run 332ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 381ms
     ✓ design / plan / build / debug book in the current worktree 407ms
     ✓ refuses when the lock is live, writing no row 289ms
     ✓ --lock-held checks the lock is ours 410ms
     ✓ rejects an unknown workflow 159ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 401ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 562ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 357ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 353ms
     ✓ an OPEN decision of an earlier run never resurfaces 336ms
     ✓ an OPEN decision mid-build prints its header fields 280ms
     ✓ openDecision carries the Gate header 319ms
     ✓ openDecision carries the Source changed header 264ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 292ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 605ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 285ms
     ✓ openDecision gate is null without the header 318ms
     ✓ openDecision gate ignores a Gate line below the header 285ms
     ✓ reads Test attempt from a tests pause 302ms
   ✓ waiting question handovers (8)
     ✓ handover --post --question sets bkit:question and prints label transition 697ms
     ✓ handover --post without --question leaves bkit:question unset 433ms
     ✓ handover --post --question deduplicates the handover comment on re-stop while restoring bkit:question 596ms
     ✓ handover --post --question --no-comment restores bkit:question without posting a comment 407ms
     ✓ fail --post drops bkit:question when adding bkit:failed 505ms
     ✓ handover --post --push --question persists the waiting pause in the pushed status log and leaves the worktree clean 1655ms
     ✓ waiting detects a headless debug Step 2 question handover even when tracker comment posting fails 588ms
     ✓ handover --post completes with route stop when status.jsonl contains a malformed line 887ms
   ❯ unattended workflow waiting (20)
     ✓ waiting exits 1 and writes the open question to --summary-file when a run stopped on an open decision 235ms
     ✓ waiting exits 1 with the handover question when debug or ship stopped without a decision file 459ms
     ✓ waiting accepts only a complete answer from the owner or a permitted manager 1080ms
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 2798ms
     ✓ waiting locates the feature build from main for ship and debug 1165ms
     ✓ waiting exits 0 for a completed or failed run 530ms
     ✓ waiting leaves status.jsonl IN_PROGRESS with no workflow-failed row 272ms
     ✓ waiting rejects why: rerun rows and unbound or CI manager answers 833ms
     ✓ waiting resolves fid from bare issue id and exits 0 when a fresh run has no status file 790ms
     ✓ waiting detects headless debug and ship question-handover waits without owner-pause 1316ms
     ✓ waiting marks a loop pause with Q2+ items answered when the owner answers Q1 Try again 250ms
     ✓ waiting marks a mixed pause answered when worker applied recommendations and the owner answered the hard blocker 241ms
     ✓ waiting locates a feature worktree pause in a non-current month bucket when main has no logs for the fid 409ms
     ✓ waiting keeps a later headless stop open after an earlier answered owner-pause in the same step 262ms
     ✓ waiting keeps a lowercase stop owner-answer open instead of treating it as answered 517ms
     ✓ waiting does not resurrect an earlier manager approval after an owner Stop rejection or manager Stop 600ms
     ✓ waiting does not replay a prior owner-pause answer across a newer headless Stop or accept lowercase stop 1081ms
     × waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing 259ms
     × waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file 269ms
     × waiting scrubs secrets and credential shapes from question output and summary file 285ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 858ms
     ✓ --push never commits the bkit.workflows.worktrees.copy entries (.env), gitignored or not 880ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 875ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 839ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 613ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 319ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 317ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1984ms
     ✓ --flush with nothing to record commits and pushes nothing 1072ms
     ✓ --flush carries the named worktree's logs into the dev commit 1828ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 2417ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2723ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2365ms
     ✓ closePr titles the PR by the record it carries 2656ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 15351ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3944ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4306ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2845ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2418ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2546ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2503ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2827ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4005ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14056ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2903ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2981ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4114ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3046ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3111ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3237ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3287ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 3330ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2746ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 3358ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 3216ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 4731ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 4839ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 4575ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3294ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 2966ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 4485ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3236ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3035ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 882ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 688ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 890ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 902ms
       ✓ --ref, no push → route stop, no message 511ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 877ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2506ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2856ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 2614ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 3339ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 2991ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 2979ms
     ✓ --push on dev never carries a row whose references name another feature 2974ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 2748ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 5351ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2597ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1221ms
     ✓ rejects --push with --flush, and --flush outside ship 232ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6346ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 216ms
     ✓ exits 12 when there is no versioned draft 210ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 224ms
     ✓ stamps the anchor from the runtime-resolved base commit 308ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 380ms
     ✓ promote copies the plan only 199ms
     ✓ rejects a workflow other than design or plan 192ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 417ms
     ✓ names the branch, not the remote-tracking ref, in each URL 430ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 1156ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 591ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 574ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 516ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 2181ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 666ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1900ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 704ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 794ms
     ✓ a second run's record does not let this FID's close commit 908ms
     ✓ record is present after workflows close and before the push 1822ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 3273ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2765ms
       ✓ a run closed by workflow-failed keeps no parked copy 2250ms
       ✓ a run closed by workflow-done keeps no parked copy 2455ms
       ✓ a FAILED run gets no row 2478ms
       ✓ a DONE run gets no row 2847ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2789ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 411ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 418ms
     ✓ a run with no issue holds the prompt alone 364ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 858ms
     ✓ --plan is appended when the file exists and skipped when it does not 594ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 754ms
     ✓ a missing prompt file exits 13 342ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 535ms
     ✓ a grill file that was never appended is appended once, after a blank line 318ms
     ✓ a workflow with no grill file writes exactly the sections 358ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1532ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 1310ms
     ✓ puts each --line after the summary, in flag order 1348ms
     ✓ refuses --final-return without --summary-file 256ms
     ✓ --summary prints the file and keeps a copy in --outbox 1363ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 1248ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 215ms
     ✓ a missing summary file exits 13 before anything is written 258ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 348ms
     ✓ a folder outside the outbox sessions folder is kept 361ms
     ✓ without --session-dir prints no sessionRemoved 308ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 81ms
     ✓ lists ship-failure rows from a run started before their removal 37ms
     ✓ counts an assumed item in an engine file once 82ms
     ✓ summary is FAIL when a plan task is not done 27ms
     ✓ summary is CONCERNS when a deferral was written 27ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 37ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 30ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 34ms
     ✓ summary recommends /bkit-debug on FAIL 51ms
     ✓ summary reports the last attempt 26ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 23ms
     ✓ a design summary carries the organised design's open questions 33ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 29ms
     ✓ ship rolls up choice rows written after a resumed ship run started 40ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 37ms
     ✓ refuses a status file with no run of the workflow, and a missing one 12ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 48ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 460ms
     ✓ a resumed start with another session keeps the run's first link 622ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 382ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1583ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 721ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1450ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 567ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1925ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 717ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 458ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 907ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 614ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 755ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 911ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 378ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting handles empty --summary-file, --issue, --worktree, and --month flags without crashing
AssertionError: [bkit-workflows] --month must be YYYYMM
: expected 2 to be 1 // Object.is equality

- Expected
+ Received

- 1
+ 2

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2163:37
    2161|       "--month=",
    2162|     ]);
    2163|     expect(result.code, result.err).toBe(1);
       |                                     ^
    2164|     expect(result.err).toBe("");
    2165|     expect(result.json).toMatchObject({

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting includes Q2+ hard-blocker questions alongside loop pauses in output and --summary-file
AssertionError: expected 'Try another verification round?' to contain 'Allow editing `.github/workflows/ci.y…'

Expected: "Allow editing `.github/workflows/ci.yml`?"
Received: "Try another verification round?"

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2251:42
    2249|     });
    2250|     expect(String(result.json.question)).toContain(WAIT_QUESTION);
    2251|     expect(String(result.json.question)).toContain(blockerQuestion);
       |                                          ^
    2252|     const summaryText = fs.readFileSync(summary, "utf8");
    2253|     expect(summaryText).toContain("### Waiting on open question");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > unattended workflow waiting > waiting scrubs secrets and credential shapes from question output and summary file
AssertionError: expected '# Handover\n\n**Q1 — Debug blocker:**…' not to contain 'super-secret-env-token-98765'

- Expected
+ Received

- super-secret-env-token-98765
+ # Handover
+
+ **Q1 — Debug blocker:** Try another verification round?
+ Authorization: Bearer bearer-secret-token-12345
+ Webhook: https://alice:url-secret-pass-42@example.com/hook
+ Token: super-secret-env-token-98765
+

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2293:28
    2291|       const summaryText = fs.readFileSync(summary, "utf8");
    2292|       for (const output of [question, summaryText]) {
    2293|         expect(output).not.toContain(envSecret);
       |                            ^
    2294|         expect(output).not.toContain(urlSecret);
    2295|         expect(output).not.toContain(bearerSecret);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 201 passed (204)
   Start at  23:03:54
   Duration  279.24s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-gnrMrS/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts

Found 0 warnings and 0 errors.
Finished in 517ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1211-unattended-runs-wait

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts (80 tests | 1 failed) 188721ms
   ✓ bkit-cloud.yml ctx step — extracted bash (#363) (47)
     ✓ dev path — FID recovery + success/failure routing (T3, T4) (3)
       ✓ dev CI failure dispatches debug with FID recovered from the squash-merge commit scope 6027ms
       ✓ dev CI success is a no-op — skip=true, no dispatch, no counter write 472ms
       ✓ a non-conventional squash subject (no scope) fails safe — no-op, no dispatch, no crash 2970ms
     ✓ T16: a Linear-shaped commit scope (bar-123-slug) under the linear tracker dispatches 4108ms
     ✓ T16: a Jira-shaped commit scope under the github tracker has no issue — no dispatch 3859ms
     ✓ feat/** path — bkit_gate outcomes (10)
       ✓ github feat run passes the gate through the real bkit and stub gh 4137ms
       ✓ label removed gives label-absent, skip and a summary row 2089ms
       ✓ %s recorded fetch reply carrying bkit:auto passes the gate 2406ms
       ✓ jira marker AB2-12 dispatches 1533ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY empty warns naming the secret and exits green 1299ms
       ✓ exit 80 reason=auth with BKIT_JIRA_API_KEY set names the secret but never prints its value 1326ms
       ✓ exit 80 reason=%s is unreadable with that reason and exits green 2263ms
       ✓ %s fetch output is unreadable reason=output-unparseable 2164ms
       ✓ absent node_modules/.bin/bkit warns bkit unavailable and exits green 483ms
       ✓ feat branch with no marker and no feature row gives no-issue 1289ms
     ✓ dev path — engine parse of the squash subject and merged-PR body (7)
       ✓ dev subject feat(<fid>): resolves the FID via --prompt-file and the issue via the feature row 3546ms
       ✓ linear-shaped FID under the github tracker gives no-issue and no dispatch 3410ms
       ✓ dev subject naming several issues is a no-FID no-op 3806ms
       ✓ dev arm with absent node_modules/.bin/bkit warns bkit unavailable and exits green 425ms
       ✓ dev arm passes the gate for a closed issue that still carries bkit:auto 3360ms
       ✓ dev subject feat(ab2-12-login-retry) under jira passes bkit_dev_dispatch_guard and dispatches 3912ms
       ✓ traversal FID from the subject or the merged-PR body is a no-FID no-op that writes nothing outside docs/plans/ 10292ms
     ✓ a github tracker in package.json passes the tracker gate and dispatches 4382ms
     ✓ dev path — cross-session loop cap (T5) (4)
       ✓ refuses to dispatch uncounted when package.json cannot be read 874ms
       ✓ 4 dev-dispatch rows with the SAME headSha count as ONE cycle — cap not tripped 2300ms
       ✓ 4 DISTINCT failed headShas exhaust the default cap (2 + 2) — 5th dispatch no-ops with an operator-review notice 1821ms
       ✓ the set debug limits size the cap; an invalid limit takes its default of 2 3628ms
     ✓ fix/** is not a routed surface (3)
       ✓ the workflow_run trigger filter covers feat/** and dev only 297ms
       ✓ a fix/ branch reaching the ctx step (CI success) no-ops — no dispatch, no counter row 1094ms
       ✓ a fix/ branch reaching the ctx step (CI failure) no-ops — no dispatch, no counter row 1089ms
     ✓ feat/** path — FID recovery + cap exemption (T13, H1 regression) (6)
       ✓ T13/H1: a marker-less feat/** PR recovers the FULL FID slug from the branch (not truncated to '363') 1789ms
       ✓ F3: a non-FID-shaped branch (feat/add-oauth) no-ops cleanly instead of aborting the step 1057ms
       ✓ F3: a non-FID-shaped branch (feat/hotfix-login) no-ops cleanly instead of aborting the step 1072ms
       ✓ F3: a non-FID-shaped branch (feat/renovate-bump) no-ops cleanly instead of aborting the step 1240ms
       ✓ an issue-less marker resolves no issue — the step no-ops (/bkit-auto stays issue-only) 1060ms
       ✓ feat/** failure dispatches debug and is NOT subject to the dispatch cap 1825ms
     ✓ feat/** path — build-still-running guard (5)
       ✓ a build started minutes ago with no workflow-done no-ops the failure dispatch 2080ms
       ✓ a build started minutes ago with no workflow-done no-ops the success dispatch 2241ms
       ✓ a build whose newest row is over 30 min old is abandoned — dispatch proceeds 2134ms
       ✓ a finished build (workflow-done after workflow-started) does not block dispatch 1981ms
       ✓ a branch with no status.jsonl dispatches as before 1641ms
     ✓ M1 regression: an unparseable status.jsonl fails CLOSED (refuses to dispatch), not open 2417ms
     ✓ T17: a counter write that cannot land on origin/dev fails closed — skip=true, no phase/arg emitted 2765ms
     ✓ kill switch: bkit:auto revoked on the issue halts the dev dispatch even with cap budget remaining 2367ms
     ✓ stale-run guard: a dev CI run whose head_sha is not the latest completed CI head no-ops 2367ms
     ✓ kill switch precedes the stale-run guard: a revoked FID writes no drop telemetry 2320ms
     ✓ FID recovery reads the commit SUBJECT, not a scoped line in the body 1714ms
   ✓ bkit-cloud.yml summary row — jobs field from the Select hand-off (2)
     ✓ pass row's jobs field names codex:BKIT_OPENAI_API_KEY and the ignored claude job with its reason 1966ms
     ✓ no-agent row's jobs field names the recorded agent's missing BKIT_ secret and the ignored secrets 1779ms
   ✓ bkit-cloud.yml Select agent job — routing config source (1)
     ✓ Select agent job dispatches the agent recorded on dev for a feat branch that predates the recording 24ms
   ✓ bkit-cloud.yml gate step — per-job credential detection (21)
     ✓ BKIT_ANTHROPIC_API_KEY alone enables the run 17ms
     ✓ both federation variables, no key, enable the run 16ms
     ✓ only ANTHROPIC_FEDERATION_RULE_ID set: claude job no-ops with a notice naming ANTHROPIC_ORGANIZATION_ID 15ms
     ✓ only ANTHROPIC_ORGANIZATION_ID set: claude job no-ops with a notice naming ANTHROPIC_FEDERATION_RULE_ID 15ms
     ✓ no claude credential: notice names both the secret and the federation variables 18ms
     ✓ BKIT_ANTHROPIC_API_KEY alone sets enabled true 15ms
     ✓ BKIT_OPENCODE_API_KEY alone sets enabled true 18ms
     ✓ BKIT_OPENROUTER_API_KEY alone sets enabled true 16ms
     ✓ BKIT_OLLAMA_API_KEY alone sets enabled true 16ms
     ✓ BKIT_OPENAI_API_KEY alone sets enabled true 17ms
     ✓ enabled is true when any agent BKIT_ secret is set and false when none is 97ms
     ✓ absent bkit.cloud.agent selects no job and the notice names bkit install --auto= 30ms
     ✓ recorded claude with BKIT_ANTHROPIC_API_KEY selects only the claude job 27ms
     ✓ recorded claude with both federation variables and no API key selects the claude job 26ms
     ✓ recorded opencode with BKIT_OPENCODE_API_KEY selects only the opencode job 29ms
     ✓ recorded opencode with BKIT_OPENROUTER_API_KEY selects only the opencode job 28ms
     ✓ recorded opencode with BKIT_OLLAMA_API_KEY selects only the opencode job 28ms
     ✓ recorded codex selects only codex while BKIT_ANTHROPIC_API_KEY is also set 27ms
     ✓ recorded agent without its secret selects no job and names the missing secret 24ms
     ✓ recorded cursor selects no router job 24ms
     ✓ recorded none selects no router job 25ms
   ❯ bkit-cloud.yml waiting-question gate and build resume (9)
     ✓ both CI triggers skip an unanswered build and report waiting 4855ms
     ✓ CI success routes ship to the answered build 7111ms
     ✓ CI failure routes debug to the answered build 6500ms
     ✓ neither trigger accepts a stale, unrelated or unauthorized answer 26095ms
     ✓ recent activity permits only a released and answered build to resume 9571ms
     ✓ bkit_gate fails closed with waiting when bkit:question is on the issue without a pushed pause or answer 4618ms
     ✓ active build with a recent decision answer but no handover still blocks dispatch within 30 minutes 5063ms
     ✓ bkit_gate fails closed on bkit:question when pr-head has no pushed pause record 4841ms
     × bkit_gate routes an answered debug wait on green CI to debug instead of ship 3038ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts > bkit-cloud.yml waiting-question gate and build resume > bkit_gate routes an answered debug wait on green CI to debug instead of ship
AssertionError: expected 'ship' to be 'debug' // Object.is equality

Expected: "debug"
Received: "ship"

 ❯ .bkit/core/engine/audits/templates/cloud-ctx-step.integration.test.ts:2250:34
    2248|     expect(result.status, result.stderr).toBe(0);
    2249|     expect(result.outputs.skip).toBe("false");
    2250|     expect(result.outputs.phase).toBe("debug");
       |                                  ^
    2251|     expect(result.outputs.arg).toBe(PR_NUMBER);
    2252|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 79 passed (80)
   Start at  23:08:39
   Duration  189.99s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-KHCB6X/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
