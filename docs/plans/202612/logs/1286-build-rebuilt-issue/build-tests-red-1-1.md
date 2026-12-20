Enforced: true
Red: 6
Accepted: 0
Updated: 0
Gaps: 0

<!-- verdict:end -->

# Tests Red — group 1, attempt 1

Plan: `docs/plans/202612/1286-build-rebuilt-issue-plan.md`

<!-- prettier-ignore -->
| Task | Test | State | Detail |
| --- | --- | --- | --- |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a new build run moves the earlier run's build files into build-run-1" | red | failure: expected [ 'build-brief-1-1.md', …(1) ] to deeply equal [] |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a resumed build run moves nothing" | red | failure: ENOENT: no such file or directory, open '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-start-resume-OPeBCU/docs/plans/202612/logs/1286-rebuilt/build-run-1/build-plan-tasks-1-log.md' |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a third run moves run 2's files into build-run-2" | red | failure: expected [ 'build-plan-tasks-1-log.md', …(1) ] to deeply equal [] |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > a name clash in build-run-n fails the start and moves nothing" | red | failure: expected +0 not to be +0 // Object.is equality |
| 1 | `.bkit/core/engine/commands/workflow/workflows.integration.test.ts` "workflows start > context brief --next returns group 1 after the move" | red | failure: expected { artifact: null, bytes: +0, …(5) } to match object { group: 1, tasks: [ 1, 2 ] } (5 matching properties omitted from actual) |
| 2 | `.bkit/core/engine/commands/workflow/workflows.test.ts` "artifactLinks > leaves out files under build-run-*/" | red | failure: expected [ …(3) ] to deeply equal [ Array(1) ] |

## Gaps

None.

## Lint output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1286-build-rebuilt-issue
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.integration.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.integration.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1286-build-rebuilt-issue
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.integration.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1286-build-rebuilt-issue

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (15 tests | 5 failed) 32902ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 2124ms
   ✓ workflows summary documentation warnings (3)
     ✓ workflows summary lists unfilled project docs from disk and respects bkit.advisories.ignore 118ms
     ✓ managed Failure Path handoff preserves lock, session dir, status log, and error/stderr file bytes across CLI invocation 4893ms
     ✓ managed Failure Path handoff scrubs credentials and local paths from error and stderr files while preserving lock, session dir, and status log 3283ms
   ✓ plan review reminders real-CLI integration (5)
     ✓ bkit plans summary on a converted plan with missing sections emits not in this plan and review command 551ms
     ✓ headless PLAN_REVIEW pause appears in decisions pending and tips and clears after owner apply 3652ms
     ✓ workflows summary holds at CONCERNS when plan checkboxes are hand-ticked without an owner row 552ms
     ✓ worktree build pending plan review surfaces in bkit tips and bkit plans unreviewed and clears after owner apply 4052ms
     ✓ running the worktree command from bkit plans unreviewed in the main checkout records a checkout-relative file path in status.jsonl 3186ms
   ✓ workflows close real-CLI context block (1)
     ✓ workflows close from a Codex chat writes a codex context block the stats ledger accepts 3873ms
   ❯ workflows start (5)
     × a new build run moves the earlier run's build files into build-run-1 1540ms
     × a resumed build run moves nothing 1109ms
     × a third run moves run 2's files into build-run-2 1181ms
     × a name clash in build-run-n fails the start and moves nothing 1026ms
     × context brief --next returns group 1 after the move 1759ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 5 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > workflows start > a new build run moves the earlier run's build files into build-run-1
AssertionError: expected [ 'build-brief-1-1.md', …(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "build-brief-1-1.md",
+   "build-plan-tasks-1-log.md",
+ ]

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1134:37
    1132|     expect(res.code, res.stderr).toBe(0);
    1133|     expect(res.json).toMatchObject({ resumed: false, run: 2 });
    1134|     expect(topLevelBuildFiles(cwd)).toEqual([]);
       |                                     ^
    1135|     expect(fs.readdirSync(path.join(cwd, logDir, "build-run-1")).sort(…
    1136|       "build-brief-1-1.md",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > workflows start > a resumed build run moves nothing
Error: ENOENT: no such file or directory, open '/private/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-start-resume-OPeBCU/docs/plans/202612/logs/1286-rebuilt/build-run-1/build-plan-tasks-1-log.md'
 ❯ read .bkit/core/engine/commands/workflow/workflows.integration.test.ts:28:48
     26|   fs.writeFileSync(path.join(cwd, file), body);
     27| };
     28| const read = (cwd: string, file: string) => fs.readFileSync(path.join(…
       |                                                ^
     29|
     30| const stepDone = (step: string, artifacts: string[]) => ({
 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1155:12

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[2/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > workflows start > a third run moves run 2's files into build-run-2
AssertionError: expected [ 'build-plan-tasks-1-log.md', …(1) ] to deeply equal []

- Expected
+ Received

- []
+ [
+   "build-plan-tasks-1-log.md",
+   "build-summary.md",
+ ]

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1181:37
    1179|     expect(res.code, res.stderr).toBe(0);
    1180|     expect(res.json).toMatchObject({ resumed: false, run: 3 });
    1181|     expect(topLevelBuildFiles(cwd)).toEqual([]);
       |                                     ^
    1182|     expect(fs.readdirSync(path.join(cwd, logDir, "build-run-2")).sort(…
    1183|       "build-plan-tasks-1-log.md",

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[3/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > workflows start > a name clash in build-run-n fails the start and moves nothing
AssertionError: expected +0 not to be +0 // Object.is equality
 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1203:26
    1201|     const res = startBuild(cwd, home);
    1202|
    1203|     expect(res.code).not.toBe(0);
       |                          ^
    1204|     expect(topLevelBuildFiles(cwd)).toEqual(["build-brief-1-1.md", "bu…
    1205|     expect(read(cwd, `${logDir}/build-brief-1-1.md`)).toBe("top level\…

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[4/5]⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.integration.test.ts > workflows start > context brief --next returns group 1 after the move
AssertionError: expected { artifact: null, bytes: +0, …(5) } to match object { group: 1, tasks: [ 1, 2 ] }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "group": 1,
-   "tasks": [
-     1,
-     2,
-   ],
+   "group": null,
+   "tasks": [],
  }

 ❯ .bkit/core/engine/commands/workflow/workflows.integration.test.ts:1247:24
    1245|
    1246|     expect(brief.code, brief.stderr).toBe(0);
    1247|     expect(brief.json).toMatchObject({ group: 1, tasks: [1, 2] });
       |                        ^
    1248|   });
    1249| });

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[5/5]⎯


 Test Files  1 failed (1)
      Tests  5 failed | 10 passed (15)
   Start at  10:17:01
   Duration  35.14s (tests 94%, transform 3%, import 3%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-rjSPvd/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```

## Lint output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:lint:file /Users/christian/Documents/GitHub/bkit/.worktrees/1286-build-rebuilt-issue
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings --no-error-on-unmatched-pattern .bkit/core/engine/commands/workflow/workflows.test.ts

```

## Runner output — `.bkit/core/engine/commands/workflow/workflows.test.ts`

```

> @cbartens/bkit@6.3.0 bkit:test:file /Users/christian/Documents/GitHub/bkit/.worktrees/1286-build-rebuilt-issue
> node scripts/ci/bkit-test-awake.mjs node scripts/ci/bkit-test-file.mjs .bkit/core/engine/commands/workflow/workflows.test.ts


 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1286-build-rebuilt-issue

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts (295 tests | 1 failed) 347634ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 378ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1215ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 236ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 423ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 197ms
     ✓ writes no limits for a workflow with no ask point 180ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 179ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 202ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 432ms
       ✓ a new run in the same chat gets its own session row 218ms
       ✓ names the host with no session field when the host sets no chat-id variable 189ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 410ms
       ✓ workflows start writes a session row with platform unknown when no host is found 409ms
       ✓ a run resumed in another host gets a second session row naming that host 642ms
     ✓ opens the next run after a finished one, and after another workflow's run 219ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 220ms
     ✓ design / plan / build / debug book in the current worktree 264ms
     ✓ refuses when the lock is live, writing no row 166ms
     ✓ --lock-held checks the lock is ours 268ms
     ✓ rejects an unknown workflow 101ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 204ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 401ms
   ✓ bkit workflows start — resume facts (12)
     ✓ a new run has no last step and no open decision 243ms
     ✓ a resumed run prints its last DONE step; a closed decision is not open 219ms
     ✓ an OPEN decision of an earlier run never resurfaces 238ms
     ✓ an OPEN decision mid-build prints its header fields 197ms
     ✓ openDecision carries the Gate header 202ms
     ✓ openDecision carries the Source changed header 189ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 181ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 377ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 168ms
     ✓ openDecision gate is null without the header 169ms
     ✓ openDecision gate ignores a Gate line below the header 169ms
     ✓ reads Test attempt from a tests pause 196ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 2483ms
     ✓ workflows fail before the lock keeps the waiting next label 268ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 494ms
     ✓ merged ship failure preserves label order while replacing stale next labels 660ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1235ms
     ✓ writes no row when status.jsonl does not exist 418ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 429ms
     ✓ aborts a rebase only when one is in progress 965ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 827ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 990ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 930ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1223ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 840ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 940ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 643ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2089ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 661ms
     ✓ --max-exceeded says a handover is due without any sentinel 463ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 366ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 598ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 398ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 219ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 201ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 211ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 231ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 255ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 359ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 385ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 350ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 485ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 375ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 313ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 542ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 392ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2540ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2583ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1424ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1174ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1232ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1234ms
     ✓ skips an error file in the log folder that is a directory 1490ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1626ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1615ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1981ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 991ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 743ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 766ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 461ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 556ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 516ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 289ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 335ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1019ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 360ms
     ✓ bkit workflows fail treats an empty --next-step as absent 293ms
     ✓ a debug run in SOAK mode always needs a handover 546ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1089ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 1279ms
     ✓ workflows fail rejects path-traversal --fid before touching parent directories or writing stats.jsonl outside the repo 147ms
     ✓ workflows fail derives every closed-list cause and validates --cause 5805ms
   ✓ bkit workflows close (37)
     ✓ context peaks (9)
       ✓ records each agent type's peak from the closing Claude Code session 897ms
       ✓ counts subagents of an earlier chat the run's session rows name 700ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1343ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 643ms
       ✓ records no context block, and still closes, outside a Claude Code session 709ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 780ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 768ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 718ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 700ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1131ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 678ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 702ms
     ✓ records ending held and publish false on the workflow-done row 733ms
     ✓ defaults the close row to ending done 694ms
     ✓ refuses an unknown ending 259ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 826ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 747ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 727ms
     ✓ always writes the telemetry, whatever the runtime 688ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 791ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 747ms
     ✓ an unwritable stats path is logged and never fails the close 772ms
     ✓ appends the completeness row before the workflow-done row 683ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 646ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 641ms
     ✓ writes one completeness row per close 1075ms
     ✓ leaves out the previous run's rows that share a second with this run's start 681ms
     ✓ still closes when the completeness check throws 768ms
     ✓ still closes when the completeness row write throws 769ms
     ✓ refuses without status.jsonl and writes nothing 176ms
     ✓ ship: run.pr, size of the squash commit, and coverage 761ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1142ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 665ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 634ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1876ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 840ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1486ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 832ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 828ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 967ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 822ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 686ms
     ✓ --record-step writes the close step's row before workflow-done 509ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 530ms
     ✓ --number without --outbox is a usage error 528ms
     ✓ --flush is ship only 178ms
   ✓ bkit workflows handover (62)
     ✓ --push commits and pushes the record on the feature branch without a handover 744ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 798ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 813ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 799ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 553ms
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 260ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 230ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1806ms
     ✓ --flush with nothing to record commits and pushes nothing 929ms
     ✓ --flush carries the named worktree's logs into the dev commit 1925ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3013ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3569ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3424ms
     ✓ closePr titles the PR by the record it carries 2632ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 16735ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3662ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 3549ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3534ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 3138ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2476ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2447ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2957ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3558ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14274ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2971ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2375ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 3135ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3500ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 2329ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 1549ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2132ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2487ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2128ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2464ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 2177ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3274ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 3122ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2951ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 1893ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1881ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2795ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 2219ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 2252ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 557ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 406ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 545ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 582ms
       ✓ --ref, no push → route stop, no message 392ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 709ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2170ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2279ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1619ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1773ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1413ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1479ms
     ✓ --push on dev never carries a row whose references name another feature 1360ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1298ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2510ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1742ms
     ✓ --push commits in the named worktree, not the checkout it runs from 805ms
     ✓ rejects --push with --flush, and --flush outside ship 131ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 3622ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2293ms
     ✓ preserves unlanded file deletions and ledger additions on close 4476ms
     ✓ preserves dirty work and uncertain branch evidence during close 5603ms
     ✓ preserves a local feature ref changed after its cleanup proof 4074ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2768ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2155ms
     ✓ a close that landed releases the lock 2564ms
     ✓ removes the worktree before it releases the lock 2995ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 3506ms
       ✓ a second refused close for one FID reuses the open ship-close PR 14710ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3689ms
       ✓ closePr refuses when the PR base is unknown 1807ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1291ms
   ✓ bkit workflows promote (7)
     ✓ --resolve prints the highest versioned draft and copies nothing 90ms
     ✓ exits 12 when there is no versioned draft 90ms
     ✓ archives a changed canonical, then writes the highest draft as the canonical 92ms
     ✓ stamps the anchor from the runtime-resolved base commit 120ms
     ✓ stamps the bkit release, and the outdated warning when a newer one is out 172ms
     ✓ promote copies the plan only 115ms
     ✓ rejects a workflow other than design or plan 100ms
   ✓ bkit workflows links (2)
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 226ms
     ✓ names the branch, not the remote-tracking ref, in each URL 263ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 635ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 295ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 343ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 308ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1243ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 435ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 1483ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 558ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 533ms
     ✓ a second run's record does not let this FID's close commit 643ms
     ✓ record is present after workflows close and before the push 1253ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2115ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1714ms
       ✓ a run closed by workflow-failed keeps no parked copy 1897ms
       ✓ a run closed by workflow-done keeps no parked copy 2282ms
       ✓ a FAILED run gets no row 1766ms
       ✓ a DONE run gets no row 1994ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1987ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 258ms
     ✓ the last bkit:ignore-earlier drops every part above it; a comment with no date counts as oldest 772ms
     ✓ a run with no issue holds the prompt alone 471ms
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 1023ms
     ✓ --plan is appended when the file exists and skipped when it does not 334ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 546ms
     ✓ a missing prompt file exits 13 282ms
     ✓ a rebuilt design input keeps the owner-interview record appended after the first build 428ms
     ✓ a grill file that was never appended is appended once, after a blank line 300ms
     ✓ a workflow with no grill file writes exactly the sections 279ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1066ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 818ms
     ✓ puts each --line after the summary, in flag order 696ms
     ✓ refuses --final-return without --summary-file 139ms
     ✓ --summary prints the file and keeps a copy in --outbox 642ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 690ms
     ✓ --summary and --summary-file are exclusive; --summary needs --summary-missing 140ms
     ✓ a missing summary file exits 13 before anything is written 164ms
   ✓ --session-dir on fail / close (3)
     ✓ fail deletes the run's session folder 264ms
     ✓ a folder outside the outbox sessions folder is kept 181ms
     ✓ without --session-dir prints no sessionRemoved 174ms
   ✓ bkit workflows summary (17)
     ✓ passes publish into the summary input 50ms
     ✓ lists ship-failure rows from a run started before their removal 18ms
     ✓ counts an assumed item in an engine file once 40ms
     ✓ summary is FAIL when a plan task is not done 18ms
     ✓ summary is CONCERNS when a deferral was written 16ms
     ✓ a deferral closed later no longer lowers the verdict, while its history stays on disk 17ms
     ✓ recomputes the verdict from resolved work without rewriting the earlier summary event 17ms
     ✓ prints CONCERNS when a Fix now group's fix task and a test-fix FAIL are both resolved 19ms
     ✓ summary recommends /bkit-debug on FAIL 32ms
     ✓ summary reports the last attempt 16ms
     ✓ summary is CONCERNS when a step recorded CONCERNS 16ms
     ✓ a design summary carries the organised design's open questions 17ms
     ✓ ship reads the auto-decision rows of earlier runs in the status file 16ms
     ✓ ship rolls up choice rows written after a resumed ship run started 16ms
     ✓ ship rolls up the settled-question rows of an earlier plan run 16ms
     ✓ refuses a status file with no run of the workflow, and a missing one 3ms
     ✓ workflows summary marks a build from an unreviewed plan as CONCERNS 16ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ start with --session-dir writes the session's link as progress on the workflow-started row 288ms
     ✓ a resumed start with another session keeps the run's first link 382ms
     ✓ start with a session folder that holds no progress id writes the row without progress and records association friction 285ms
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1404ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 510ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1118ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 485ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1761ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 1075ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 642ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 876ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 651ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 1035ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 1578ms
   ❯ artifactLinks (1)
     × leaves out files under build-run-*/ 482ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/commands/workflow/workflows.test.ts > artifactLinks > leaves out files under build-run-*/
AssertionError: expected [ …(3) ] to deeply equal [ Array(1) ]

- Expected
+ Received

  [
+   "docs/plans/202607/logs/12-export-csv/build-run-1/build-plan-tasks-1-log.md",
+   "docs/plans/202607/logs/12-export-csv/build-run-1/build-summary.md",
    "docs/plans/202607/logs/12-export-csv/build-summary.md",
  ]

 ❯ .bkit/core/engine/commands/workflow/workflows.test.ts:8079:38


⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed (1)
      Tests  1 failed | 294 passed (295)
   Start at  10:18:34
   Duration  349.14s (tests 100%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-report-27MJoi/junit.xml
 ELIFECYCLE  Command failed with exit code 1.
```
