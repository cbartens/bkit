Enforced: true
Red: 3
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202611/1122-support-antigravity-jsonl-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID" | red | failure: expected undefined to deeply equal { platform: 'antigravity', …(1) } |
| 1 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl" | red | failure: expected undefined to deeply equal { host: 'antigravity', …(1) } |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "records orchestrator context peak from the closing Antigravity 2.0 session" | red | failure: expected undefined to deeply equal { host: 'antigravity', …(1) } |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 130ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (50 tests | 2 failed) 544ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 1ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 0ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 81ms
     ✓ counts deleted lines into changed 87ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 141ms
     ✓ is null when first is not an ancestor of last, or either is missing 93ms
     ✓ is all zero for an empty range 40ms
   ✓ runStatusRows / stepsBlock / ciList (12)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 0ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 2ms
     ✓ planBlock reports converted when a convert row exists 1ms
     ✓ planBlock reads groups from the plan 1ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 1ms
     ✓ planTasks counts tasks per group 0ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 0ms
     ✓ counts challenge findings from appended tasks 0ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (3)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 30ms
     ✓ ending is close-failed when the dispatch is unresolved 25ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 14ms
   ❯ agentContextBlock (13)
     ✓ per agent type: the largest context of any of its subagents and how many ran 2ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 2ms
     ✓ context block counts calls by their own time across the run's chats 2ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 0ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 1ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 2ms
     ✓ undefined, never a throw, when a folder cannot be read 1ms
     ✓ the block passes outcome-row validation 1ms
     × hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 3ms
     × agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 1ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID and the dir from CLAUDE_CONFIG_DIR 0ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 2ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID
AssertionError: expected undefined to deeply equal { platform: 'antigravity', …(1) }

- Expected:
{
  "id": "bd405f8d-04d5-5a84-a4a1-4aeb49608fa9",
  "platform": "antigravity",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:908:60
    906|   it("hostChat identifies antigravity conversation from ANTIGRAVITY_CO…
    907|     const OTHER = "0a0b0c0d-1111-2222-3333-444455556666";
    908|     expect(hostChat({ ANTIGRAVITY_CONVERSATION_ID: SID })).toEqual({
       |                                                            ^
    909|       platform: "antigravity",
    910|       id: SID,

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl
AssertionError: expected undefined to deeply equal { host: 'antigravity', …(1) }

- Expected:
{
  "byAgent": {
    "orchestrator": {
      "peak": 44111,
      "runs": 1,
    },
  },
  "host": "antigravity",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:976:21
    974|     ]);
    975|     const context = agentContextBlock(T0, T0 + 60_000, antigravitySrc(…
    976|     expect(context).toEqual({
       |                     ^
    977|       host: "antigravity",
    978|       byAgent: { orchestrator: { peak: 44_111, runs: 1 } },

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 48 passed (50)
   Start at  00:59:50
   Duration  748ms (tests 79%, import 10%, transform 8%, setup 2%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-kgJ2oq/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 91ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.2.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1122-support-antigravity-jsonl

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (249 tests | 1 failed) 117157ms
   ✓ bkit workflows start (18)
     ✓ warns when the previous run for this fid was holey 94ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 287ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 63ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 57ms
     ✓ writes no limits for a workflow with no ask point 57ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 56ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 70ms
     ✓ start records the chat that runs the workflow (3)
       ✓ writes one session row per chat; a resume in the same chat adds none 80ms
       ✓ a new run in the same chat gets its own session row 76ms
       ✓ writes none outside Claude Code 62ms
     ✓ opens the next run after a finished one, and after another workflow's run 69ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 78ms
     ✓ design / plan / build / debug book in the current worktree 76ms
     ✓ refuses when the lock is live, writing no row 58ms
     ✓ --lock-held checks the lock is ours 78ms
     ✓ rejects an unknown workflow 63ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 64ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 105ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 59ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 59ms
     ✓ an OPEN decision of an earlier run never resurfaces 71ms
     ✓ an OPEN decision mid-build prints its header fields 55ms
     ✓ openDecision carries the Gate header 57ms
     ✓ openDecision carries the Source changed header 58ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 54ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 111ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 56ms
     ✓ openDecision gate is null without the header 55ms
     ✓ openDecision gate ignores a Gate line below the header 56ms
     ✓ reads Test attempt from a tests pause 57ms
   ✓ bkit workflows fail (47)
     ✓ writes workflow-failed, releases its lock, and reports no handover 99ms
     ✓ writes no row when status.jsonl does not exist 80ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 87ms
     ✓ aborts a rebase only when one is in progress 180ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 140ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 168ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 98ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 96ms
     ✓ --max-exceeded says a handover is due without any sentinel 83ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 66ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 88ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 99ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 51ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 53ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 52ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 50ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 51ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 82ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 85ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 81ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 79ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 79ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 68ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 90ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 78ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 244ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 235ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 119ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 106ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 103ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 113ms
     ✓ skips an error file in the log folder that is a directory 110ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 113ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 120ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 116ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 67ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 76ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 81ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 79ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 64ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 76ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 98ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 60ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 100ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 58ms
     ✓ bkit workflows fail treats an empty --next-step as absent 69ms
     ✓ a debug run in SOAK mode always needs a handover 80ms
   ❯ bkit workflows close (27)
     ❯ context peaks (4)
       ✓ records each agent type's peak from the closing Claude Code session 174ms
       ✓ counts subagents of an earlier chat the run's session rows name 182ms
       ✓ records no context block, and still closes, outside a Claude Code session 176ms
       × records orchestrator context peak from the closing Antigravity 2.0 session 162ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 174ms
     ✓ records ending held and publish false on the workflow-done row 174ms
     ✓ defaults the close row to ending done 174ms
     ✓ refuses an unknown ending 69ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 176ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 167ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 165ms
     ✓ always writes the telemetry, whatever the runtime 158ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 129ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 152ms
     ✓ an unwritable stats path is logged and never fails the close 147ms
     ✓ appends the completeness row before the workflow-done row 176ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 161ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 169ms
     ✓ writes one completeness row per close 268ms
     ✓ leaves out the previous run's rows that share a second with this run's start 155ms
     ✓ still closes when the completeness check throws 176ms
     ✓ still closes when the completeness row write throws 165ms
     ✓ refuses without status.jsonl and writes nothing 49ms
     ✓ ship: run.pr, size of the squash commit, and coverage 192ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 265ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 165ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 157ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 234ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 206ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 223ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 201ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 202ms
     ✓ --record-step writes the close step's row before workflow-done 136ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 157ms
     ✓ --number without --outbox is a usage error 166ms
     ✓ --flush is ship only 65ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 209ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 211ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 226ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 224ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 168ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 82ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 87ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 537ms
     ✓ --flush with nothing to record commits and pushes nothing 270ms
     ✓ --flush carries the named worktree's logs into the dev commit 516ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 970ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3647ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1115ms
     ✓ closePr titles the PR by the record it carries 1112ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 12055ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1543ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1624ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 871ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1196ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1534ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1142ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 855ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1438ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11735ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 876ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 855ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1097ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 834ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 846ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 957ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 920ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1129ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 828ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 908ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 858ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1564ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1541ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1562ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 934ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 868ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1559ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 878ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 865ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 210ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 181ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 352ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 204ms
       ✓ --ref, no push → route stop, no message 122ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 314ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 566ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 686ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 555ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 660ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 571ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 572ms
     ✓ --push on dev never carries a row whose references name another feature 590ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 546ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1003ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 680ms
     ✓ --push commits in the named worktree, not the checkout it runs from 260ms
     ✓ rejects --push with --flush, and --flush outside ship 52ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 655ms
     ✓ preserves unlanded file deletions and ledger additions on close 1265ms
     ✓ preserves dirty work and uncertain branch evidence during close 1353ms
     ✓ preserves a local feature ref changed after its cleanup proof 1295ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 692ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 525ms
     ✓ a close that landed releases the lock 673ms
     ✓ removes the worktree before it releases the lock 677ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1290ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11825ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2333ms
       ✓ closePr refuses when the PR base is unknown 1214ms
     ✓ leaves a worktree no workflow created, and its branch, in place 586ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 51ms
     ✓ exits 12 when there is no versioned draft 48ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 46ms
     ✓ stamps the anchor from the runtime-resolved base commit 61ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 70ms
     ✓ promote copies the plan only 46ms
     ✓ rejects a workflow other than design or plan 42ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 84ms
     ✓ names the branch, not the remote-tracking ref, in each URL 79ms
   ✓ --post on fail / links (4)
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 83ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 86ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 195ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 110ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 305ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 135ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 125ms
     ✓ a second run's record does not let this FID's close commit 154ms
     ✓ record is present after workflows close and before the push 287ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 613ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 628ms
       ✓ a run closed by workflow-failed keeps no parked copy 601ms
       ✓ a run closed by workflow-done keeps no parked copy 607ms
       ✓ a FAILED run gets no row 608ms
       ✓ a DONE run gets no row 621ms
     ✓ failed handover from dev removes the record and keeps recorded paths 562ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 62ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 58ms
     ✓ a run with no issue holds the prompt alone 61ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 134ms
     ✓ --plan is appended when the file exists and skipped when it does not 82ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 130ms
     ✓ a missing prompt file exits 13 57ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 76ms
     ✓ a grill file that was never appended is appended once, after a blank line 59ms
     ✓ a workflow with no grill file writes exactly the sections 59ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 215ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 170ms
     ✓ puts each --line after the summary, in flag order 170ms
     ✓ refuses --final-return without --summary-file 49ms
     ✓ --summary prints the file and keeps a copy in --outbox 175ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 197ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 48ms
     ✓ a missing summary file exits 13 before anything is written 53ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 61ms
     ✓ a folder outside the outbox sessions folder is kept 56ms
     ✓ without --session-dir prints no sessionRemoved 52ms
   ✓ bkit workflows summary (13)
     ✓ passes publish into the summary input 17ms
     ✓ lists ship-failure rows from a run started before their removal 6ms
     ✓ counts an assumed item in an engine file once 14ms
     ✓ summary is FAIL when a plan task is not done 6ms
     ✓ summary is CONCERNS when a deferral was written 6ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 6ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 6ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 8ms
     ✓ summary recommends /bkit-debug on FAIL 11ms
     ✓ summary reports the last attempt 5ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 5ms
     ✓ a design summary carries the organised design's open questions 5ms
     ✓ refuses a status file with no run of the workflow, and a missing one 1ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 73ms
     ✓ a resumed start with another session keeps the run's first link 106ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 81ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > context peaks > records orchestrator context peak from the closing Antigravity 2.0 session
AssertionError: expected undefined to deeply equal { host: 'antigravity', …(1) }

- Expected:
{
  "byAgent": {
    "orchestrator": {
      "peak": 250,
      "runs": 1,
    },
  },
  "host": "antigravity",
}

+ Received:
undefined

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:1884:32
    1882|       expect(outcome?.context).toEqual({
    1883|         host: "antigravity",
    1884|         byAgent: { orchestrator: { peak: 250, runs: 1 } },
       |                                ^
    1885|       });
    1886|       expect(validate(outcome)).toEqual({ ok: true });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 248 passed (249)
   Start at  00:59:51
   Duration  117.36s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-j02hAY/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
