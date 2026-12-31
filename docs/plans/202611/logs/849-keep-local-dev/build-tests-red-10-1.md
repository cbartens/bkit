Enforced: true
Red: 4
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 10, attempt 1

Plan: `docs/plans/202611/849-keep-local-dev-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 20 | `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts` "a ship close stopped during the local dev install is run again and finishes" | red | failure: expected { Object (worktree, branch, ...) } to deeply equal { worktree: true, branch: true, …(2) } |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "the ship close removes the worktree and releases the lock after the local dev install" | red | failure: expected [ 'install worktree=no lock=no' ] to deeply equal [ 'install worktree=yes lock=yes' ] |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "a ship close whose comment step fails still removes the worktree and the lock after the sync" | red | failure: expected [ 'install worktree=no lock=no' ] to deeply equal [ 'install worktree=yes lock=yes' ] |
| 20 | `.bkit/core/engine/commands/workflow/workflows-close.test.ts` "a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch" | red | failure: expected [ 'comment worktree=yes lock=no' ] to deeply equal [ 'comment worktree=yes lock=yes' ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/audits/workflows/close-squash.integration.test.ts

```

## Runner output — `.bkit/core/engine/audits/workflows/close-squash.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/audits/workflows/close-squash.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts (27 tests | 1 failed) 59078ms
   ✓ bkit-design.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 1352ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 1504ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 1564ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 1481ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1468ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 1031ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1485ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 1528ms
     ✓ a second run of the land line after its landing reports the landing and exits 0 3186ms
   ✓ bkit-plan.md local close squash (9)
     ✓ lands past another session's uncommitted edit to a file the close changes, and keeps the edit 1610ms
     ✓ the close JSON reports localDev blocked: edited-files and exits 0 1375ms
     ✓ a close that moves local dev under the main checkout runs one frozen install 1464ms
     ✓ lands without pushing local dev's own commits, and leaves local dev where it was 1559ms
     ✓ leaves the main checkout on its branch and moves only the dev pointer 1513ms
     ✓ keeps feat/{FID} and pushes nothing when the squash does not carry this run's doc 876ms
     ✓ commits only the squash and bookkeeping, never another session's staged doc 1605ms
     ✓ lands this run's doc and then removes the branch, leaving unrelated edits alone 1575ms
     ✓ a second run of the land line after its landing reports the landing and exits 0 3214ms
   ✓ bkit-plan.md close run again after its landing (5)
     ✓ lands a kept branch with nothing new again, and keeps it and its uncommitted file 2497ms
     ✓ still lands a kept branch that gained a row, a doc or a hand-written line since its landing 10062ms
     ✓ reports the given merge commit on a --pr re-run only when the branch is gone 3077ms
     ✓ recognises a landing under the PR title, with or without GitHub's number suffix 3151ms
     ✓ takes no other title for this workflow's landing 3910ms
   ✓ bkit-design.md close with no issue (1)
     ✓ lands an issue-less run with a FID-only marker 955ms
   ✓ bkit-build.md held close (2)
     ✓ held close leaves origin refs unchanged, keeps the branch and worktree, releases the lock 2036ms
     ✓ held close records the rows, summary and worktree-only roadmap row 2087ms
   ❯ ship close stopped during the local dev install (1)
     × a ship close stopped during the local dev install is run again and finishes 1906ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > ship close stopped during the local dev install > a ship close stopped during the local dev install is run again and finishes
AssertionError: expected { Object (worktree, branch, ...) } to deeply equal { worktree: true, branch: true, …(2) }

- Expected
+ Received

  {
-   "branch": true,
-   "lock": true,
-   "status": true,
-   "worktree": true,
+   "branch": false,
+   "lock": false,
+   "status": false,
+   "worktree": false,
  }

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:843:27
    841|         lock: fs.existsSync(lockFile),
    842|       });
    843|       expect.soft(left()).toEqual({ worktree: true, branch: true, stat…
       |                           ^
    844|
    845|       standIn("exit 0");

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/2]⎯

 FAIL  .bkit/core/engine/audits/workflows/close-squash.integration.test.ts > ship close stopped during the local dev install > a ship close stopped during the local dev install is run again and finishes
AssertionError: 
[bkit-workflows] /tmp/bkit-close-squash-styiO8/repo/.worktrees/999-close-squash/docs/plans/202610/logs/999-close-squash/status.jsonl does not exist
: expected 3 to be +0 // Object.is equality

- Expected
+ Received

- 0
+ 3

 ❯ .bkit/core/engine/audits/workflows/close-squash.integration.test.ts:853:67
    851|       });
    852|
    853|       expect(second.status, `${second.stdout}\n${second.stderr}`).toBe…
       |                                                                   ^
    854|       expect(JSON.parse(second.stdout)).toMatchObject({ landed: { ref:…
    855|       expect(left()).toEqual({ worktree: false, branch: false, status:…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/2]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 26 passed (27)
   Start at  22:55:51
   Duration  59.34s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-1m5g8C/junit.xml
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

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts (129 tests | 3 failed) 53382ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 719ms
     ✓ workflows fail before the lock keeps the waiting next label 53ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 59ms
     ✓ merged ship failure preserves label order while replacing stale next labels 63ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 186ms
     ✓ writes no row when status.jsonl does not exist 115ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 108ms
     ✓ aborts a rebase only when one is in progress 233ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 195ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 168ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 208ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 222ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 171ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 207ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 163ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 354ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 117ms
     ✓ --max-exceeded says a handover is due without any sentinel 100ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 89ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 91ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 104ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 55ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 59ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 56ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 60ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 55ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 94ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 87ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 80ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 81ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 78ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 68ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 95ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 90ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 398ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 392ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 194ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 189ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 166ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 188ms
     ✓ skips an error file in the log folder that is a directory 194ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 190ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 194ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 169ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 64ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 87ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 77ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 84ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 71ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 85ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 75ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 72ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 175ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 72ms
     ✓ bkit workflows fail treats an empty --next-step as absent 70ms
     ✓ a debug run in SOAK mode always needs a handover 124ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 269ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 281ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 36ms
     ✓ workflows fail derives every closed-list cause and validates --cause 1344ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 242ms
       ✓ counts subagents of an earlier chat the run's session rows name 238ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 425ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 237ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 458ms
       ✓ records no context block, and still closes, outside a Claude Code session 232ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 236ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 247ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 241ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 231ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 349ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 253ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 222ms
     ✓ records ending held and publish false on the workflow-done row 220ms
     ✓ defaults the close row to ending done 251ms
     ✓ refuses an unknown ending 71ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 232ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 226ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 235ms
     ✓ always writes the telemetry, whatever the runtime 175ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 180ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 230ms
     ✓ an unwritable stats path is logged and never fails the close 215ms
     ✓ appends the completeness row before the workflow-done row 234ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 223ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 227ms
     ✓ writes one completeness row per close 398ms
     ✓ leaves out the previous run's rows that share a second with this run's start 213ms
     ✓ still closes when the completeness check throws 229ms
     ✓ still closes when the completeness row write throws 235ms
     ✓ refuses without status.jsonl and writes nothing 52ms
     ✓ ship: run.pr, size of the squash commit, and coverage 221ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 330ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 239ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 187ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 488ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 255ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 502ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 293ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 296ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 298ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 273ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 230ms
     ✓ --record-step writes the close step's row before workflow-done 161ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 206ms
     ✓ --number without --outbox is a usage error 165ms
     ✓ --flush is ship only 61ms
   ❯ bkit workflows close --flush (ship) (22)
     ✓ fast-forwards local dev after ship DONE and ends finalReturn with the line 885ms
     ✓ a blocked local dev sync still exits 0 865ms
     ✓ a failed frozen install after the fast-forward exits 0 and names the re-run 810ms
     ✓ the ship close posts its comment before the local dev install runs 920ms
     × the ship close removes the worktree and releases the lock after the local dev install 856ms
     × a ship close whose comment step fails still removes the worktree and the lock after the sync 875ms
     ✓ starts the detached min disk clean-up after the close 908ms
     ✓ preserves newer feature work when closing an already merged PR 858ms
     ✓ preserves unlanded file deletions and ledger additions on close 1684ms
     ✓ preserves dirty work and uncertain branch evidence during close 1570ms
     ✓ preserves a local feature ref changed after its cleanup proof 1399ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 940ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 569ms
     ✓ a close that landed releases the lock 871ms
     ✓ removes the worktree before it releases the lock 909ms
     ❯ close PR (dev refused the push) (6)
       ✓ closePr with base dev still merges 900ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11313ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 1676ms
       ✓ an unmerged close PR reports localDev pending and fetches nothing 743ms
       × a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch 742ms
       ✓ closePr refuses when the PR base is unknown 682ms
     ✓ leaves a worktree no workflow created, and its branch, in place 793ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 3 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > the ship close removes the worktree and releases the lock after the local dev install
AssertionError: expected [ 'install worktree=no lock=no' ] to deeply equal [ 'install worktree=yes lock=yes' ]

- Expected
+ Received

  [
-   "install worktree=yes lock=yes",
+   "install worktree=no lock=no",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3662:21
    3660|     expect(order()).toEqual(["install worktree=yes lock=yes"]);
    3661|     expect(r.json.worktree).toMatchObject({ removed: true, branchDelet…
    3662|     expect(fs.existsSync(wt)).toBe(false);
       |                     ^
    3663|     expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
    3664|     expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > a ship close whose comment step fails still removes the worktree and the lock after the sync
AssertionError: expected [ 'install worktree=no lock=no' ] to deeply equal [ 'install worktree=yes lock=yes' ]

- Expected
+ Received

  [
-   "install worktree=yes lock=yes",
+   "install worktree=no lock=no",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:3687:21
    3685|     expect(order()).toEqual(["install worktree=yes lock=yes"]);
    3686|     expect(fs.existsSync(wt)).toBe(false);
    3687|     expect(git(cwd, "branch", "--list", `feat/${FID}`)).toBe("");
       |                     ^
    3688|     expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
    3689|   });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/3]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close --flush (ship) > close PR (dev refused the push) > a ship close whose PR stays open holds the lock until its comment is posted and keeps the worktree and branch
AssertionError: expected [ 'comment worktree=yes lock=no' ] to deeply equal [ 'comment worktree=yes lock=yes' ]

- Expected
+ Received

  [
-   "comment worktree=yes lock=yes",
+   "comment worktree=yes lock=no",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows-close.test.ts:4021:66
    4021|       ]);
    4022|       expect(fs.existsSync(wt)).toBe(true);
    4023|       expect(git(cwd, "branch", "--list", `feat/${FID}`)).not.toBe("");
       |            ^
    4024|       expect(fs.existsSync(path.join(cwd, REL, ".lock"))).toBe(false);
    4025|     });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/3]⎯


 Test Files  1 failed (1)
      Tests  3 failed | 126 passed (129)
   Start at  22:56:53
   Duration  54.16s (tests 99%, import 1%)

JUNIT report written to /tmp/bkit-test-report-u696sH/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
