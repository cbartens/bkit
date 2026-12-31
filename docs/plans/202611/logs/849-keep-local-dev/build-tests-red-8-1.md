Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 8, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 16 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted" | red | failure: expected true to be false // Object.is equality |
| 16 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "a folder replaced by a link keeps the link when the update changes a file of that folder" | red | failure: expected false to be true // Object.is equality |
| 17 | `.bkit/core/engine/commands/workflow/local-dev.test.ts` "an install that outlives its time limit reports installed false" | red | failure: expected true to be false // Object.is equality |
| 17 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "the ship close posts its comment before the local dev install runs" | red | failure: expected [ 'install', 'comment' ] to deeply equal [ 'comment', 'install' ] |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a slow fast-forward beside a rows commit lets both end well with a clean tree" | red | failure: expected { ok: false, …(1) } to deeply equal { ok: true, …(1) } |
| 18 | `.bkit/core/engine/commands/workflow/ledgers.test.ts` "commitOwnSet > a wrong commit is taken back to its own parent when dev moved without a reflog entry" | red | failure: dev holds their commit: expected [ Array(1) ] to include 'f1f17a6be0700c4dfc067f511b0cf7e20d521…' |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/local-dev.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/local-dev.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/local-dev.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/local-dev.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts (32 tests | 3 failed) 11939ms
   ❯ syncLocalDev (32)
     ✓ equal: local dev matches origin/dev, nothing moves 127ms
     ✓ behind with the main checkout on another branch moves only the dev ref 224ms
     ✓ behind with the main checkout on dev fast-forwards and runs the frozen install 213ms
     ✓ ahead: reports the count and a manual step, keeps local commits 145ms
     ✓ divergent: reports both counts and never moves 209ms
     ✓ a failed fetch reports unavailable: fetch-failed 109ms
     ✓ an open close PR reports pending and fetches nothing 159ms
     ✓ not-applicable for a runtime that cannot push dev and for a clone without local dev 242ms
     ✓ targets the fetched origin/dev tip, not the landed SHA, and says the work landed 267ms
     ✓ dev checked out in another worktree reports blocked: occupied 221ms
     ✓ an edit to a file the update changes reports blocked: edited-files and keeps the edit and index 197ms
     ✓ an ignored file at a path the update adds reports blocked: edited-files and stays byte for byte 203ms
     ✓ merge.autoStash=true with an edit in the way reports blocked: edited-files and stashes nothing 180ms
     ✓ merge.autoStash=true with an unrelated staged and unstaged file fast-forwards and keeps both texts 179ms
     ✓ the occupied line says to put that checkout on another branch first 193ms
     ✓ the edited-files lines say to move the file aside, never to commit it 243ms
     ✓ an untracked file at a path the update adds reports blocked: edited-files 191ms
     ✓ an ignored file where the update needs a folder reports blocked: edited-files 198ms
     ✓ an untracked file where the update needs a folder reports blocked: edited-files 207ms
     ✓ a staged change to a file the update changes is kept and named in the log 204ms
     ✓ an edit to an unrelated file still fast-forwards and keeps the edit 199ms
     ✓ a staged change to an unrelated file still fast-forwards and keeps the index 207ms
     ✓ a failed frozen install keeps fast-forwarded and names the re-run 205ms
     ✓ an exception inside the sync reports unavailable: internal and does not throw 172ms
     ✓ the routine debug-on-dev wording counts the run's replayed commits 230ms
     ✓ the routine failure-handover wording for edited-files 213ms
     ✓ two concurrent syncs in one clone end level and never move dev backwards 670ms
     ✓ an index lock in the main checkout logs git's own error text and reports blocked: git-refused 204ms
     ✓ an edit in the way logs git's error text with the file name and reports blocked: edited-files 214ms
     × an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted 198ms
     × a folder replaced by a link keeps the link when the update changes a file of that folder 303ms
     × an install that outlives its time limit reports installed false 5207ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > an unstaged deletion of a file the update changes reports blocked: edited-files and stays deleted
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:602:56
    600|     const r = await sync(clone);
    601|
    602|     expect(fs.existsSync(path.join(clone, "src.txt"))).toBe(false);
       |                                                        ^
    603|     expect(r.state).toBe("blocked");
    604|     expect(r.reason).toBe("edited-files");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > a folder replaced by a link keeps the link when the update changes a file of that folder
AssertionError: expected false to be true // Object.is equality

- Expected
+ Received

- true
+ false

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:635:48
    633|     const r = await sync(clone);
    634|
    635|     expect(fs.lstatSync(lib).isSymbolicLink()).toBe(true);
       |                                                ^
    636|     expect(fs.readdirSync(elsewhere)).toEqual(["other.txt"]);
    637|     expect(r.state).toBe("blocked");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/local-dev.test.ts > syncLocalDev > an install that outlives its time limit reports installed false
AssertionError: expected true to be false // Object.is equality

- Expected
+ Received

- false
+ true

 ❯ .bkit/core/engine/commands/workflow/local-dev.test.ts:651:25
    649|     const r = await sync(clone);
    650|
    651|     expect(r.installed).toBe(false);
       |                         ^
    652|     expect(r.state).toBe("fast-forwarded");
    653|     expect(r.line).toContain("the dependency install failed");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 29 passed (32)
   Start at  13:47:59
   Duration  12.45s (tests 97%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-YMiFtu/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows-close.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows-close.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows-close.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows-close.test.ts


 RUN  v5.1.2 /home/user/bkit

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts (126 tests | 1 failed) 48420ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 633ms
     ✓ workflows fail before the lock keeps the waiting next label 51ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 47ms
     ✓ merged ship failure preserves label order while replacing stale next labels 51ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 166ms
     ✓ writes no row when status.jsonl does not exist 107ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 106ms
     ✓ aborts a rebase only when one is in progress 207ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 187ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 157ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 183ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 189ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 153ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 173ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 132ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 340ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 117ms
     ✓ --max-exceeded says a handover is due without any sentinel 106ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 82ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 89ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 101ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 50ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 47ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 54ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 47ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 50ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 92ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 86ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 81ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 78ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 81ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 71ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 89ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 86ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 383ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 365ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 174ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 169ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 173ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 175ms
     ✓ skips an error file in the log folder that is a directory 174ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 170ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 170ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 178ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 76ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 75ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 77ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 84ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 69ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 86ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 72ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 69ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 173ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 66ms
     ✓ bkit workflows fail treats an empty --next-step as absent 75ms
     ✓ a debug run in SOAK mode always needs a handover 126ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 261ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 282ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 41ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1395ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 248ms
       ✓ counts subagents of an earlier chat the run's session rows name 216ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 424ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 237ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 433ms
       ✓ records no context block, and still closes, outside a Claude Code session 213ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 230ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 234ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 222ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 232ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 325ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 240ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 230ms
     ✓ records ending held and publish false on the workflow-done row 189ms
     ✓ defaults the close row to ending done 220ms
     ✓ refuses an unknown ending 58ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 228ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 235ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 217ms
     ✓ always writes the telemetry, whatever the runtime 173ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 170ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 197ms
     ✓ an unwritable stats path is logged and never fails the close 179ms
     ✓ appends the completeness row before the workflow-done row 222ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 207ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 211ms
     ✓ writes one completeness row per close 373ms
     ✓ leaves out the previous run's rows that share a second with this run's start 208ms
     ✓ still closes when the completeness check throws 225ms
     ✓ still closes when the completeness row write throws 231ms
     ✓ refuses without status.jsonl and writes nothing 48ms
     ✓ ship: run.pr, size of the squash commit, and coverage 197ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 287ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 221ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 167ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 438ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 237ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 451ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 254ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 254ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 268ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 252ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 252ms
     ✓ --record-step writes the close step's row before workflow-done 157ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 205ms
     ✓ --number without --outbox is a usage error 186ms
     ✓ --flush is ship only 57ms
   ❯ bkit workflows close --flush (ship) (19)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 832ms
     ✓ a blocked local dev sync still exits 0 794ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 789ms
     × the ship close posts its comment before the local dev install runs 863ms
     ✓ starts the detached min disk clean-up after the close 850ms
     ✓ preserves newer feature work when closing an already merged PR 900ms
     ✓ preserves unlanded file deletions and ledger additions on close 1749ms
     ✓ preserves dirty work and uncertain branch evidence during close 1565ms
     ✓ preserves a local feature ref changed after its cleanup proof 1288ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 820ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 513ms
     ✓ a close that landed releases the lock 803ms
     ✓ removes the worktree before it releases the lock 787ms
     ✓ close PR (dev refused the push) (5)
       ✓ closePr with base dev still merges 815ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11244ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1555ms
       ✓ an unmerged close PR reports localDev pending and fetches nothing 631ms
       ✓ closePr refuses when the PR base is unknown 553ms
     ✓ leaves a worktree no workflow created, and its branch, in place 655ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > the ship close posts its comment before the local dev install runs
AssertionError: expected [ 'install', 'comment' ] to deeply equal [ 'comment', 'install' ]

- Expected
+ Received

  [
-   "comment",
    "install",
+   "comment",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3600:64
    3600|   });
    3601|
    3602|   it("starts the detached min disk clean-up after the close", async ()…
       |                                                         ^
    3603|     const { cwd, wt, close } = shipping(true);
    3604|     write(cwd, "scripts/cleanup/bkit-disk-prune.mjs", "export default …

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 125 passed (126)
   Start at  13:48:14
   Duration  49.15s (tests 99%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-xRtkW0/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/ledgers.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/ledgers.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/ledgers.test.ts


 RUN  v5.1.2 /home/user/bkit

(node:4679) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGHUP listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(Use `node --trace-warnings ...` to show where the warning was created)
(node:4679) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGINT listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
(node:4679) MaxListenersExceededWarning: Possible EventEmitter memory leak detected. 11 SIGTERM listeners added to [process]. MaxListeners is 10. Use emitter.setMaxListeners() to increase limit
 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts (183 tests | 2 failed) 18926ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ modified ledger under the FID logdir is staged and committed 100ms
     ✓ tracked-but-deleted skill mirror is staged as a deletion (scope=full) 80ms
     ✓ brand-new untracked ledger is staged and committed 74ms
     ✓ unmatched plan-logs glob does not abort the sweep of other ledgers 76ms
     ✓ path containing a space is staged and committed 75ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 64ms
     ✓ staging failure: exit 4 and no commit is created, no false success 57ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 78ms
     ✓ a --fid that climbs out of the log folder is refused and commits nothing 44ms
     ✓ a --month that is not six digits is refused and commits nothing 39ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 84ms
     ✓ empty pathspec list: exit 6, and an unrelated staged file is not swept into a commit 61ms
     ✓ empty pathspec list under commit-allow-empty also exits 6, no commit created 59ms
     ✓ --mode=stage stages the sweep but creates no commit 68ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 213ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 99ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 86ms
     ✓ scope=pr refuses to commit on main (exit 12) with nothing committed 49ms
     ✓ scope=pr refuses to commit on dev (exit 12) with nothing committed 51ms
     ✓ scope=pr refuses to commit on a detached HEAD (exit 12) with nothing committed 54ms
     ✓ usage error ["--scope=wide","--mode=commit","--message=m"] exits 2 18ms
     ✓ usage error ["--scope=core","--mode=push","--message=m"] exits 2 17ms
     ✓ usage error ["--scope=core","--mode=commit"] exits 2 18ms
     ✓ root that is not a directory or not a repo exits 3 5ms
     ✓ --root defaults to the working directory 61ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 99ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 87ms
     ✓ --stage-tracked-updates with --mode=commit commits a tracked change even when no bookkeeping changed 87ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 125ms
     ✓ commits a deleted literal file and a filename beginning with two dots 143ms
     ✓ commits a new dangling symlink as one file 87ms
     ✓ refuses removed directories and staged directory replacements without changing the index 69ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 94ms
     ✓ refuses --path with --mode=stage or --stage-tracked-updates 29ms
     ✓ a path outside the checkout exits 6 with nothing committed 41ms
     ✓ refuses a --path git ignores, naming the guard instead of leaking git's message 78ms
   ❯ commitOwnSet (15)
     ✓ refuses a gitignored path in the set instead of letting git fail opaquely 38ms
     ✓ a fast-forward of dev between the read and the commit keeps the landed file 227ms
     ✓ a fast-forward of dev during a re-trigger commit keeps the landed file 186ms
     ✓ builds the rows commit again when somebody else's commit moves dev under the lock 320ms
     ✓ builds the re-trigger commit again when somebody else's commit moves dev under the lock 240ms
     ✓ refuses and takes its commit back when dev moves on every attempt 277ms
     ✓ keeps a commit made on top of a wrong one and says how to restore 237ms
     ✓ takes back a rows commit that a merge started after the check made a merge commit 228ms
     ✓ takes back a re-trigger commit that a merge started after the check made a merge commit 183ms
     ✓ takes back a commit for which git dropped HEAD from the parents of a merge 228ms
     ✓ says how to restore when a merge commit cannot be taken back 232ms
     ✓ refuses a rows commit while a cherry-pick is in progress 164ms
     ✓ refuses a rows commit while a merge is in progress 163ms
     × a slow fast-forward beside a rows commit lets both end well with a clean tree 6123ms
     × a wrong commit is taken back to its own parent when dev moved without a reflog entry 240ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 133ms
     ✓ --path records its commit on the run's record, like every other commit mode 174ms
     ✓ a recorded ledger commits only the rows the run appended 189ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 231ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 208ms
     ✓ commitBookkeeping refuses when a recorded path changed 107ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 128ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 125ms
     ✓ under --mode=commit counts the squashed paths as something to commit 129ms
     ✓ stage mode exits 2; an unknown ref exits 3 with no commit 82ms
   ✓ --only-if-dirty-tracked (build / design / plan Step 2) (3)
     ✓ does nothing when only untracked files are present 54ms
     ✓ commits the bookkeeping, and only the bookkeeping, when a tracked file is dirty 90ms
     ✓ a dirty tree with no bookkeeping at all is nothing to commit, not exit 6 61ms
   ✓ bkit ledgers union (union-ledgers) (6)
     ✓ merges rows append-only without duplicating existing ones 45ms
     ✓ an unmatched glob in src does not abort; exits 0 with nothing unioned 37ms
     ✓ never carries .bkit/issues.jsonl (a pre-merge SHIPPED row must not reach dev) 36ms
     ✓ carries untracked ledgers too 35ms
     ✓ keeps rows on separate lines when the destination has no final newline 40ms
     ✓ src that is not a git repo exits 3 5ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ docs, FID logs, ledgers and skill removals only: exit 0 78ms
     ✓ a bkit.testing.ciSkipPaths file counts as bookkeeping; without the setting it does not 98ms
     ✓ a source file in the range: exit 7, path listed 75ms
     ✓ only-bookkeeping refuses a wildcard or climbing --fid instead of passing a source change 48ms
     ✓ only-bookkeeping refuses --month=* from the command line 51ms
     ✓ another FID's plan file in the range: exit 7 72ms
     ✓ from not an ancestor of to: exit 7 64ms
     ✓ unknown commit exits 3; a missing flag exits 2 46ms
   ✓ bookPathspecs (2)
     ✓ grows core -> full -> pr 1ms
     ✓ appends the repo's extra bookkeeping paths as :(glob) pathspecs under pr only 1ms
   ✓ bookPathspecs — frozen bookkeeping allow-list (1)
     ✓ scope=pr reaches every frozen entry, the FID log dir, and the docs/*.jsonl ledger glob 1ms
   ✓ bkit ledgers append (25)
     ✓ append mints ts and fills the top section: schema, repo and bkit.version 40ms
     ✓ append keeps a row's own repo 28ms
     ✓ append refuses a supplied ts 23ms
     ✓ append refuses a supplied schema or bkit 35ms
     ✓ append refuses a flat top-level field the top section moved into by 27ms
     ✓ append writes nothing when one row is invalid 28ms
     ✓ append refuses a row whose kind is not the ledger's 22ms
     ✓ append --ledger=stats takes compliance, counter and outcome rows 31ms
     ✓ append --ledger=stats refuses another kind, a non-closing writer, and a total that does not match its parts 43ms
     ✓ append bumps a round-second mint 33ms
     ✓ append refuses an empty rows file 19ms
     ✓ append refuses an unknown or issues ledger 17ms
     ✓ append refuses a writer not listed for the kind 82ms
     ✓ append starts a new line when the ledger lacks its final newline 31ms
     ✓ append creates the ledger and its directory 29ms
     ✓ append stamps a keyed row's first write firstTs = ts, updates = 1 25ms
     ✓ append carries firstTs forward and counts updates, across calls and within one batch 36ms
     ✓ append replaces a supplied firstTs / updates with the computed values 28ms
     ✓ append continues the count from a compacted winner 28ms
     ✓ append leaves rows outside the five keyed-ledger kinds without firstTs / updates 28ms
     ✓ append writes status OPEN on a friction row given none 31ms
     ✓ append writes status OPEN on a deferral row given none 29ms
     ✓ append writes status OPEN on a failure row given none 28ms
     ✓ append keeps a given status next to a defaulted one 28ms
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 1040ms
   ✓ bkit ledgers compact (5)
     ✓ compacts every keyed ledger by default and reports per-ledger counts 26ms
     ✓ --ledger narrows the run to one ledger 7ms
     ✓ --dry-run counts without writing 5ms
     ✓ a second run changes nothing 10ms
     ✓ refuses an unknown --ledger with a usage error 1ms
   ✓ bkit ledgers findings (7)
     ✓ prints the totals and the ledger rows from a report 16ms
     ✓ prints zero totals and no ledger rows for a report with no findings 1ms
     ✓ lands a finding on an open row another workflow wrote, keeping that row's fields 2ms
     ✓ keeps the other row's severity when the audit rates the finding lower 1ms
     ✓ replaces its own earlier note on another workflow's row, never stacking a second one 1ms
     ✓ refuses a Key that names no row of the failures ledger, naming the finding's ID 1ms
     ✓ refuses a Key that names a closed row 1ms
   ✓ bkit ledgers check (12)
     ✓ passes when every key on the Ledger rows line has a decision or deferral row 2ms
     ✓ names the keys no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ passes on None 2ms
     ✓ refuses a plan with no Ledger rows line or an unfilled one 1ms
     ✓ reads bare keys, and a trailing full stop is not part of a key 1ms
     ✓ names a bare key no row carries and exits EXIT_ROWS_MISSING 1ms
     ✓ reads every entry of a line that mixes backticked and bare keys 1ms
     ✓ keeps PENDING, an empty value and the template's bracketed text unfilled 1ms
     ✓ keeps a line unfilled when a prose entry sits next to a backticked key 1ms
     ✓ keeps a line unfilled when an entry holds a backtick but no backticked key 1ms
     ✓ reads a backticked key with a note in round brackets in the same entry 1ms
     ✓ keeps a sentence of prose unfilled 1ms
   ✓ bkit ledgers triage (15)
     ✓ triage keeps a low-severity deferral exempt 39ms
     ✓ triage keeps an out-of-goal deferral exempt 45ms
     ✓ triage keeps an out-of-goal row exempt after a same-key update by another step 36ms
     ✓ triage keeps an own-cycle deferral exempt 32ms
     ✓ triage does not count a pulled in Out of Scope row as a declaration 61ms
     ✓ triage marks an unjustified deferral lazy 44ms
     ✓ triage writes an unjustified row with a minted ts 44ms
     ✓ triage writes no row for a closed deferral 36ms
     ✓ triage reports an adjudicated unjustified row outside exempt 36ms
     ✓ triage ignores another feature's deferral rows 40ms
     ✓ triage writes nothing when the FID has no deferral row 33ms
     ✓ triage refuses a plan with no task blocks 44ms
     ✓ triage refuses a plan whose task blocks do not parse 45ms
     ✓ triage marks a scope-declared row whose only declaration is itself lazy 48ms
     ✓ triage backfills summary when adjudicating an older summaryless deferral row 44ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 155ms
     ✓ scopes a runless invocation to its declared step, agent and issuing checkout 94ms
     ✓ gives a runless invocation a correction scope and a bounded two-retry budget 119ms
     ✓ lands a standalone corrected candidate and reports the spend 69ms
     ✓ the correction-events file has mode 0600 74ms
     ✓ a correction-events file left at 0644 is 0600 after a corrected append 71ms
     ✓ issues the same operation for rows whose keys are reordered 71ms
   ✓ bkit ledgers query (8)
     ✓ pages canonical winners with diagnostics and rejects stale cursors 23ms
     ✓ query --brief lists each winner as key, status and summary only; --key still prints the whole row 19ms
     ✓ query --brief leaves out a field the stored row does not carry 17ms
     ✓ query --brief lists a row that has no summary by the start of its description, never blank 18ms
     ✓ query --status=OPEN returns a deferral winner that has no status, printed as stored 17ms
     ✓ a negative --cursor offset is refused 19ms
     ✓ marks a page with a next cursor as not clean 18ms
     ✓ query brief lists issues and stats ledgers including older summaryless rows and opens stats rows by key 20ms
   ✓ bkit ledgers append --operation (6)
     ✓ returns durable append receipt and permits a deliberate same-key update 52ms
     ✓ a replayed operation whose rows are gone is not reported as recorded 36ms
     ✓ a replayed operation whose rows a rebase moved is still reported as recorded 37ms
     ✓ a replayed operation whose rows are gone says it was recorded and must not be retried under a new id 35ms
     ✓ keeps ledger operation intents and receipts out of committed book paths 104ms
     ✓ refuses --issue-operation without an invocation or beside --operation, writing nothing 28ms
   ✓ parked run commits (3)
     ✓ round-trips the record's start, commits and pushed list for its workflow 57ms
     ✓ reads null for a missing file, another workflow, an unreadable file and a bad fid 61ms
     ✓ is invisible to the record listing and removes by fid 69ms
   ✓ the bookkeeping sinks check month and fid for every caller (2)
     ✓ checkOnlyBookkeeping refuses a climbing fid from any caller 52ms
     ✓ commitBookkeeping refuses a climbing fid from any caller 45ms
   ✓ bkit ledgers query --brief stats fallback and composite key edge cases (2)
     ✓ query brief synthesizes clean single-line fallback summaries for schema-1 null ordinals and blank or multiline stats fields 20ms
     ✓ query brief and key filter resolve null or empty key on composite stats rows to composite identity 19ms
   ✓ bkit ledgers query --brief — linear-time stats fallback sanitization (1)
     ✓ query brief synthesizes stats fallback summaries for large whitespace-padded fields in linear time without ReDoS 19ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 170ms
     ✓ real ledger append refuses supplied attribution without changing bytes 152ms
     ✓ a decision appended without --invocation is not attributed to the owner 28ms
     ✓ a decision row appended without --invocation is never stamped decided.by owner 26ms
     ✓ an agent revision of an owner decision key is refused before any write 84ms
     ✓ a decisions-corrector revision through its own standalone invocation is never stamped owner 23ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 80ms
       ✓ a status-file error raised while linking a decision keeps its own exit code and message 53ms
       ✓ real appended decision revisions reach only their run summary after resume 265ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 2 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > commitOwnSet > a slow fast-forward beside a rows commit lets both end well with a clean tree
AssertionError: expected { ok: false, …(1) } to deeply equal { ok: true, …(1) }

- Expected
+ Received

  {
-   "ok": true,
-   "sha": "88a25402f37ff15660063bbf891687a1525b7cb4",
+   "error": "another git process holds /tmp/bkit-ledgers-NPlV6A/repo/.git/index.lock — nothing committed; let it finish, then re-run (if no git process is running, delete the file yourself)",
+   "ok": false,
  }

 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:1155:18
    1153|
    1154|     expect(await merged).toBe(0);
    1155|     expect(made).toEqual({ ok: true, sha: head(r) });
       |                  ^
    1156|     expect(git(r, "rev-parse", "HEAD~1")).toBe(git(r, "rev-parse", "in…
    1157|     expect(git(r, "show", "HEAD:.bkit/issues.jsonl")).toBe(rowsInHead(…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/commands/workflow/ledgers.test.ts > commitOwnSet > a wrong commit is taken back to its own parent when dev moved without a reflog entry
AssertionError: dev holds their commit: expected [ Array(1) ] to include 'f1f17a6be0700c4dfc067f511b0cf7e20d521…'
 ❯ .bkit/core/engine/commands/workflow/ledgers.test.ts:1190:77
    1188|
    1189|     expect(fs.existsSync(rewritten), "the reflog was rewritten").toBe(…
    1190|     expect(git(r, "rev-list", "dev").split("\n"), "dev holds their com…
       |                                                                             ^
    1191|     expect(git(r, "rev-parse", "HEAD~1")).toBe(theirs);
    1192|     expect(made).toEqual({ ok: true, sha: head(r) });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  2 failed | 181 passed (183)
   Start at  13:49:06
   Duration  19.67s (tests 97%, import 2%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-T62Voe/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
