Enforced: true
Red: 0
Accepted: 0
Updated: 0
Gaps: 5

<!-- verdict:end -->

# Tests Red — group 1, attempt 2

Plan: `docs/plans/202612/1004-workflows-one-start-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" | vacuous | "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" passes at its red, so it proves nothing |
| 1 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" | vacuous | "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" passes at its red, so it proves nothing |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start releases the lock before the run opens and keeps it with its token after" | vacuous | "workflows start releases the lock before the run opens and keeps it with its token after" passes at its red, so it proves nothing |
| 3 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resumes the open run and prints the step to continue at" | vacuous | "workflows start resumes the open run and prints the step to continue at" passes at its red, so it proves nothing |
| 5 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" | vacuous | "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" passes at its red, so it proves nothing |

## Gaps

- TASK 1 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" `vacuous` — "workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none" passes at its red, so it proves nothing
- TASK 1 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" `vacuous` — "workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid" passes at its red, so it proves nothing
- TASK 3 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start releases the lock before the run opens and keeps it with its token after" `vacuous` — "workflows start releases the lock before the run opens and keeps it with its token after" passes at its red, so it proves nothing
- TASK 3 `.bkit/core/engine/commands/workflow/workflows.test.ts` "workflows start resumes the open run and prints the step to continue at" `vacuous` — "workflows start resumes the open run and prints the step to continue at" passes at its red, so it proves nothing
- TASK 5 `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" `vacuous` — "workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held" passes at its red, so it proves nothing

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (251 tests) 85956ms
   ✓ bkit workflows start (22)
     ✓ refuses when the lock is live, writing no row 556ms
     ✓ --lock-held checks the lock is ours 780ms
   ✓ waiting question handovers (10)
     ✓ waiting detects a post-merge dev debug question handover after handover --post --push --question hands back 645ms
   ✓ unattended workflow waiting (26)
     ✓ waiting rejects automatic stops and incomplete, unauthorized or unrelated answers 474ms
   ✓ bkit workflows handover (69)
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, and local dev follows 371ms
     ✓ --flush carries the named worktree's logs into the dev commit 372ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 318ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 351ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 363ms
     ✓ closePr titles the PR by the record it carries 354ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 10801ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 543ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 632ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 350ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 315ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 330ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 330ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 377ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 511ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 10591ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 377ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 363ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 525ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 377ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 362ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 376ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 394ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 401ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 366ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 388ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 372ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 559ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 571ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 642ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 411ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 389ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 536ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 394ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 394ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 393ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 450ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 355ms
     ✓ --push on dev that lands again for its comment receipt emits localDev fast-forwarded to the second landing 627ms
     ✓ --push on dev with a kept staged ledger reports the routine failure-handover line and exits 0 348ms
     ✓ --flush from a feature worktree emits localDev with the plain wording 335ms
     ✓ --flush via merged ship-failed PR emits localDev fast-forwarded 570ms
     ✓ --flush via unmerged ship-failed PR emits localDev pending and fetches nothing 370ms
     ✓ --push on dev for an IN_PROGRESS debug Stop reports divergent and keeps pre-Stop fix commits and parked copy untouched 395ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 395ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 364ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 360ms
     ✓ --push on dev never carries a row whose references name another feature 361ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 378ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 701ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 900ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 376ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 363ms
       ✓ a run closed by workflow-failed keeps no parked copy 351ms
       ✓ a run closed by workflow-done keeps no parked copy 351ms
       ✓ a FAILED run gets no row 370ms
       ✓ a DONE run gets no row 367ms
     ✓ failed handover from dev removes the record and keeps recorded paths 344ms
   ✓ bkit workflows input (17)
     ✓ workflows input keeps the text a conversion read 1010ms
   ✓ bkit workflows close --final-return (14)
     ✓ a debug run in place on dev leaves the localDev report to its push 386ms
     ✓ a held local-only build close skips syncLocalDev and emits localDev null 403ms
   ✓ bkit workflows start from the session prompt: design, plan and build (7)
     ✓ workflows start routes design across go ask and stop with held values and start comment 800ms
     ✓ workflows start routes plan across go ask and stop with parent design audits and workstreams 650ms
     ✓ workflows start routes build across go ask and stop and exits 14 on open blockers 1489ms
     ✓ workflows start emits noIssueWarning on issue-less wired runs and skips tracker work under none 589ms
     ✓ workflows start exits 4 exclusively with logged fids on EXIT_SEVERAL maps detached errors to 3 and reuses freeFid 583ms
     ✓ workflows start exits 80 with mcpStep on unavailable tracker reads and resumes from session files with add labels 456ms
     ✓ workflows start logs bkit-workflows diagnostics omits null behindDev advisories and recovers from corrupt start-state 637ms
   ✓ bkit workflows start from the session prompt: debug and ship (5)
     ✓ workflows start routes debug across go ask and stop for branch selection and start modes 1781ms
     ✓ workflows start skips PR probe for debug on dev or main emits lockToken on exit 80 and reuses lockToken on open-pr 1125ms
     ✓ workflows start routes ship across go ask and stop creates outbox sets branch to shipBranch and releases lock on dev 2114ms
     ✓ workflows start chains two sequential ask turns in start-state and releases lockToken on post-lock fatal errors 1076ms
     ✓ workflows start emits uniform held-value keys in text and json across all five workflows 3999ms
   ✓ bkit workflows start prepares the worktree and opens the run (5)
     ✓ workflows start prepares the worktree and opens the run for every phase workflow 1959ms
     ✓ workflows start resolves a rebase conflict itself and exits 3 when the resolver refuses 1326ms
     ✓ workflows start releases the lock before the run opens and keeps it with its token after 959ms
     ✓ workflows start resumes the open run and prints the step to continue at 1021ms
     ✓ workflows start commits dirty core ledgers before the worktree and pushes nothing 1259ms
   ✓ bkit workflows start — the ship Step 1 comment (1)
     ✓ is posted once per run, also when a new session resumes it 1025ms
   ✓ bkit workflows start — the labels after a failed read (1)
     ✓ prints the fetched labels with the phase transition applied 352ms

 Test Files  1 passed (1)
      Tests  251 passed (251)
   Start at  04:55:06
   Duration  86.42s (tests 100%)

JUNIT report written to /tmp/bkit-test-report-BvRUa7/junit.xml
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:lint:file /home/user/bkit
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.4.0 bkit:test:file /home/user/bkit
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.2 /home/user/bkit

 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (25 tests) 21039ms
   ✓ workflows summary documentation warnings (3)
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 775ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 779ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 337ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 2328ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 331ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 2343ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 1293ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 1142ms
   ✓ workflows start (5)
     ✓ context brief --next returns group 1 after the move 370ms
   ✓ plan ask settings real-CLI integration (8)
     ✓ plan max preserves legacy and ask-only frozen booleans 1248ms
     ✓ all-points max emits ask-only plan alongside numeric loop allowances 649ms
     ✓ numeric route and grant reject ask-only plan without allowance writes 932ms
     ✓ plan counters read new old-run and old-package ask values 1286ms
     ✓ new and resumed plan runs freeze ask independently of package edits and headless override 998ms
     ✓ owner Accept on PLAN_REVIEW carries listed CI change across build steps and resume while blocking unlisted edits 3602ms
   ✓ bkit workflows start through the built CLI (2)
     ✓ workflows start drives an ask-then-go start opens the run and resumes it in a real git repo 1222ms
     ✓ workflows start exits 0 with route stop without mutating git or leaving a lock when ship targets dev or lock is held 878ms

 Test Files  1 passed (1)
      Tests  25 passed (25)
   Start at  04:56:34
   Duration  21.50s (tests 98%, import 1%, transform 1%)

JUNIT report written to /tmp/bkit-test-report-9Sbzeq/junit.xml
```
