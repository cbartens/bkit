Enforced: true
Red: 5
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 5, attempt 1

Plan: `docs/plans/202612/952-stats-split-build-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 17 | `.bkit/core/engine/commands/workflow/junit.test.ts` "appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets" | red | failure: expected { type: 'test-span', …(9) } to be null |
| 18 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo" | red | failure: expected +0 to be 2 // Object.is equality |
| 19 | `.bkit/core/engine/commands/workflow/run-facts.test.ts` "stepsBlock isolates Object.prototype from __proto__ and constructor step names" | red | failure: expected true to be false // Object.is equality |
| 20 | `scripts/harvest/bkit-harvest.test.mjs` "runRows isolates Object.prototype from __proto__ and constructor step names" | red | failure: Expected values to be strictly equal: true !== false |
| 21 | `.bkit/core/engine/commands/workflow/time-split.test.ts` "keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event" | red | failure: expected 2 to be +0 // Object.is equality |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/junit.test.ts

Found 0 warnings and 0 errors.
Finished in 138ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/junit.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/junit.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts (18 tests | 1 failed) 634ms
   ✓ logEnv (1)
     ✓ drops pnpm's silent reporter and keeps every other variable and reporter 2ms
   ✓ parseJunit (1)
     ✓ reads classname and file as null when a case carries neither 1ms
   ✓ reportFailures (1)
     ✓ lists failures and errors, [] for a clean report and null with no report 2ms
   ✓ runGateUnderLock (8)
     ✓ a gate that ran and passed returns its exit code and lock outcome gate 69ms
     ✓ a gate that ran and failed returns its exit code and lock outcome gate 60ms
     ✓ a gate that could not take the busy lock (the wait … returns its exit code and lock outcome lock-wait 70ms
     ✓ a gate that could not take the lock at all (refused) returns its exit code and lock outcome could-not-run 73ms
     ✓ a gate that was stopped at the hold limit returns its exit code and lock outcome could-not-run 93ms
     ✓ drops pnpm's silent reporter from the gate's environment, as runToLog does 71ms
     ✓ a missing command exits 127 and says so in the log 63ms
     ✓ copies the status file to forwardStatusTo before reading it 67ms
   ❯ underTestsLock (3)
     ✓ names a fresh status file in the env it hands over and classifies a collapsed exit from the file alone 1ms
     ✓ appendTestSpan is a silent no-op when no IN_PROGRESS workflow run exists 13ms
     × appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets 7ms
   ✓ JUnit report symlink containment (3)
     ✓ inventoryJunitReports and readFailureReports skip symlinked xml files and symlinked subdirectories 6ms
     ✓ checkoutRelPath resolves symlinked directories before checking checkout containment 4ms
     ✓ reportFailures skips live and dangling symlinked xml files while preserving recursive order 12ms
   ✓ bkit-gate-changed static lint JUnit integration (1)
     ✓ parses warning-only lint XML from the gate template into non-null failures with file, rule, and scope labels 17ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/junit.test.ts > underTestsLock > appendTestSpan refuses leaf symlinks and out-of-checkout paths without creating or modifying targets
AssertionError: expected { type: 'test-span', …(9) } to be null

- Expected:
null

+ Received:
{
  "at": "2026-12-15T19:53:32Z",
  "endedAt": "2026-12-15T10:00:05.000Z",
  "lockWaitMs": 0,
  "outcome": "passed",
  "slots": 1,
  "startedAt": "2026-12-15T10:00:00.000Z",
  "step": "tests-red",
  "testMs": 5000,
  "type": "test-span",
  "workflow": "build",
}

 ❯ .bkit/core/engine/commands/workflow/junit.test.ts:290:79
    288|     fs.writeFileSync(outsideExisting, "sentinel\n");
    289|     fs.symlinkSync(outsideExisting, path.join(cwd, "existing-link.json…
    290|     expect(appendTestSpan(cwd, { ...baseSpan, file: "existing-link.jso…
       |                                                                               ^
    291|     expect(fs.readFileSync(outsideExisting, "utf-8")).toBe("sentinel\n…
    292|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 17 passed (18)
   Start at  05:53:31
   Duration  885ms (tests 85%, transform 8%, setup 4%, import 4%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-lrVRP5/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 205ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (271 tests | 1 failed) 205780ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 222ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 759ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 184ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 344ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 170ms
     ✓ writes no limits for a workflow with no ask point 184ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 167ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 192ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 414ms
       ✓ a new run in the same chat gets its own session row 200ms
       ✓ names the host with no session field when the host sets no chat-id variable 166ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 396ms
       ✓ workflows start writes a session row with platform unknown when no host is found 407ms
       ✓ a run resumed in another host gets a second session row naming that host 625ms
     ✓ opens the next run after a finished one, and after another workflow's run 185ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 228ms
     ✓ design / plan / build / debug book in the current worktree 205ms
     ✓ refuses when the lock is live, writing no row 101ms
     ✓ --lock-held checks the lock is ours 207ms
     ✓ rejects an unknown workflow 84ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 180ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 316ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 176ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 171ms
     ✓ an OPEN decision of an earlier run never resurfaces 189ms
     ✓ an OPEN decision mid-build prints its header fields 178ms
     ✓ openDecision carries the Gate header 202ms
     ✓ openDecision carries the Source changed header 161ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 171ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 336ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 166ms
     ✓ openDecision gate is null without the header 162ms
     ✓ openDecision gate ignores a Gate line below the header 182ms
     ✓ reads Test attempt from a tests pause 216ms
   ❯ bkit workflows fail (55)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1020ms
     ✓ workflows fail before the lock keeps the waiting next label 110ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 141ms
     ✓ merged ship failure preserves label order while replacing stale next labels 140ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 351ms
     ✓ writes no row when status.jsonl does not exist 178ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 169ms
     ✓ aborts a rebase only when one is in progress 365ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 292ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 381ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 202ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 716ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 207ms
     ✓ --max-exceeded says a handover is due without any sentinel 169ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 188ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 186ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 198ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 104ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 97ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 100ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 108ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 103ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 141ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 160ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 150ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 180ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 159ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 142ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 223ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 203ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 933ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 793ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 377ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 364ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 332ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 361ms
     ✓ skips an error file in the log folder that is a directory 366ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 359ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 365ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 371ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 132ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 160ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 164ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 160ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 135ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 152ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 127ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 152ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 348ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 168ms
     ✓ bkit workflows fail treats an empty --next-step as absent 136ms
     ✓ a debug run in SOAK mode always needs a handover 245ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 503ms
     × workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 212ms
     ✓ workflows fail derives every closed-list cause and validates --cause 3020ms
   ✓ bkit workflows close (32)
     ✓ context peaks (7)
       ✓ records each agent type's peak from the closing Claude Code session 458ms
       ✓ counts subagents of an earlier chat the run's session rows name 476ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 800ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 411ms
       ✓ records no context block, and still closes, outside a Claude Code session 410ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 396ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 407ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 628ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 429ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 425ms
     ✓ records ending held and publish false on the workflow-done row 396ms
     ✓ defaults the close row to ending done 403ms
     ✓ refuses an unknown ending 141ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 391ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 398ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 422ms
     ✓ always writes the telemetry, whatever the runtime 411ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 335ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 396ms
     ✓ an unwritable stats path is logged and never fails the close 388ms
     ✓ appends the completeness row before the workflow-done row 450ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 408ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 446ms
     ✓ writes one completeness row per close 737ms
     ✓ leaves out the previous run's rows that share a second with this run's start 405ms
     ✓ still closes when the completeness check throws 441ms
     ✓ still closes when the completeness row write throws 443ms
     ✓ refuses without status.jsonl and writes nothing 115ms
     ✓ ship: run.pr, size of the squash commit, and coverage 535ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 745ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 451ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 459ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 679ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 532ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 499ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 500ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 476ms
     ✓ --record-step writes the close step's row before workflow-done 357ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 395ms
     ✓ --number without --outbox is a usage error 388ms
     ✓ --flush is ship only 169ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 471ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 483ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 521ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 526ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 389ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 191ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 174ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1208ms
     ✓ --flush with nothing to record commits and pushes nothing 605ms
     ✓ --flush carries the named worktree's logs into the dev commit 1156ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1314ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1482ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1428ms
     ✓ closePr titles the PR by the record it carries 1469ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13031ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2556ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2888ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2542ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2390ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2541ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2466ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2078ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 2668ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 12617ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 1650ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 1470ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 2007ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 1490ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1458ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1721ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 1710ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 1643ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1400ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1605ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1469ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2349ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2372ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2420ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1605ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1444ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2195ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1444ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1387ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 408ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 327ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 635ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 416ms
       ✓ --ref, no push → route stop, no message 226ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 360ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1002ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1194ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 971ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1128ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 940ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 981ms
     ✓ --push on dev never carries a row whose references name another feature 996ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 864ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1549ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 901ms
     ✓ --push commits in the named worktree, not the checkout it runs from 512ms
     ✓ rejects --push with --flush, and --flush outside ship 88ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 2620ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1452ms
     ✓ preserves unlanded file deletions and ledger additions on close 2669ms
     ✓ preserves dirty work and uncertain branch evidence during close 2552ms
     ✓ preserves a local feature ref changed after its cleanup proof 2530ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1564ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1260ms
     ✓ a close that landed releases the lock 1502ms
     ✓ removes the worktree before it releases the lock 1529ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1925ms
       ✓ a second refused close for one FID reuses the open ship-close PR 12934ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3370ms
       ✓ closePr refuses when the PR base is unknown 1709ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1427ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 112ms
     ✓ exits 12 when there is no versioned draft 117ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 105ms
     ✓ stamps the anchor from the runtime-resolved base commit 134ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 165ms
     ✓ promote copies the plan only 107ms
     ✓ rejects a workflow other than design or plan 95ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 206ms
     ✓ names the branch, not the remote-tracking ref, in each URL 180ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 439ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 201ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 176ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 172ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 722ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 232ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 734ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 305ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 288ms
     ✓ a second run's record does not let this FID's close commit 345ms
     ✓ record is present after workflows close and before the push 710ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1476ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1257ms
       ✓ a run closed by workflow-failed keeps no parked copy 1395ms
       ✓ a run closed by workflow-done keeps no parked copy 1243ms
       ✓ a FAILED run gets no row 1224ms
       ✓ a DONE run gets no row 1210ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1108ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 124ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 123ms
     ✓ a run with no issue holds the prompt alone 120ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 258ms
     ✓ --plan is appended when the file exists and skipped when it does not 146ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 260ms
     ✓ a missing prompt file exits 13 131ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 150ms
     ✓ a grill file that was never appended is appended once, after a blank line 113ms
     ✓ a workflow with no grill file writes exactly the sections 123ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 450ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 389ms
     ✓ puts each --line after the summary, in flag order 391ms
     ✓ refuses --final-return without --summary-file 93ms
     ✓ --summary prints the file and keeps a copy in --outbox 378ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 382ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 92ms
     ✓ a missing summary file exits 13 before anything is written 97ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 114ms
     ✓ a folder outside the outbox sessions folder is kept 111ms
     ✓ without --session-dir prints no sessionRemoved 98ms
   ✓ bkit workflows summary (15)
     ✓ passes publish into the summary input 41ms
     ✓ lists ship-failure rows from a run started before their removal 13ms
     ✓ counts an assumed item in an engine file once 27ms
     ✓ summary is FAIL when a plan task is not done 12ms
     ✓ summary is CONCERNS when a deferral was written 13ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 13ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 12ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 15ms
     ✓ summary recommends /bkit-debug on FAIL 24ms
     ✓ summary reports the last attempt 12ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 12ms
     ✓ a design summary carries the organised design's open questions 12ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 12ms
     ✓ ship rolls up choice rows written after a resumed ship run started 11ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 179ms
     ✓ a resumed start with another session keeps the run's first link 265ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 208ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows fail > workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo
AssertionError: expected +0 to be 2 // Object.is equality

- Expected
+ Received

- 2
+ 0

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:2126:20
    2124|     expect(r.code).toBe(2);
    2125|     expect(fs.existsSync(path.join(outer, ".bkit", "stats.jsonl"))).to…
    2126|     expect(fs.existsSync(path.join(cwd, ".bkit", "stats.jsonl"))).toBe…
       |                    ^
    2127|     expect(fs.existsSync(sentinel)).toBe(true);
    2128|     expect(fs.readFileSync(statusFile, "utf-8")).toBe(initialStatus);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 270 passed (271)
   Start at  05:53:33
   Duration  206.26s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-wa4Y3A/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/run-facts.test.ts

Found 0 warnings and 0 errors.
Finished in 248ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/run-facts.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps
[bkit-telemetry] chat file 22222222-3333-4444-5555-666666666666.jsonl not read: EACCES: permission denied, open '22222222-3333-4444-5555-666666666666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts (92 tests | 1 failed) 3421ms
   ✓ lineClass (1)
     ✓ splits changed files into code, tests and docs 2ms
   ✓ timeBlock / minutesOf (1)
     ✓ is start to end in minutes, to one decimal 1ms
   ✓ runLines (5)
     ✓ counts code, tests and docs apart, and leaves out plans, run logs and the ledgers 160ms
     ✓ counts deleted lines into changed 184ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 299ms
     ✓ is null when first is not an ancestor of last, or either is missing 190ms
     ✓ is all zero for an empty range 84ms
   ✓ runStatusRows / stepsBlock / ciList (13)
     ✓ takes the workflow's rows from its start on, in time order 0ms
     ✓ leaves out engine-action rows (they carry no workflow) 1ms
     ✓ counts each step's rows and the minutes since the row before each; total = sum of byStep 1ms
     ✓ leaves a run's step minutes unchanged when journal rows land between step rows 0ms
     ✓ leaves a run's step minutes unchanged when a run-commits row lands between step rows 0ms
     ✓ starts a step clock at the previous step row, not at an invocation row 0ms
     ✓ starts a step clock at the previous step row, not at a ci-handoff row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-rejected row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-candidate row 0ms
     ✓ starts a step clock at the previous step row, not at a correction-succeeded row 0ms
     ✓ is empty when the run has only its start row 0ms
     ✓ lists every close step's CI dispatch, in order, with outcome as status 0ms
     ✓ stepsBlock skips auto-decision rows in step minutes 0ms
   ✓ planBlock (6)
     ✓ counts task headings, not every `- [` line: sub-step checkboxes are not tasks 4ms
     ✓ planBlock reports converted when a convert row exists 2ms
     ✓ planBlock reads groups from the plan 3ms
     ✓ reads per task its Test first tests and distinct test files; null for a task without the field 2ms
     ✓ planTasks counts tasks per group 2ms
     ✓ is undefined when the feature has no plan file 1ms
   ✓ buildBlock (6)
     ✓ reads every verify and gaps-remediate round, the last holistic and challenge, and the red-test runs 1ms
     ✓ buildBlock keys verify attempts by group 0ms
     ✓ its totals match their parts: findings total = the four severities, redTests = the build-tests-red rows 1ms
     ✓ carries the latest challenge size gate on the challenge block 1ms
     ✓ counts challenge findings from appended tasks 1ms
     ✓ counts findings once the merge ran; empty without the build's steps 1ms
   ✓ restateOutcome (5)
     ✓ appends the run's outcome again with the dispatch added to ci; it supersedes the close's 51ms
     ✓ ending is close-failed when the dispatch is unresolved 42ms
     ✓ is logged and returns false with no workflow-done row carrying parentSha, or no outcome row for it 26ms
     ✓ restateOutcome writes an updated summary and handles older summaryless outcome rows 68ms
     ✓ restateOutcome ignores failed outcome rows sharing parentSha with a closed run 39ms
   ✓ agentContextBlock (18)
     ✓ per agent type: the largest context of any of its subagents and how many ran 5ms
     ✓ leaves out model calls outside the run, synthetic messages and malformed lines 3ms
     ✓ context block counts calls by their own time across the run's chats 5ms
     ✓ a chat fingerprint is fp: and the first 12 hex of sha256 of `<platform>:<id>` 1ms
     ✓ runChats: the run's session fingerprints, each once, in row order 0ms
     ✓ stepsBlock skips session and owner rows when timing a step 0ms
     ✓ stepsBlock times a gate step across its test-run rows 0ms
     ✓ a subagent without a meta file counts as `unknown` 2ms
     ✓ undefined, never a throw, without a session id, a transcript or a subagent in the run 4ms
     ✓ undefined, never a throw, when a folder cannot be read 4ms
     ✓ the block passes outcome-row validation 2ms
     ✓ hostChat identifies antigravity conversation from ANTIGRAVITY_CONVERSATION_ID 0ms
     ✓ agentContextBlock reads peak tokens from antigravity 2.0 transcript.jsonl 7ms
     ✓ antigravity transcripts handle partial fields, missing files and invalid brain entries 3ms
     ✓ agentContextBlock falls back to recorded session rows on cross-host close when closing host has no calls 9ms
     ✓ agentContextBlock returns undefined instead of throwing when an Antigravity conversation database has a steps table without step_type 4ms
     ✓ agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host 10ms
     ✓ agentContextBlock for a Claude Code-only run opens no Antigravity conversation database 4ms
   ✓ claudeTranscripts (1)
     ✓ reads the session id from CLAUDE_CODE_SESSION_ID 0ms
   ✓ contextSource (2)
     ✓ names the closing chat only for the host hostChat names 0ms
     ✓ drops a Claude Code chat id inherited by a Codex chat 0ms
   ✓ antigravityTranscripts (2)
     ✓ reads ANTIGRAVITY_CONVERSATION_ID and names a folder only when ANTIGRAVITY_APP_DATA_DIR is set 0ms
     ✓ agentContextBlock reads an agy CLI chat when ANTIGRAVITY_APP_DATA_DIR is unset 3ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 1734ms
   ✓ planFiles (2)
     ✓ a single plan is the plan file 1ms
     ✓ reads only the plan file, never {FID}-plan-N.md files; none without it 3ms
   ✓ hostChat — host detection (11)
     ✓ a Codex run started from a Claude Code shell is codex: the nearest host process wins and the inherited CLAUDE_CODE_SESSION_ID is ignored 0ms
     ✓ a Cursor or OpenCode run launched by bkit cursor or bkit opencode from a Claude Code shell is recorded as that host with its own chat id 0ms
     ✓ each host's chat id comes from its own variable 0ms
     ✓ one hook-confirmed variable decides the host, and two confirmed fall back to the parent-process walk 0ms
     ✓ a Codex run from a Claude Code shell is codex even when only the inherited Claude Code chat has a hook record 0ms
     ✓ a Cursor run launched by bkit cursor from a Claude Code shell is cursor when only the Claude Code hook record exists 0ms
     ✓ no hook record, no host program and no variable gives platform unknown 0ms
     ✓ a hook record confirms only the chat-id variable of the host and id it names 3ms
     ✓ readHostHooks reads no record from a state dir other users can write, or one reached through a symbolic link 3ms
     ✓ readHostHooks skips a record file that is a symbolic link and still reads the others 3ms
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 243ms
   ✓ modelsBlock (11)
     ✓ modelsBlock gives one main entry and one entry per subagent prompt with host, model, effort, agent and source read 6ms
     ✓ a chat found only by repo, issue and time is marked matched 41ms
     ✓ a chat that ran /bkit-plan for the issue before the run and was active during it is not matched to the build 32ms
     ✓ a subagent prompt whose chat cannot be read gets a separate configured entry when its agent is known, and no entry when it is not 5ms
     ✓ modelsBlock records no agent name from a Task call that is not a plain agent identifier or names no installed agent file, and logs each one dropped without its value 5ms
     ✓ Antigravity entries carry the effort and agent read, a brief naming no or several bkit agents gives a read entry with the agent empty, and an unreadable main chat leaves model and effort empty 30ms
     ✓ an empty Cursor CLI store.db does not blank the Claude Code chat's model and effort 3ms
     ✓ a Cursor subagent transcript last written before the run gets no subagent entry 5ms
     ✓ a Claude Code run's models block copies no other host's chat database 4ms
     ✓ a run naming no host copies no host's chat database at close 3ms
     ✓ a run naming no host still reports its Codex chat as matched at close 39ms
   ❯ five-way time split helpers in run-facts (7)
     ✓ reads Claude main and subagent chat timestamps for idle and records null on other hosts 3ms
     ✓ populates run and per-step five-way splits, activeSpans and testsLock when split options are supplied 2ms
     ✓ testsLockBlock prefers test-span rows over test-run rows to avoid double-counting and falls back to test-run when absent 0ms
     ✓ stepsBlock produces validate-clean total.split across many short steps without rounding drift 1ms
     ✓ claudeChatTimestamps returns null when Claude transcript files are unreadable or contain no timestamps 3ms
     ✓ testsLockBlock excludes lock-free null-slot and refused spans from heldMinutes 0ms
     × stepsBlock isolates Object.prototype from __proto__ and constructor step names 8ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/run-facts.test.ts > five-way time split helpers in run-facts > stepsBlock isolates Object.prototype from __proto__ and constructor step names
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/run-facts.test.ts:2914:55
    2912|
    2913|       for (const prop of ["n", "ms", "raw"] as const) {
    2914|         expect(Object.hasOwn(Object.prototype, prop)).toBe(false);
       |                                                       ^
    2915|         expect(Object.hasOwn(Object, prop)).toBe(false);
    2916|         expect(Object.hasOwn(Object.prototype.toString, prop)).toBe(fa…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 91 passed (92)
   Start at  05:57:01
   Duration  3.92s (tests 91%, import 5%, transform 3%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-bp45CM/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern scripts/harvest/bkit-harvest.test.mjs

Found 0 warnings and 0 errors.
Finished in 142ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `scripts/harvest/bkit-harvest.test.mjs`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs scripts/harvest/bkit-harvest.test.mjs

bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.6585ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.404666ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.782458ms)
  ✔ modelFamily gives one name per model across hosts (0.311125ms)
  ✔ versionAt is null before the first recorded version (0.147ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (14.286625ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (56.435375ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.791334ms)
  ✔ a stored chat row without the split across runs is read again (2.238625ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (1.670291ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (2.719375ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (4.2165ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (3.375542ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (3.239583ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (2.372542ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.1965ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (11.6015ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (13.747166ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (9.656958ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (5.70325ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.169916ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.286083ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.497041ms)
  ✔ splitRuns keeps a close step written after the end row in its run (2.79325ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.203625ms)
  ✔ derives held from a workflow-done row ending held (0.054541ms)
  ✔ keeps a normal done run as done (0.056292ms)
  ✔ counts held runs in the workflow report (1.824791ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (14.344958ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (46.232583ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (2.389833ms)
  ✔ the plan shape report reads a group plan (1.399917ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.30475ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (47.363208ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.981708ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (397.557542ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.108291ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.536292ms)
  ✔ plan marker and fence regexes are the TS parser's (0.318917ms)
  ✔ buildFacts keys verify rounds by group (0.675125ms)
  ✔ buildFacts still reads an old subPlan run (0.523833ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (1.682667ms)
  ✔ planShape reads groups (1.25975ms)
  ✔ planShape still reads an old sub-plan run (1.034125ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (3.802792ms)
  ✔ validateTotals accepts every row the scans wrote (0.452209ms)
  ✔ validateTotals refuses each kind of mismatched total (7.103209ms)
  ✔ the writer skips a row that fails validateTotals and says why (0.689792ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.827792ms)
  ✔ a schema-2 chat row reads with context names (0.1925ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.738417ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.169666ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.141167ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.128041ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.304583ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (1.935ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.588083ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.820375ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.204917ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.321458ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.141667ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.137666ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.582334ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.094375ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.268958ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.283292ms)
  ✔ run usage splits one chat by turn time (0.642917ms)
  ✔ agent instance records context at turn 10 (0.151375ms)
  ✔ plan reads count full and partial (0.498125ms)
  ✔ run row records owner waits and stops (1.858333ms)
  ✔ MARK_ROWS is the engine's (0.412958ms)
  ✔ report shows per-run tokens and owner waits (1.375291ms)
  ✔ chatRow and runRows stamp privacy-safe one-sentence summaries (10.540166ms)
  ✔ writableRows skips a chat or run row missing a summary (0.877583ms)
  ✔ counts post-compaction .agents/rules.md re-reads beside compactions (0.640541ms)
  ✔ ignores non-read shell commands mentioning .agents/rules.md after compaction (0.460375ms)
  ✔ tallyOf fed shared/chats.ts records of a Claude Code, Codex and OpenCode fixture gives the counts the old scanners gave (20.65575ms)
  ✔ the harvest lists an Antigravity subagent and a Cursor CLI subagent under the chat that started them (31.487542ms)
  ✔ harvest/stats.md from a five-host fixture home matches the pre-move snapshot apart from the listed fixes (74.010583ms)
  ✔ the five-host fixture's Cursor and Antigravity reports change from the snapshot only by the subagent fold (87.969709ms)
  ✔ the harvest counts each Codex chat and model call once across sessions, its .zst copy and archived_sessions, with subagents under their parent (15.323875ms)
  ✔ shares IDLE_GAP_MS, MARK_ROWS, ownerStops and splitTimeWindow with the engine time-split module (1.125083ms)
  ✔ latestOutcomes, outcomeBySha and runCheck join failed outcome rows by time.start without overwriting closed runs (0.351875ms)
  ✔ renderReport outcomeBySha keys failed outcomes by normalized repo, workflow and time.start (1.264208ms)
  ✖ runRows isolates Object.prototype from __proto__ and constructor step names (15.479125ms)
✖ bkit-harvest (1055.598625ms)
ℹ tests 86
ℹ suites 0
ℹ pass 84
ℹ fail 2
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1274.3545

✖ failing tests:

test at scripts/harvest/bkit-harvest.test.mjs:103:8
✖ runRows isolates Object.prototype from __proto__ and constructor step names (15.479125ms)
  AssertionError [ERR_ASSERTION]: Expected values to be strictly equal:
  
  true !== false
  
      at TestContext.<anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:4060:14)
      at Test.runInAsyncScope (node:async_hooks:227:14)
      at Test.run (node:internal/test_runner/test:1402:25)
      at Test.start (node:internal/test_runner/test:1262:17)
      at TestContext.test (node:internal/test_runner/test:400:20)
      at test (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:103:8)
      at <anonymous> (/Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build/scripts/harvest/bkit-harvest.test.mjs:4039:7) {
    generatedMessage: true,
    code: 'ERR_ASSERTION',
    actual: true,
    expected: false,
    operator: 'strictEqual',
    diff: 'simple'
  }
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/time-split.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/time-split.test.ts

Found 0 warnings and 0 errors.
Finished in 115ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/time-split.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/time-split.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/952-stats-split-build

 ❯ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests | 1 failed) 14ms
   ❯ time-split (3)
     ✓ partitions run and step windows into five parts and removes owner-pause from build-decision work 6ms
     ✓ keeps long test and lock-wait spans out of idle and sets idle null when unmeasured 1ms
     × keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event 5ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/time-split.test.ts > time-split > keeps post-test bookend work out of idle when a step boundary falls between test end and the next chat event
AssertionError: expected 2 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 2

 ❯ .bkit/core/engine/commands/workflow/time-split.test.ts:245:24
    243|     expect(step1.tests).toBe(9);
    244|
    245|     expect(step2.idle).toBe(0);
       |                        ^
    246|     expect(step2.agentWork).toBe(5);
    247|     expect(step2.tests).toBe(0);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 2 passed (3)
   Start at  05:57:09
   Duration  193ms (setup 50%, tests 24%, transform 13%, import 6%, worker 6%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-07RMDX/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
