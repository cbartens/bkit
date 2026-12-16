Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 9, attempt 1

Plan: `docs/plans/202612/1188-engine-enforce-manager-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 35 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds" | taken-over | taken over from TASK 30 and passing after its rewrite: changed hands, not proven failing |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

Found 0 warnings and 0 errors.
Finished in 97ms on 1 file with 5 rules using 10 threads.
```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1188-engine-enforce-manager

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (279 tests) 121629ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 405ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 377ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 413ms
       ✓ workflows start writes a session row with platform unknown when no host is found 364ms
       ✓ a run resumed in another host gets a second session row naming that host 655ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 570ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 327ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 371ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 309ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 319ms
   ✓ bkit workflows close (34)
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 341ms
     ✓ writes one completeness row per close 337ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 334ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 424ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 427ms
   ✓ bkit workflows handover (61)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 598ms
     ✓ --flush carries the named worktree's logs into the dev commit 546ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 836ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1169ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 927ms
     ✓ closePr titles the PR by the record it carries 887ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 11881ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 1305ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 1493ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 756ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 891ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 930ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 946ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 801ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 1294ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 11472ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 745ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 749ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 1057ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 760ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 749ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 846ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 851ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 883ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 750ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 840ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 781ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 1337ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 1403ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 1434ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 838ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 784ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 1333ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 801ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 802ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 419ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 626ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 728ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 591ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 697ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 599ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 600ms
     ✓ --push on dev never carries a row whose references name another feature 601ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 564ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 1060ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 582ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 748ms
     ✓ preserves unlanded file deletions and ledger additions on close 1452ms
     ✓ preserves dirty work and uncertain branch evidence during close 1394ms
     ✓ preserves a local feature ref changed after its cleanup proof 1351ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 754ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 573ms
     ✓ a close that landed releases the lock 743ms
     ✓ removes the worktree before it releases the lock 739ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 1141ms
       ✓ a second refused close for one FID reuses the open ship-close PR 11730ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 2079ms
       ✓ closePr refuses when the PR base is unknown 968ms
     ✓ leaves a worktree no workflow created, and its branch, in place 628ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 338ms
     ✓ record is present after workflows close and before the push 332ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 653ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 654ms
       ✓ a run closed by workflow-failed keeps no parked copy 664ms
       ✓ a run closed by workflow-done keeps no parked copy 662ms
       ✓ a FAILED run gets no row 646ms
       ✓ a DONE run gets no row 684ms
     ✓ failed handover from dev removes the record and keeps recorded paths 593ms

 Test Files  1 passed (1)
      Tests  279 passed (279)
   Start at  02:04:29
   Duration  121.85s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-uL5HTQ/junit.xml
```
