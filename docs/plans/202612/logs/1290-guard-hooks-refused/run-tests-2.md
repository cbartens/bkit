
> @cbartens/bkit@6.3.0 bkit:gate:static-unit-integration /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static-unit && pnpm test:integration'


> @cbartens/bkit@6.3.0 bkit:gate:static-unit /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- sh -c 'pnpm bkit:gate:static && pnpm test:coverage:unit && pnpm bkit:test:bats && pnpm bkit:test:awake'


> @cbartens/bkit@6.3.0 bkit:gate:static /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs --shell "pnpm typecheck && pnpm lint && pnpm format:check && pnpm format:tables:check && pnpm bkit:lint:prose && pnpm bkit:slop:delta"


> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> tsc -p tsconfig.test.json


> @cbartens/bkit@6.3.0 lint /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings .bkit/core/engine

Found 0 warnings and 0 errors.
Finished in 1.4s on 413 files with 5 rules using 10 threads.

> @cbartens/bkit@6.3.0 format:check /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> prettier --check .

Checking formatting...
All matched files use Prettier code style!

> @cbartens/bkit@6.3.0 format:tables:check /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/prettier/bkit-insert-ignore.mjs --check .agents docs README.md .bkit/instructions.md .bkit/shared .bkit/core/.agents .bkit/core/docs .bkit/core/.bkit


0/156 files need formatting

> @cbartens/bkit@6.3.0 bkit:lint:prose /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> bkit ci prose --glob='.agents/*.md' --glob='.bkit/core/.bkit/*.md' --glob='.bkit/core/workflows/**/*.md' --glob='.bkit/core/prompts/**/*.md' --glob='.bkit/core/.agents/*.md' --glob='.bkit/core/docs/**/*.md' --glob='.bkit/templates/**/*.md' --glob='docs/*.md' --glob='*.md'


 .agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/.agents/rules.md
 36:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 


 .bkit/core/prompts/bkit-design-generate.md
 42:138  warning  Verbose: use 'to' instead of 'in order to'.  Bkit.Verbose 

✖ 0 errors, 3 warnings and 0 suggestions in 153 files.
passed: true
skipped: null
files: 153

> @cbartens/bkit@6.3.0 bkit:slop:delta /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> bkit ci slop

[bkit-ci] base 83f66f68d2b0802dd30655eefd7abd6eb91c3e07 (83f66f68d2b0802dd30655eefd7abd6eb91c3e07) vs working tree
[bkit-ci] added 0, resolved 0, worsened 0; net findings 0, net score 0.00
[bkit-ci] OK — no net-new or worsened findings (baseline line-shifts ignored).
passed: true
skipped: null
baseRef: 83f66f68d2b0802dd30655eefd7abd6eb91c3e07
base: 83f66f68d2b0802dd30655eefd7abd6eb91c3e07
added: 0
resolved: 0
worsened: 0
netFindingCount: 0
netScore: 0
findings: []

> @cbartens/bkit@6.3.0 test:coverage:unit /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
> node scripts/ci/bkit-test-awake.mjs vitest run -c vitest.unit.config.ts --coverage --coverage.reportsDirectory=coverage/unit --exclude '**/*.integration.test.ts' --coverage.include='.bkit/core/engine/{cli,commands/analysis,install/cloud-env,commands/comply,commands/install/install,commands/launch,install/manifest,install/managed-block,shared/package-roots,shared/protected-paths,checks/after/index,checks/after/auth,checks/after/ci-yml,checks/after/github,checks/after/managed,checks/after/tools,checks/after/suppression,checks/before/index,checks/before/context-fetch,checks/before/env,checks/before/files,checks/before/mcp,checks/before/repo,checks/before/version,ledgers/status,ledgers/telemetry,install/write,install/placeholders,install/template-copies,render/trackers,render/hosts,render/models,commands/install/uninstall,commands/install/upgrade,install/version-file,tools/instructions,tools/cli-doc}.ts' --coverage.include='.bkit/core/engine/commands/**/*.ts' --coverage.include='.bkit/core/engine/shared/{settings,package-json,package-manager,timeouts}.ts'


 RUN  v5.1.2 /Users/christian/Documents/GitHub/bkit/.worktrees/1290-guard-hooks-refused
      Coverage enabled with v8

stderr | .bkit/core/engine/commands/workflow/workflows-close.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/workflows-close.test.ts (120 tests) 182888ms
   ✓ bkit workflows fail (60)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 5303ms
     ✓ workflows fail before the lock keeps the waiting next label 485ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 711ms
     ✓ merged ship failure preserves label order while replacing stale next labels 476ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 1524ms
     ✓ writes no row when status.jsonl does not exist 794ms
     ✓ leaves a lock it never got in place (the Step 1 refusal path) 833ms
     ✓ aborts a rebase only when one is in progress 1466ms
     ✓ failState aborts an in-progress rebase in a registered linked worktree outside .worktrees 1328ms
     ✓ failState writes workflow-failed to status.jsonl in a registered linked worktree outside .worktrees without dirtying main 1136ms
     ✓ failState does not abort a rebase in an unrelated repository at a stale worktree path 1340ms
     ✓ failState writes workflow-failed to status.jsonl restored by abortRebase in a registered linked worktree outside .worktrees 1570ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 1010ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 1361ms
     ✓ clears .rebase-failed inside the worktree it was created in, and says a handover is due 1083ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 2218ms
     ✓ clears ship's .deferred-blocked in the worktree being shipped 924ms
     ✓ --max-exceeded says a handover is due without any sentinel 656ms
     ✓ without --token changes nothing: the failure came before Step 1 locked 630ms
     ✓ treats empty --fid / --token / --month (placeholders not held yet) as absent 597ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 783ms
     ✓ a failed issue under {"tracker":{"default":"linear"}} moves to review status "In Review" 310ms
     ✓ a failed issue under {"tracker":{"default":"linear","linear":{"review":"Code Review"}}} moves to review status "Code Review" 313ms
     ✓ a failed issue under {"tracker":{"default":"jira"}} moves to review status "In Review" 401ms
     ✓ a failed issue under {"tracker":{"default":"jira","jira":{"review":"QA"}}} moves to review status "QA" 348ms
     ✓ a failed issue under {"tracker":{"default":"github"}} moves to review status null 341ms
     ✓ rewrites the error and stderr files with configured secret values redacted and stderr cut to 20 lines 631ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 613ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 537ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 617ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 651ms
     ✓ keeps npm_ environment names and ASIA- or AKIA-led words that are not token-shaped 443ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 622ms
     ✓ redacts a private-key body whose BEGIN or END line is missing from the error and stderr files 670ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 2870ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 2849ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 1422ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 1390ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 1229ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 1377ms
     ✓ skips an error file in the log folder that is a directory 1385ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 1347ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 1305ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 1338ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 507ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 553ms
     ✓ redacts the password of a URL with an empty user name from the error and stderr files 530ms
     ✓ redacts a Bearer value in a quoted or JSON Authorization header from the error and stderr files 528ms
     ✓ writes the stderr file with the checkout path made relative and the home directory as ~ 429ms
     ✓ prints the failure comment from --error-file, naming a lock it could not remove 598ms
     ✓ bkit workflows fail --next-step adds a Next step line to the failure comment and prints nextStep 441ms
     ✓ bkit workflows fail refuses a multi-line, non-/bkit- or markdown-carrying --next-step before any write 473ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 1355ms
     ✓ bkit workflows fail refuses an unsubstituted --next-step placeholder with the --next-step refusal exit 546ms
     ✓ bkit workflows fail treats an empty --next-step as absent 524ms
     ✓ a debug run in SOAK mode always needs a handover 888ms
     ✓ workflows fail writes cause and step on workflow-failed and appends a failed outcome row 1852ms
     ✓ workflows fail after a prior finished run does not inherit its workflow-started timestamp or overwrite its failed outcome row 2142ms
     ✓ workflows fail derives every closed-list cause and validates --cause 8665ms
   ✓ bkit workflows close (38)
     ✓ context peaks (10)
       ✓ records each agent type's peak from the closing Claude Code session 788ms
       ✓ counts subagents of an earlier chat the run's session rows name 686ms
       ✓ workflows close and workflows fail write five-way splits, activeSpans and testsLock on outcome rows 1602ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 705ms
       ✓ closeWorkflow records measured idle minutes on every host the reader returns records for, and null fail-open otherwise 1773ms
       ✓ records no context block, and still closes, outside a Claude Code session 796ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 802ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 940ms
       ✓ closeWorkflow writes compaction counts to outcome context and logs undelivered advice rows on stderr 989ms
       ✓ closeWorkflow logs undelivered advice only for unclosed rows and stays silent for rows closed by a delivered row 893ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 1556ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 815ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 886ms
     ✓ records ending held and publish false on the workflow-done row 805ms
     ✓ defaults the close row to ending done 911ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 933ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 884ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 971ms
     ✓ always writes the telemetry, whatever the runtime 826ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 636ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 840ms
     ✓ an unwritable stats path is logged and never fails the close 828ms
     ✓ appends the completeness row before the workflow-done row 1072ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 1035ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 765ms
     ✓ writes one completeness row per close 1300ms
     ✓ leaves out the previous run's rows that share a second with this run's start 694ms
     ✓ still closes when the completeness check throws 813ms
     ✓ still closes when the completeness row write throws 775ms
     ✓ ship: run.pr, size of the squash commit, and coverage 915ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 1485ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 890ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 816ms
     ✓ workflows close persists sanitized outcome.unsticks from manager directed-fix rows, omits it when none occurred, and preserves it across restateOutcome 1915ms
     ✓ workflows close and summary use Date.parse active-run scoping, sort merge=union out-of-order commits chronologically, and deduplicate identical directed-fix rows 809ms
     ✓ workflows summary and close select the latest workflow-started chronologically across timezone offsets and fractional seconds 1552ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 890ms
     ✓ --message never commits the bkit.workflows.worktrees.copy entries (.env) 881ms
     ✓ --message commits when bkit.workflows.worktrees.copy names a path outside the checkout 1058ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 882ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 881ms
     ✓ --record-step writes the close step's row before workflow-done 616ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 712ms
     ✓ --number without --outbox is a usage error 666ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 3401ms
     ✓ preserves unlanded file deletions and ledger additions on close 6553ms
     ✓ preserves dirty work and uncertain branch evidence during close 6072ms
     ✓ preserves a local feature ref changed after its cleanup proof 4958ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 2949ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 2785ms
     ✓ a close that landed releases the lock 3378ms
     ✓ removes the worktree before it releases the lock 3668ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 4532ms
       ✓ a second refused close for one FID reuses the open ship-close PR 16552ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 7853ms
       ✓ closePr refuses when the PR base is unknown 3937ms
     ✓ leaves a worktree no workflow created, and its branch, in place 3640ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (316 tests) 188403ms
   ✓ reviewer repair paths (11)
     ✓ preserves a shorter fenced example inside a longer Markdown quote 722ms
     ✓ requires content in an unfinished list section before recording the review 460ms
     ✓ accepts an ordinary status example as evidence in a completed reviewer report 437ms
     ✓ preserves comment examples, completed comments and explicitly allowed None 488ms
     ✓ accepts section suffixes and ignores commented completion sections 885ms
     ✓ keeps redirected reviewer files and parents ineligible for repair 405ms
   ✓ interrupted reviewer reports (7)
     ✓ requires copied context while repairing only the authored review 571ms
     ✓ repairs two unfinished siblings individually before recording the review 1055ms
     ✓ re-asks for missing and empty reviewer reports without writing status 712ms
     ✓ refuses header-only and truncated reports for every scoped reviewer 5672ms
     ✓ requires nonempty unfenced reviewer sections 768ms
     ✓ repairs one review in place and completes the original attempt once 454ms
   ✓ test-round completion evidence (7)
     ✓ finishes local runner evidence containing ordinary pending status text 495ms
     ✓ requires the recorded local test artifact when capture is derived 765ms
     ✓ requires local evidence for the Build producer named by its clamp log 1923ms
     ✓ finishes an empty changed test scope with no named artifact 438ms
     ✓ finishes validated CI evidence rounds without local clamp records 774ms
     ✓ finishes a CI round only with its own failed job count 950ms
   ✓ progress command output (4)
     ✓ finish prints progressLine 488ms
   ✓ bkit steps done (24)
     ✓ captures parentSha first, writes the row, then commits on top of it 591ms
     ✓ done --group writes group on the row 513ms
     ✓ --attempt=next advances with each row, so the next parentSha differs 782ms
     ✓ carries extra fields, parsed as JSON when they are JSON 427ms
     ✓ reports a failed commit with exit 8 without writing the row 514ms
     ✓ a failed commit leaves no row staged in the index 495ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 834ms
     ✓ a failed commit keeps a caller-staged path that a bracketed new path glob-matches 635ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 604ms
     ✓ a failed first-row commit keeps a row another writer appended during the commit 575ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 583ms
   ✓ bkit steps gate (8)
     ✓ passes after done wrote the row for the artifact 592ms
     ✓ --ref reads the status file as committed on that ref, not from disk 507ms
     ✓ --ref exits 3 when the ref does not carry the status file 641ms
     ✓ fails on a placeholder left in the artifact 455ms
     ✓ fails when the row's verdict differs from the artifact's 430ms
     ✓ fails when the row does not list the artifact, or carries another attempt 414ms
     ✓ fails on a missing artifact 585ms
   ✓ status row field names (5)
     ✓ writes attempt 0 rather than dropping it 438ms
   ✓ bkit steps gate checks attempt / scope where the step writes them (8)
     ✓ passes attempt 0, and gate --attempt=0 matches it 329ms
     ✓ fails a run-tests row missing its scope, and an empty scope 573ms
     ✓ steps finish records attempt and scope on a build-holistic-gate row 358ms
   ✓ bkit steps finish (33)
     ✓ preserves challenge findings in the event when a later round overwrites the report 381ms
     ✓ records each challenge finding's goal in the step row's snapshot 398ms
     ✓ steps finish refuses route=continue that decisions skip would refuse 819ms
     ✓ steps finish build-decision refuses route=continue when git diff shows modified source despite Source changed false 1040ms
     ✓ steps finish --attempt-of=build-decision:next records the decision number counters derive gave after a superseded unfinished pause 830ms
     ✓ reads the agent's header, derives the attempt, writes and commits the row, prints the comment 760ms
     ✓ --derived-artifact (13)
       ✓ keeps derived paths out of authored readers while recording and linking them 621ms
       ✓ keeps derived text out of comment bodies and commit descriptions 780ms
       ✓ rejects overlapping artifact roles after attempt expansion 347ms
       ✓ rejects filesystem aliases across authored and derived roles 373ms
       ✓ requires copied evidence without reading it as authored content 398ms
       ✓ refuses missing and empty required copied evidence before a row is written 364ms
       ✓ a --derived-artifact holding a whole-line PENDING passes and is recorded 398ms
       ✓ a missing --derived-artifact is skipped and not recorded 424ms
     ✓ pairs agents with artifacts by position: worst verdict, failures summed 450ms
     ✓ a true | false header field is true when any agent sets it true 485ms
     ✓ text output leaves out the row and passing checks, and prints parentSha 404ms
     ✓ finishes debug-failure-remediate without a Strategy header 449ms
     ✓ --attempt=next counts this step's DONE rows; --count-field derives another counter 495ms
     ✓ fills <done> from the artifact's first DONE line, else the fallback 828ms
     ✓ --docs-only refuses a step that wrote outside docs/plans/ (exit 9) 439ms
     ✓ --commit=auto never stages a copied-in worktree.copy file 964ms
     ✓ --docs-only does not count a copied-in worktree.copy file as outside docs/plans/ 1293ms
     ✓ --commit=auto commits when a copied-in worktree.copy entry is gitignored (#700) 893ms
   ✓ bkit steps finish --post (4)
     ✓ posts, records the engine-action row before the step row, and commits both 1283ms
     ✓ a re-run of the same step and body is deduped: nothing posted again 1751ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 1084ms
     ✓ --post needs --number; without --post there is no tracker key 745ms
   ✓ bkit steps gate — placeholders, FID, derived attempt (10)
     ✓ --issue (7)
       ✓ gate --issue="" fails the fid check for a non-slug FID and passes 123-fix under github 396ms
       ✓ gate with --issue=<id> requires the tracker shape and a tracker issue id 797ms
       ✓ gate with --issue absent is unchanged: the tracker shape alone 626ms
       ✓ gate --fid=123-foo --issue=456 fails: the FID embeds another issue 493ms
     ✓ --attempt-of checks the row carries the derived counter 418ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 856ms
     ✓ writeStepRow refuses when a recorded path changed 1062ms
     ✓ writeStepRow exits 14 with no row and no commit when the run has no record on dev 401ms
     ✓ writeStepRow appends its commit sha to the record 783ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 837ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ refuses the execute step when a planned test file's blob differs from the row, exit 11, naming the files 383ms
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 765ms
     ✓ locks the planned test case, not its file: an edit to another test of the file passes 735ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 972ms
     ✓ refuses an edit to the planned test case, exit 11, naming the test, and appends an agent-rework friction row 426ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 1273ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 959ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 808ms
     ✓ refuses a build-plan-tests step whose diff changes a file no TEST FIRST line of the group names, exit 15 442ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 1309ms
     ✓ refuses the execute step when it changes another group's planned test, exit 11 614ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 563ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 586ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 632ms
     ✓ the tests step's finish passes its own group's and taken-over tests 1029ms
     ✓ refuses a code step whose BLOCKED line names its changed planned test 431ms
     ✓ refuses a changed planned test named by its last segment in a BLOCKED line 451ms
     ✓ refuses a gaps-remediate step whose Gap BLOCKED line names the changed planned test 431ms
     ✓ refuses only the changed test when a BLOCKED line also names an unchanged one 516ms
     ✓ refuses all changed planned tests whether a BLOCKED line names them 499ms
     ✓ the refusal names the recorded baseline to restore 492ms
     ✓ refuses a later code step that changes a BLOCKED change again 594ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 545ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 1109ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 663ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 521ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 600ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 466ms
     ✓ the same contradicted finish run again adds no second task or row 760ms
     ✓ exit 11 adds a takeover while the owning task is open 472ms
     ✓ a mixed refusal names both tests and words the problem for each kind 599ms
     ✓ a chain of takeovers gives one contradiction, from the latest owner 719ms
     ✓ refuses a code step whose BLOCKED-named change renames a planned test away, exit 11 557ms
     ✓ preserves the baseline blob in a legacy additive change record 585ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 907ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 694ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 846ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 815ms
     ✓ a changedTests record on a non-code-step row does not move the lock's baseline 437ms
     ✓ the exit 11 refusal says verify reads a BLOCKED change's added lines 415ms
     ✓ latest owner follows plan order when an earlier group holds a higher-numbered Decision Pause task 565ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 719ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 1046ms
     ✓ tests-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show 585ms
     ✓ refuses a bkit.workflows.plan.tasks edit with exit 13 before allocating takeovers or writing plan and status 960ms
   ✓ bkit steps finish — the attempt matches the saved artifacts (3)
     ✓ passes the highest saved attempt, and ignores another group's artifacts 561ms
     ✓ does not count an artifact the run found committed when it started 649ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (6)
     ✓ refuses (exit 13) a commit that would change a bkit.workflows key, naming it 321ms
     ✓ refuses (exit 13) a commit that would change bkit.testing.maxLoadPerCore, naming it 371ms
     ✓ commits a bkit.testing.maxLoadPerCore written at the default a missing key already means 665ms
     ✓ commits a bkit.workflows change that only rewords comments 654ms
     ✓ commits a package.json change outside bkit.workflows 615ms
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 889ms
   ✓ bkit steps finish (28)
     ✓ checks Failures against the ## CRITICAL items and ignores OPTIONAL ones 323ms
     ✓ does not count a fenced line under ## CRITICAL as an item 318ms
     ✓ a fenced ## line under ## CRITICAL does not end the section 335ms
     ✓ counts numbered items under ## CRITICAL 317ms
     ✓ counts plus items under ## CRITICAL 308ms
   ✓ required sections in every agent's report (24)
     ✓ finishes a filled bkit-debug-failure-diagnose report 313ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 1430ms
     ✓ the gaps-remediate and holistic steps build the output too 2796ms
     ✓ a repo with no bkit:generate script runs nothing and a stale-output hook still exits 8 788ms
     ✓ an empty bkit:generate script counts as undeclared 849ms
     ✓ a step that is not a code step never runs bkit:generate 757ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 1700ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 1681ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 1642ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 924ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 1531ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 1232ms
     ✓ --commit=none does not run bkit:generate 305ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 1101ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1562ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 1118ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 1105ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1664ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 4586ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 2724ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 2526ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 2622ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 2895ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 2712ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 3029ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 3088ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 2639ms
     ✓ refuses steps done for build-plan-tests in the build workflow 414ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 1162ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 2719ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 1158ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 693ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 1048ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 891ms
   ✓ bkit steps finish — compaction advice (7)
     ✓ steps finish appends compaction advice sentence to comment and progressLine and commits advice row 1922ms
     ✓ steps finish carries an unposted advice sentence to the next posted step comment and writes delivered 1971ms
     ✓ steps finish advises when active and skips compaction advice while rebase is paused or kill switch is off 2042ms
     ✓ steps finish records unreadable advice row and stderr line once per chat without failing the step 1533ms
     ✓ steps finish fails open when compaction advice throws, logging fail-open stderr and keeping step commit intact 1088ms
     ✓ steps finish advises on an over-window fixture while steps done and steps gate stay silent 1576ms
     ✓ steps finish reads bkit.providers.autoCompactWindow from repo root when invoked from a subdirectory 1021ms
   ✓ steps finish build-challenge shared findings (9)
     ✓ steps finish writes challengeFindings with id, key, confidence, and no status and re-asks with exit 6 on out-of-set confidence 662ms
     ✓ steps finish warns and appends best-effort friction row when all findings omit confidence 1104ms
     ✓ steps finish excludes same-round attempts from priorIds on a reformat retry 345ms
     ✓ steps finish writes reviewFindings snapshot with P ids for plan-review and prints unmarkedConfidence 454ms
     ✓ steps finish preserves round-1 plan reviewFindings in status.jsonl and matches round-2 Prior after report files are overwritten 826ms
     ✓ steps finish writes reviewFindings snapshot with D ids for design-review without requiring a Failures count 509ms
     ✓ steps finish scrubs secrets, credentialed URLs, and home paths from reviewFindings written to status.jsonl 529ms
     ✓ steps finish plan-review keeps finding title and location words that only match a non-secret session env value 467ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (232 tests) 189867ms
   ✓ bkit branches parse (2)
     ✓ parses explicit and existing branch tokens without consuming URLs 874ms
     ✓ rejects missing explicit and ambiguous existing branch selections 826ms
   ✓ branches rebase: classification (32)
     ✓ reads the embedded docs from the script's assignment, and none when it is empty or absent 339ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 1265ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 1460ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 1220ms
     ✓ a refused --continue carries git's own reason 1344ms
     ✓ --file records nothing for a refused rebase 987ms
     ✓ refuses a code conflict and aborts the rebase on the spot 873ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 1111ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 911ms
     ✓ produces byte-identical output to merge=union 1849ms
     ✓ restores a trailing newline so the next append starts on its own line 1105ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 1075ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 1596ms
     ✓ refuses a union that leaves a line which is not JSON 912ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 1276ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 1347ms
     ✓ refuses a lockfile whose regenerate command fails 907ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1811ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 1713ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 1655ms
     ✓ refuses and aborts when both sides changed the hand-written region 975ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 1141ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 1371ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 1811ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 1081ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 1242ms
     ✓ refuses and aborts when a side deleted the install record 902ms
     ✓ refuses a conflicted doc the repo's script does not list 895ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 762ms
     ✓ removes a stale sentinel when the rebase succeeds 1154ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 1396ms
     ✓ resolves a conflict in each of two replayed commits across rounds 1329ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 1307ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 1787ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 1355ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 1330ms
     ✓ refuses another feature's plan log and names the rule in the reason 902ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 895ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 1268ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 1235ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 873ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 1242ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 922ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 1383ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 924ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 1154ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 1146ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 1421ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 1755ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 622ms
       ✓ skips (12) with no anchor 631ms
       ✓ skips (12) when the base is unreachable in this clone 694ms
       ✓ skips (12) when nothing landed since the base 718ms
       ✓ runs (0) with the landed path count once dev moved 986ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 637ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 721ms
         ✓ compares with origin/dev when local dev is behind it 971ms
         ✓ names the ref it skipped on when local dev and origin/dev match 563ms
         ✓ errors (2) when --against is given as well 482ms
   ✓ branches push (22)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 944ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 615ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 821ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 1185ms
     ✓ pushBranch records branches-push test-span from a subdirectory and on shared dev with multiple active status logs 2234ms
     ✓ runs exactly one git push 960ms
     ✓ --set-upstream records the upstream 857ms
     ✓ refuses with no branch checked out 692ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1706ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 2534ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 617ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 845ms
     ✓ --mode=abort pushes when the branch has no open PR 785ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 646ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 584ms
     ✓ --open-pr carries the MCP answer and skips gh 883ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ replay build callback cherry-picks exactly the recorded SHAs 1152ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 1463ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 2902ms
     ✓ skip-ci HEAD on the replay is refused 1126ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 2372ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ an up-to-date branch is a no-op 836ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 1443ms
     ✓ a fetch that fails exits 10 576ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 785ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ scan-diff does not let unrelated additions hide a… 637ms
     ✓ scan-diff attributes deletion to its old test ins… 669ms
     ✓ scan-diff consumes each moved assertion once and … 720ms
     ✓ scan-diff does not match identical assertions fro… 712ms
     ✓ scan-diff does not match the same leaf test name … 645ms
     ✓ scan-diff does not match a same-named test with d… 745ms
     ✓ scan-diff does not match a same-named test with c… 734ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 748ms
     ✓ --paths with no match exits 1 654ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 498ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 1075ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 1384ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ scan-diff exits 0 on a diff that adds no disabled test 905ms
     ✓ scan-diff ignores a removed comment in a test file 965ms
     ✓ scan-diff ignores an assertion moved within the file 883ms
     ✓ scan-diff still reports a removed assertion 906ms
     ✓ scan-diff reports an assertion re-added only outside the test file 889ms
     ✓ scan-diff finds an added pytest mark skip 1010ms
     ✓ scan-diff finds an added unittest skip 881ms
     ✓ scan-diff finds an added bare skip call 953ms
     ✓ scan-diff ignores a quoted skip in a documentation file 890ms
     ✓ scan-diff ignores a marker literal in a non-test source file 882ms
     ✓ scan-diff ignores an assertion whose expectation changed 873ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 927ms
     ✓ scan-diff reports a deleted test file 889ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 666ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ reports undeclared and runs nothing with no scripts 1079ms
     ✓ reports undeclared and runs nothing with an empty script 995ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 1066ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 1390ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 927ms
> [bkit] TRUNCATED HERE — 74 lines omitted. Dropped content was NOT read.
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 1221ms
     ✓ saves the failed job count without the capstone job 338ms
     ✓ a CI selection keeps the failed job names, capstone left out 692ms
     ✓ counts the capstone job when it is the only failed job 315ms
     ✓ saves no failed job count when no job failed 342ms
     ✓ filters branch and PR discovery by configured workflow and exact head 793ms
     ✓ freezes explicit workflow run attempt and all failed job pages 368ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1687ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1733ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ refuses green CI when dev advanced beyond the validated code head 1725ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 1622ms
     ✓ checks the named repository base and fails closed on missing evidence 695ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 427ms
     ✓ rejects MCP green runs from another workflow at the same head 545ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ --validated carry-forward (17) (6)
       ✓ bookkeeping-only commits on a green head pass without CI at the head 682ms
       ✓ the validated sha's own CI still has to be green (failed -> 12) 331ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1126ms
   ✓ bkit runs dispatch (21)
     ✓ dispatched: a lane check on the pushed head within the budget; no reason, no re-trigger 606ms
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 843ms
     ✓ a failed re-trigger push names the cause in the log 513ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 1123ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 1778ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 805ms
     ✓ timeout-dirty: no run and the pushed head carries a suppressor — never re-triggers a dirty head 617ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 827ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 761ms
     ✓ a blocked sleep hands the poll to the agent (81); the turn loop's recorded find resumes as dispatched 412ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 991ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ re-trigger on dev with a record never commits a foreign staged path 1266ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 1286ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 704ms
     ✓ re-trigger on dev only uses the record of its own FID 320ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 384ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 2031ms
   ✓ bkit runs context (21)
     ✓ prints ref (#N on GitHub) and the labels the engine reads; a failed read is null 361ms
     ✓ CI: the open PR, the CI run at its head, and the FID from the PR-body marker 319ms
     ✓ CI falls back to the feat/{FID} branch when the body has no marker 384ms
     ✓ CI refuses a PR that is not open (7) and a head with no CI run (8) 411ms
     ✓ debug: the failed test run behind a newer run of another workflow is returned 434ms
     ✓ debug: a failure test run is a failed run 475ms
     ✓ debug: a timed_out test run is a failed run 383ms
     ✓ debug: a startup_failure test run is a failed run 419ms
     ✓ ship: the test workflow's run is returned, not an unrelated workflow's run listed first 446ms
     ✓ ship: no run of the test workflow at the head exits 8 and names the workflow and commit 310ms
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 685ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 411ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 827ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 612ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 602ms
     ✓ --file and --step go together 457ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 3168ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 741ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 652ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 567ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 558ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 778ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 596ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 607ms
> [bkit] TRUNCATED HERE — 58 lines omitted. Dropped content was NOT read.
     ✓ --list-stray names untracked and modified paths outside the run's logs, and writes nothing 606ms
     ✓ --list-stray on dev reports shared: true; it refuses --push alongside 589ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 2967ms
     ✓ --flush with nothing to record commits and pushes nothing 1602ms
     ✓ --flush carries the named worktree's logs into the dev commit 3049ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 3213ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 3787ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 3300ms
     ✓ closePr titles the PR by the record it carries 3495ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 17338ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3957ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4946ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 2826ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2748ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 2789ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2998ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2998ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4036ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 14515ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 2893ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 2817ms
> [bkit] TRUNCATED HERE — 33 lines omitted. Dropped content was NOT read.
     ✓ --push on dev refused keeps the record in the checkout and exits 10 2465ms
     ✓ --push commits in the named worktree, not the checkout it runs from 1169ms
     ✓ workflows handover carries the failed outcome row from a shared checkout 6416ms
   ✓ bkit workflows promote (7)
     ✓ archives a changed canonical, then writes the highest draft as the canonical 304ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ lists the feature's docs and this workflow's logs on the ref, and prints the close comment 459ms
     ✓ names the branch, not the remote-tracking ref, in each URL 424ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 941ms
     ✓ fail --post prints the rule delta and no full set after a failed label read 466ms
     ✓ fail --post: needs --step-number; tracker none is skipped, exit unchanged 397ms
     ✓ fail --post writes bkit:failed onto the labels it reads, and the review state 370ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 1667ms
     ✓ links --post posts the close comment once: an identical latest comment is not posted again 599ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 2822ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 2992ms
       ✓ a run closed by workflow-failed keeps no parked copy 2577ms
       ✓ a run closed by workflow-done keeps no parked copy 2737ms
       ✓ a FAILED run gets no row 2598ms
       ✓ a DONE run gets no row 3059ms
     ✓ failed handover from dev removes the record and keeps recorded paths 2489ms
   ✓ bkit workflows input (10)
     ✓ writes {workflow}-input-{run}.md: the prompt, the description, each human comment dated 376ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
   ✓ bkit workflows close — build.planReviewed (1)
     ✓ workflows close records build planReviewed false when assumed and true when owner reviewed 1659ms
   ✓ bkit workflows start & fail — manager escalate limits and Failure Path hand-off (10)
     ✓ workflows start freezes valid bkit.workflows.<workflow>.escalate into workflow-started.limits and omits it when absent 653ms
     ✓ workflows fail stops before Failure Path with handoff manager in managed run while keeping unmanaged and pre-lock runs unchanged 1454ms
     ✓ workflows fail stops with handoff owner and question at cap when ask is true 607ms
     ✓ workflows fail enters Failure Path when manager declined or cap used up with ask false 1972ms
     ✓ workflows fail exits 17 loudly in managed run when escalate setting is missing 651ms
     ✓ workflows fail rejects path-traversal --fid before resolving worktree or escalate settings 384ms
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked parent directories 725ms
     ✓ workflows fail enforces managed ship handoff when invoked from the main checkout while ship status lives in the feature worktree 535ms
     ✓ workflows fail emits a grantCommand --file path that succeeds when executed from the caller checkout for a feature worktree 662ms
     ✓ workflows fail keeps --file relative in grantCommand when a feature worktree exists while status lives in the main checkout 833ms
   ✓ artifactLinks (1)
     ✓ leaves out files under build-run-*/ 322ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
   ✓ a newer debug run prevents a completed build from supplying its slop base 1226ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 5936ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 2247ms
   ✓ Darwin helper clock identity (5)
     ✓ preserves a persisted helper budget when the Darwin boot timestamp adjusts 384ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ tests run defaults --lock-wait-s from BKIT_LOCK_WAIT_S and rejects a bad value with exit 2 415ms
     ✓ PASS: runs the gate through the package runner, saves stdout and stderr to the log 321ms
     ✓ FAIL: a non-zero exit is a FAIL verdict, exit 1, and the log is still saved (build saved none) 313ms
     ✓ exit 127 from the gate could not run: exit 4, verdict null, never FAIL (#498) 313ms
     ✓ exit 126 from the gate could not run: exit 4, verdict null, never FAIL (#498) 337ms
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 623ms
   ✓ bkit tests run — failures from JUnit reports (6)
     ✓ sums failing and erroring cases across every XML file in the report folder; skipped never counts 345ms
     ✓ FAIL whose reports hold no failing case: failures null (the gate failed outside its reported tests) 310ms
     ✓ PASS is 0 failures with or without reports 679ms
     ✓ clears a previous attempt's reports before the gate runs 358ms
     ✓ hands the gate the report folder as an absolute BKIT_TEST_REPORT_DIR 305ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ exit 5 when the artifact cannot be written; the verdict is still printed 439ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 1201ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 450ms
     ✓ numbers runs within the workflow's active run and per step 1488ms
     ✓ tests run --file records the tested snapshot on its test-run row 593ms
     ✓ a FAIL test-run row records each failing case as file and name 575ms
     ✓ a PASS test-run row records no failed tests 1261ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 634ms
     ✓ preserves the formal result when local evidence capture is unavailable 1783ms
   ✓ bkit tests run --changed-since (21)
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1359ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1222ms
     ✓ --since-pass-of skips failing runs and steps it does not name 1796ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1200ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 764ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 912ms
     ✓ changed-since refuses a sha that names no commit 400ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 941ms
     ✓ a deleted file that no file mentions passes and the log says so 625ms
     ✓ a failed importer search runs the whole check 804ms
     ✓ --changed-since=feature-base starts at the feature's start commit 906ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 623ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ a passing required push gate records a receipt 586ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 532ms
     ✓ a failing required push gate leaves the failed marker 488ms
     ✓ uncommitted code blocks the receipt until it is committed 1015ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 667ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ a planned test that passes is a vacuous gap, exit 1 362ms
     ✓ a planned test absent from a loaded report is a missing gap 339ms
     ✓ a file that fails to load is a red of kind red-not-loaded 523ms
     ✓ a file that ran but whose report holds only a case named after the file is a missing gap per planned test 318ms
     ✓ a report with no cases is red-not-loaded even when the run printed a planned name 311ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 633ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 775ms
     ✓ an undeclared bkit:lint:file is noted, and the red still runs 364ms
     ✓ a planned test file that does not exist is a missing gap with no run; a runner that cannot run is exit 4 417ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 1366ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 571ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 587ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 885ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 662ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 711ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 726ms
     ✓ green with no gaps prints verdict PASS and an empty gaps 416ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 860ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 521ms
     ✓ green: lists each gap kind, with the runner output 506ms
     ✓ test exceptions (7)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 1164ms
       ✓ green keeps an excepted existing test that fails as not-green 401ms
       ✓ green refuses an exception-only task from a workflow step commit: exception-refused, verdict FAIL 458ms
       ✓ green clears an exception-only task from a human commit 406ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 608ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 574ms
     ✓ refuses tests red after holistic or failure remediation without an open build-plan-tests row 483ms
     ✓ does not collapse distinct uncommitted, status, or group build-plan-tests rows that share parentSha and second 432ms
     ✓ tests red and tests green preserve lockWaitMs and zero testMs when the file runner hits a tests-lock wait or refusal 1520ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ retries status append lock when a competing holder releases between stat and read 527ms
     ✓ refuses to append a test-run row unlocked when the status lock stays held past timeout 426ms
     ✓ reports its own execution logBytes even when a concurrent run replaces the shared compatibility log 491ms
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 491ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ within one run, a change after the red is touched even when it is committed 453ms
     ✓ within one run, a red that updated a test the run start held stays the baseline 405ms
     ✓ an earlier run that failed after its red keeps the red as the baseline for the edit its abort committed 606ms
     ✓ an unreadable run-start commit keeps the red as the baseline of an unchanged test 471ms
     ✓ an unreadable run-start commit keeps the red as the baseline of a test this run deletes 469ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ challenge gate writes a challenge-gate row 762ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 1229ms
     ✓ challenge gate measures against the local origin/dev when the fetch fails 502ms
     ✓ challenge gate without --base sizes only the branch's own lines 681ms
   ✓ bkit challenge merge — shared findings integration (17)
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 52689ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ path containing a space is staged and committed 446ms
     ✓ nothing changed: exit 0, 'nothing to commit', no new commit 301ms
     ✓ staging failure: exit 4 and no commit is created, no false success 316ms
     ✓ a leftover *.bkit-lock in a run's log folder is not staged by the bookkeeping commit 468ms
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 505ms
> [bkit] TRUNCATED HERE — 66 lines omitted. Dropped content was NOT read.
     ✓ an agent revision of an owner decision key is refused before any write 474ms
     ✓ Integration: append to the run summary (3)
       ✓ an in-run decision append without --operation finishes a failed journal link on retry without a second revision 399ms
       ✓ real appended decision revisions reach only their run summary after resume 1528ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (81 tests) 6218ms
> [bkit] TRUNCATED HERE — 11 lines omitted. Dropped content was NOT read.
   ✓ best effort comment friction (4)
     ✓ records redacted exhausted comment friction with authorized fields 378ms
     ✓ continues after friction and diagnostic writes fail without recursion 327ms
     ✓ distinguishes fallback attempts from known delivery and lost reports 432ms
     ✓ logs cache receipt lock and reconciliation problems with stable recurrence identity 2312ms
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
     ✓ classifies attention and terminal reports from structured purpose 329ms
     ✓ rolls over after intervening comments external edits and deletion 301ms
     ✓ uses exact new comment after a failed eligibility read 310ms
   ✓ bounded nonfatal publication (10)
     ✓ preserves a human correction after lost append recognition and a later report 305ms
     ✓ keeps multipart loss and duplicate handling bounded and nonfatal 313ms
     ✓ reserves new comment opportunity within total delivery budget 735ms
     ✓ contains preparation state lock and reconciliation exceptions 325ms
     ✓ attempts independent attention after routine uncertainty 329ms
   ✓ trackerTarget (3)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ reuses matching invocation state without adopting foreign ownership 444ms
     ✓ invalidates missing corrupt and unsupported progress cache 1145ms
     ✓ contains cache read and write failures as standalone degradation 383ms
     ✓ records an engine-action row and skips the same key + body on a re-run 370ms
   ✓ label writes (5)
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ keeps each context's own section header and drops every other context's 2240ms
     ✓ keeps each context's own section banner and drops every other context's 4717ms
     ✓ every evidence profile keeps a buried ===== TRUNCATED: … ===== line 542ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ clamps a ci block with the ci profile and a runtime block without it 516ms
> [bkit] TRUNCATED HERE — 79 lines omitted. Dropped content was NOT read.
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1815ms
     ✓ runs an audit template's project-section change through bkit:gate:min 2007ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 1649ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 1655ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 1650ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 963ms
     ✓ runs the full gate for replayed debug code 1322ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1897ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ runs no git hooks in the throwaway checkout, and says so 1214ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 1223ms
     ✓ a push that fails without a server answer is returned once, never retried 1103ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 1694ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 1058ms
     ✓ lands from a clone whose fetch refspec omits dev 1456ms
     ✓ build throwing stops the landing and removes the throwaway checkout 384ms
> [bkit] TRUNCATED HERE — 19 lines omitted. Dropped content was NOT read.
[bkit:text:ceiling] counted staged changes not yet committed: .bkit/core/prompts/p1.md; the record holds only on a commit that carries them with the record.

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts (84 tests | 1 failed) 17568ms
   ✓ hold-once › an identical retry in the same session is allowed and marked retried 10ms
   ✓ hold-once › a different command or another session is refused again 7ms
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
   ✓ secretFileKind stays linear on large brace alternations with unclosed brackets or braces 334ms
   ✓ mayNameKeyFile classifies uppercase and mixed-case .ssh globs while keeping .ssh/*.pub non-secret 10ms
   × advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny 662ms
   ✓ mayNameKeyFile matches uppercase and mixed-case .ssh directories case-insensitively 7ms
   ✓ mayNameKeyFile classifies POSIX negated bracket classes containing a literal closing bracket 5ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ update from a non-interactive caller refuses and leaves the record unchanged 530ms
   ✓ bkit-text-ceiling lower on the staged text (11)
     ✓ lower with an unstaged edit in another prompt file never leaves a record the committed tree fails 992ms
     ✓ lower counts a staged new prompt file and leaves out an unstaged one 704ms
     ✓ lower counts a prompt file deleted on disk but still in the index and names it as not counted 693ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ lower refuses before counting while a prompt file is unmerged and the record is not 519ms
   ✓ bkit-text-ceiling missing folders and a broken record (3)
     ✓ check fails and lower refuses when a text folder is missing or empty 609ms
   ✓ bkit-text-ceiling on a record in a merge conflict (11)
     ✓ merging two branches that each lowered the prompts ceiling leaves a record that check passes 2119ms
> [bkit] TRUNCATED HERE — 18 lines omitted. Dropped content was NOT read.
     ✓ lower refuses git am -3 of a raise patch that already landed 2382ms
   ✓ bkit-text-ceiling on the rules file (7)
     ✓ check fails and lower refuses when the rules file is missing, naming it 305ms
     ✓ lower counts a staged edit to the rules file 723ms
     ✓ lower settles a merge between a record without a rules ceiling and one with it 1243ms
> [bkit] TRUNCATED HERE — 24 lines omitted. Dropped content was NOT read.
     ✓ renders audit comments from the report and preserves tracker adapters 590ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1829ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 441ms
 ✓ .bkit/core/engine/tools/instructions.test.ts (150 tests) 125000ms
> [bkit] TRUNCATED HERE — 15 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/workflow/review-findings.test.ts (34 tests) 2712ms
   ✓ review-findings Task 2: status derivation, binding, red-test join, match, staleness, budget, and verdict floor (16)
     ✓ resets checked findings to stale when working-tree git diff touches normalised evidence.files and fails safe on diff error 301ms
     ✓ checkStaleEvidence marks empty sha stale, returns evidence files on diff failure, and matches modified Unicode paths 480ms
     ✓ checkStaleEvidence rejects leading-dash and empty sha without writing files and marks checks stale 304ms
     ✓ normalizeEvidenceFile and checkStaleEvidence enforce worktree root containment, return checkout-relative paths from subdirectories, and reject drive-letter paths 772ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 71870ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 664ms
     ✓ names each net-new and worsened finding in the log and the JSON 512ms
     ✓ fails on a net score rise with no net count change 456ms
     ✓ passes a pre-existing finding that only moved: added and resolved net to zero (#226) 564ms
     ✓ treats a net score at or below 0.001 as float noise 478ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 576ms
     ✓ falls back to HEAD on a single-commit repo, which then skips as base-is-head 399ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 554ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 488ms
     ✓ exits 4 on a dropped net field instead of silently passing 536ms
     ✓ exits 4 on no summary instead of silently passing 618ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 8586ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 2138ms
     ✓ a genuinely new finding fails the gate 1331ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 1277ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 1481ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ exits 0 with the token when HEAD's message carries one, in subject or body 508ms
     ✓ exits 1 with a null token when the message carries none; --ref reads another commit 344ms
     ✓ is a usage error when the commit cannot be read 324ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ exits 0 when the push adds docs, the FID's logs in any month and ledgers only 468ms
> [bkit] TRUNCATED HERE — 6 lines omitted. Dropped content was NOT read.
     ✓ exits 0 when every changed file is a plan log or a ledger 457ms
     ✓ exits 1 naming the files outside, whatever the commit message says 468ms
     ✓ checks every --ref: one code ref among min-push refs fails the push 926ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 552ms
     ✓ the floor is ship's pr allow-list plus the plans tree, and an explicit [] keeps it 507ms
> [bkit] TRUNCATED HERE — 51 lines omitted. Dropped content was NOT read.
     ✓ --file records the open as an engine-action row; a re-run reuses that PR instead of exiting 3 468ms
     ✓ refuses a PR from dev, main, or the base itself 364ms
     ✓ retries a failed create once, and exits 5 when it fails twice 346ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1621ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ qualifies MCP merged PR facts against newer feature work without gh 745ms
   ✓ bkit prs probe (7)
     ✓ exits 4 when gh errors and 80 when it needs auth 301ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 446ms
   ✓ bkit prs merge (11)
     ✓ appends the auto-route marker on an exact bkit:auto label only 371ms
     ✓ reports a merge that did not land as FAIL, and --expect-merged exits 7 320ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 322ms
   ✓ bkit prs verbose-ci (4)
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 391ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 5590ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 3717ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1346ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1830ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1185ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3075ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1617ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1716ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ continues the feature merge before starting a dev merge 4498ms
     ✓ publishes local code with a CI running head before bookkeeping 5042ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6440ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 4086ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 3037ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 3585ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 2082ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 2513ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 3678ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 2050ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1843ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 1280ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 1494ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 725ms
> [bkit] TRUNCATED HERE — 4 lines omitted. Dropped content was NOT read.
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 1849ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 1802ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1475ms
     ✓ --merge-docs skips an empty bkit:generate script 1249ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1120ms
> [bkit] TRUNCATED HERE — 7 lines omitted. Dropped content was NOT read.
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1587ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 2805ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1825ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 2104ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 2649ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 1495ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 769ms
     ✓ exits 10 when the fetch fails 684ms
     ✓ refuses --merge-docs with --head, and an unknown --head 751ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1982ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 1807ms
     ✓ sync writes --sentinel under a linked folder inside the repository 1601ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 1522ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 1612ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 1683ms
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
     ✓ schedules a detached disk prune sweep when step files exist without blocking sync-dev 1377ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 1702ms
     ✓ a failed install stops ship (16) 1429ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 1704ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 1346ms
     ✓ exits 10 when the fetch fails 1006ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 824ms
> [bkit] TRUNCATED HERE — 23 lines omitted. Dropped content was NOT read.
     ✓ land detects uncommitted work in a registered linked worktree outside .worktrees 3302ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 2451ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 2313ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 1188ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 4751ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ run from a checkout on dev writes the row once and mirrors nothing 654ms
     ✓ adopt mode on its own branch mirrors the row like a worktree does 2121ms
     ✓ a refused dev push is logged, never fails the close 2283ms
     ✓ an unreachable remote is logged, never fails the close 729ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 38389ms
   ✓ changedFiles (3)
> [bkit] TRUNCATED HERE — 17 lines omitted. Dropped content was NOT read.
     ✓ runs bkit:gate:changed with the changed files as its arguments 1096ms
     ✓ counts files committed since --base 752ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 956ms
     ✓ runs nothing and exits 0 when no file changed 734ms
     ✓ runs nothing and exits 0 when only bkit bookkeeping records changed 737ms
> [bkit] TRUNCATED HERE — 77 lines omitted. Dropped content was NOT read.
   ✓ bkit worktrees setup — resume guard (6)
     ✓ refuses a plain directory at .worktrees/{fid} rather than rebasing the main checkout 369ms
     ✓ fails with a fetch error when there is no origin to rebase onto 667ms
     ✓ low disk (2)
       ✓ checks no disk when there are no cleanup step files 601ms
> [bkit] TRUNCATED HERE — 38 lines omitted. Dropped content was NOT read.
     ✓ setup adopts a clean detached-HEAD linked worktree outside .worktrees by creating feat/{fid} in place and running worktree copy/bootstrap 2758ms
     ✓ setup refuses to adopt a dirty detached-HEAD linked worktree 522ms
     ✓ addWorktree appends Codex permission-profile guidance when git worktree add fails on read-only .git 359ms
     ✓ setup does not hijack a clean detached linked worktree inside .worktrees for another feature 766ms
     ✓ setup run from inside a mid-rebase .worktrees/{fid} returns EXIT_REBASE_CONFLICT instead of EXIT_REFUSED 1019ms
     ✓ setup from main checkout resumes a registered linked worktree holding feat/{fid} outside .worktrees 1595ms
     ✓ addWorktree Codex guidance keeps .git/config writable and notes the .git/config caveat without overclaiming .git/hooks isolation 343ms
     ✓ addWorktree appends Codex permission-profile guidance when fetchBranch fails on read-only .git for a new branch 564ms
     ✓ setup refuses detached-HEAD adoption for design and plan on unpushed dev without creating or switching to feat/{fid} 2414ms
     ✓ setup adopts a clean detached-HEAD linked worktree when an earlier worktree holding feat/{fid} is prunable 853ms
> [bkit] TRUNCATED HERE — 989 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] absent: .mcp.json (file not found — nothing to do)

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] delete (empty after JSON scope strip): .claude/settings.json
> [bkit] TRUNCATED HERE — 5 lines omitted. Dropped content was NOT read.
[bkit-uninstall-test] prune empty dir: .claude

stdout | .bkit/core/engine/commands/install/uninstall.test.ts > runUninstall — idempotency > running uninstall twice produces same result (no errors on second run)
[bkit-uninstall-test] absent: CLAUDE.md (file not found — nothing to do)
[bkit-uninstall-test] absent: .claude/settings.json (file not found — nothing to do)
> [bkit] TRUNCATED HERE — 509 lines omitted. Dropped content was NOT read.
     ✓ reclaims only a proven dead matching process identity 683ms
   ✓ bkit locks acquire --kind=workflow — a lock already there (10)
     ✓ reclaims a finished (DONE or FAILED) run's old lock 315ms
   ✓ bkit locks release (7)
     ✓ locks release removes the FID shared-checkout record 396ms
> [bkit] TRUNCATED HERE — 2 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/shell-permissions.test.ts (37 tests) 6861ms
   ✓ shell-permissions (6)
     ✓ shell-permissions › generated host patterns match classifyShell on every host and fail on table drift 1122ms
     ✓ shell-permissions › the parity check reports a row that is neither rendered nor on the host's hook-only list 764ms
     ✓ shell-permissions › the parity check reports a table row that a host's built output carries no entry for 1118ms
> [bkit] TRUNCATED HERE — 10 lines omitted. Dropped content was NOT read.
     ✓ statusLocation resolves status.jsonl in a registered linked worktree holding feat/{fid} outside .worktrees when called from main checkout 550ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1347ms
     ✓ runGit names ENOBUFS when output passes the limit 1266ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 1081ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 448ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1096ms
   ✓ isManagedRun (1)
     ✓ isManagedRun fails closed on unreadable manage entries and detects active markers through symlinked run dirs 301ms
 ✓ .bkit/core/engine/shared/chats.test.ts (40 tests) 1045ms
 ✓ .bkit/core/engine/commands/launch.test.ts (46 tests) 83ms
> [bkit] TRUNCATED HERE — 8 lines omitted. Dropped content was NOT read.
     ✓ a detached HEAD -> exit 4 with branch null; --allow-detached makes it ok 345ms
     ✓ counts commits behind origin/dev and the divergence age 531ms
     ✓ --fetch fetches origin dev first, and a failed fetch is logged, not fatal 800ms
   ✓ bkit repo info — where bkit, the repo root and the outbox live (2)
     ✓ prints the main checkout, the bkit binary there, and the outbox in the git common dir 322ms
> [bkit] TRUNCATED HERE — 16 lines omitted. Dropped content was NOT read.
     ✓ prints the upgrade advisory when the pin is older than the newest release 319ms
     ✓ stays quiet when the pin is current or ahead (the bkit repo's own dev) 330ms
     ✓ an unknown newest release (remembered registry failure) is null, never an error 318ms
     ✓ an unpinned repo reports nulls and asks no registry 316ms
stdout | .bkit/core/engine/install/write.test.ts > writeTier2JsonContained > prunes leftover PreToolUse bkit-rules.cjs in writeTier2JsonContained even when template is already contained
> [bkit] TRUNCATED HERE — 55 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/commands/ci/push-gate.test.ts (35 tests) 50378ms
   ✓ verified incremental push gates (35)
     ✓ keeps the later failure when two full gates overlap on the same commit 4017ms
     ✓ keeps the later interruption when two full gates overlap on the same commit 3902ms
     ✓ rejects missing or empty bkit:gate:static-unit before starting the package runner 433ms
> [bkit] TRUNCATED HERE — 1 line omitted. Dropped content was NOT read.
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 410ms
     ✓ rejects missing or empty bkit:gate:min before starting the package runner 453ms
     ✓ blocks older proof after a later full failure, including a malformed failure boundary, then recovers with a new full success 3220ms
     ✓ does not fall back through a malformed later success receipt 1703ms
     ✓ requires proof for empty docs updates and refuses rewritten or unknown remote heads 1102ms
     ✓ invalidates an earlier receipt when a repeat full gate fails 1160ms
     ✓ records a failure marker when a full gate exits 81, and a lock wait leaves the earlier receipt as it was 1207ms
     ✓ a gate that has not finished leaves no failed receipt 883ms
     ✓ the restore step leaves another worktree's .failed file alone 800ms
     ✓ a pending attempt whose process is gone is not treated as running 3173ms
     ✓ a tests-lock wait in the push gate leaves the receipt as it was and hands the status file on to its caller 2707ms
> [bkit] TRUNCATED HERE — 12 lines omitted. Dropped content was NOT read.
     ✓ does not record a mutated tree 650ms
     ✓ does not record a committed tree 726ms
     ✓ records no proof for a failed gate or lighter gate 1102ms
     ✓ requires integration proof when integration is declared 1528ms
     ✓ rejects new code, a mixed push, new branches with code, and non-ancestor old heads 2755ms
> [bkit] TRUNCATED HERE — 14 lines omitted. Dropped content was NOT read.
     ✓ with a squash sha, reads the squash's subject, not the worktree HEAD's 684ms
     ✓ passes every rule on a clean head 321ms
     ✓ is fail-open: no commits returns null; an unwritable stats file is reported, never thrown 392ms
stdout | .bkit/core/engine/install/project-docs.test.ts > syncProjectDocs > registers documents in the adoption table's order, including within each wave
[bkit-install] register: docs/technology.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 96 lines omitted. Dropped content was NOT read.

 ✓ .bkit/core/engine/audits/hooks/gateguard-opencode.test.ts (60 tests) 849ms
stdout | .bkit/core/engine/install/project-docs.test.ts > #1079 — syncAreaMap migration, reconciliation and recovery > retains recoverable originals after a partial write failure
[bkit-install] migrate: docs/components.md -> docs/areas.md
[bkit-install] register: docs/areas.md in .agents/docs.md (Project Documents)
> [bkit] TRUNCATED HERE — 94 lines omitted. Dropped content was NOT read.
 ✓ .bkit/core/engine/install/project-docs.test.ts (66 tests) 2501ms
   ✓ #1079 — syncAreaMap migration, reconciliation and recovery (21)
     ✓ retains recoverable originals after a partial write failure 316ms
     ✓ keeps non-semver tag citations when run from a linked worktree 328ms
 ✓ .bkit/core/engine/render/trackers.test.ts (110 tests) 308ms
> [bkit] TRUNCATED HERE — 37 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 44 lines omitted. Dropped content was NOT read.
No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |
> [bkit] TRUNCATED HERE — 3 lines omitted. Dropped content was NOT read.
### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.


stderr | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
[bkit-stats] wrote .bkit/stats.md
[bkit-stats] wrote .bkit/stats.md

 ✓ .bkit/core/engine/commands/stats.test.ts (21 tests) 86ms
 ✓ .bkit/core/engine/audits/templates/context-templates.test.ts (92 tests) 1110ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (54 tests) 167ms
 ✓ .bkit/core/engine/install/manifest.test.ts (50 tests) 56ms
 ✓ .bkit/core/engine/render/models.test.ts (40 tests) 75ms
 ✓ .bkit/core/engine/audits/templates/template-path-refs.test.ts (52 tests) 1949ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 120ms
 ✓ .bkit/core/engine/install/template-notes.test.ts (26 tests) 45ms
 ✓ .bkit/core/engine/install/version-file.test.ts (42 tests) 52ms
 ✓ .bkit/core/engine/shared/text.test.ts (59 tests) 35ms
 ✓ .bkit/core/engine/ledgers/journal.test.ts (22 tests) 997ms
(node:52969) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
 ✓ .bkit/core/engine/tools/instructions-coverage.test.ts (38 tests) 1775ms
   ✓ the repo (8)
     ✓ has no coverage findings 1386ms
 ✓ .bkit/core/engine/audits/templates/templates.test.ts (253 tests) 155ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (41 tests) 119ms
 ✓ .bkit/core/engine/audits/templates/templates-content.test.ts (140 tests) 1964ms
   ✓ multi-host Serena and harness ignore templates (3)
     ✓ ships Serena MCP snippets for Claude, Codex, OpenCode, Antigravity and Cursor and executes their /bin/bash -c fallback against a stub serena binary 1633ms
 ✓ .bkit/core/engine/install/modules/core.test.ts (57 tests) 103ms
 ✓ .bkit/core/engine/audits/workflows/catalog-parity.test.ts (13 tests) 907ms
 ✓ .bkit/core/engine/checks/before/mcp.test.ts (49 tests) 307ms
 ✓ .bkit/core/engine/commands/workflow/compaction-advice.test.ts (8 tests) 82ms
 ✓ .bkit/core/engine/audits/templates/context-github-ci-block.test.ts (4 tests) 4604ms
   ✓ GitHub selected-evidence context blocks (4)
     ✓ fetches pinned attempts without branch discovery and filters unpinned discovery 1495ms
     ✓ emits complete receipts only after all selected job logs succeed 1971ms
     ✓ ends pinned diffs at selected commits with ancestral same-workflow baselines 1133ms
 ✓ .bkit/core/engine/audits/workflows/ci-dispatch-gate-alignment.test.ts (38 tests) 40ms
 ✓ .bkit/core/engine/audits/repo/agent-wording.test.ts (15 tests) 512ms
 ✓ .bkit/core/engine/audits/templates/context-vercel-block.test.ts (22 tests) 5998ms
   ✓ Vercel runtime context block (bash) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 545ms
     ✓ follows summary cursors even when the first page is shorter than the limit 382ms
     ✓ reports excluded intervals as unread even when pagination finishes 337ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 364ms
     ✓ treats a summary-only result as inconclusive pending a known-hit control 301ms
   ✓ Vercel runtime context block (/bin/sh) (11)
     ✓ preserves records and reports an unread remainder when no continuation is available 332ms
     ✓ follows summary cursors even when the first page is shorter than the limit 386ms
     ✓ retains earlier evidence and reports the unread remainder when a later page fails 341ms
stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > writes plugin prompts + workflow skills, and stamps the managed version
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > never writes Codex's `.agents/skills/`
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > is idempotent — a second render writes nothing
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > renderAntigravityAgentsSkills > shipped Google role defaults render Neon while an explicit Carbon override affects only its role
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > writes plugin.json, hooks.json, both hook scripts, and emits the setup advisory
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > warns when Codex is also installed (skill-overlap advisory)
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > stays silent about the overlap when Codex is absent
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

stdout | .bkit/core/engine/install/modules/antigravity.test.ts > runAntigravityModule > antigravity-setup advisory describes SessionStart and hybrid swarm delegation
[test] write: .agents/plugins/bkit/agents/bkit-audit-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-1.md
[test] write: .agents/plugins/bkit/agents/bkit-build-challenge-2.md
[test] write: .agents/plugins/bkit/agents/bkit-build-install-skills.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-convert.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-current.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-gaps-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tasks.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-tests.md
[test] write: .agents/plugins/bkit/agents/bkit-build-plan-verify.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-abort-handover.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-diagnose.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-remediate.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-reproduce.md
[test] write: .agents/plugins/bkit/agents/bkit-debug-failure-soak.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-brainstorm-ideate-3.md
[test] write: .agents/plugins/bkit/agents/bkit-design-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-design-organise.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-design-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-design-spike.md
[test] write: .agents/plugins/bkit/agents/bkit-design-update.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-generate.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-1.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-review-2.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-scope-check.md
[test] write: .agents/plugins/bkit/agents/bkit-plan-update.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-conflict-resolve.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-deferred-sweep.md
[test] write: .agents/plugins/bkit/agents/bkit-ship-update-docs.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-compress-markdown.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-decisions.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-deferrals.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-documentation.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-failures.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-knowledge.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-roadmap.md
[test] write: .agents/plugins/bkit/agents/bkit-utility-update-tracker.md
[test] write: .agents/plugins/bkit/skills/bkit-auto/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-build/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-debug/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-design/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-plan/SKILL.md
[test] write: .agents/plugins/bkit/skills/bkit-ship/SKILL.md
[test] antigravity: .agents/plugins/bkit/plugin.json
[test] antigravity: GEMINI.md
[test] antigravity: .agents/plugins/bkit/hooks.json
[test] antigravity: .agents/plugins/bkit/hooks/bkit-gateguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-readguard.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-rules.cjs
[test] antigravity: .agents/plugins/bkit/hooks/bkit-guardrails.cjs

 ✓ .bkit/core/engine/checks/tips/index.test.ts (30 tests) 2069ms
   ✓ tipsText pending plan reviews (2)
     ✓ tipsText prints pending plan review count outside setup-tip cap alongside disk-prune notes and omits it at zero 335ms
     ✓ tipsText merges worktree and main-checkout pending plan reviews and tolerates malformed status.jsonl and null tipsBase 786ms
 ✓ .bkit/core/engine/install/modules/antigravity.test.ts (11 tests) 608ms
 ✓ .bkit/core/engine/checks/before/env.test.ts (34 tests) 96ms
 ✓ .bkit/core/engine/audits/workflows/owner-wait-rows.test.ts (25 tests) 32ms
 ✓ .bkit/core/engine/checks/after/managed.test.ts (18 tests) 102ms
 ✓ .bkit/core/engine/audits/repo/ledger-integrity.test.ts (31 tests) 392ms
 ✓ .bkit/core/engine/audits/workflows/prompt-notation.test.ts (10 tests) 90ms
stdout | .bkit/core/engine/install/modules/claude.test.ts > renderClaudeAgentsCommands & applyClaudeAutoCompactWindow > renderClaudeAgentsCommands inserts configured autoCompactWindow as last frontmatter key on agents only
[bkit] write: .claude/commands/bkit-auto.md
[bkit] write: .claude/commands/bkit-build.md
[bkit] write: .claude/commands/bkit-debug.md
[bkit] write: .claude/commands/bkit-design.md
[bkit] write: .claude/commands/bkit-plan.md
[bkit] write: .claude/commands/bkit-ship.md
[bkit] write: .claude/agents/bkit-audit-generate.md
[bkit] write: .claude/agents/bkit-build-challenge-1.md
[bkit] write: .claude/agents/bkit-build-challenge-2.md
[bkit] write: .claude/agents/bkit-build-install-skills.md
[bkit] write: .claude/agents/bkit-build-plan-convert.md
[bkit] write: .claude/agents/bkit-build-plan-current.md
[bkit] write: .claude/agents/bkit-build-plan-gaps-remediate.md
[bkit] write: .claude/agents/bkit-build-plan-tasks.md
[bkit] write: .claude/agents/bkit-build-plan-tests.md
[bkit] write: .claude/agents/bkit-build-plan-verify.md
[bkit] write: .claude/agents/bkit-debug-abort-handover.md
[bkit] write: .claude/agents/bkit-debug-failure-diagnose.md
[bkit] write: .claude/agents/bkit-debug-failure-remediate.md
[bkit] write: .claude/agents/bkit-debug-failure-reproduce.md
[bkit] write: .claude/agents/bkit-debug-failure-soak.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-1.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-2.md
[bkit] write: .claude/agents/bkit-design-brainstorm-ideate-3.md
[bkit] write: .claude/agents/bkit-design-generate.md
[bkit] write: .claude/agents/bkit-design-organise.md
[bkit] write: .claude/agents/bkit-design-review-1.md
[bkit] write: .claude/agents/bkit-design-review-2.md
[bkit] write: .claude/agents/bkit-design-spike.md
[bkit] write: .claude/agents/bkit-design-update.md
[bkit] write: .claude/agents/bkit-plan-generate.md
[bkit] write: .claude/agents/bkit-plan-review-1.md
[bkit] write: .claude/agents/bkit-plan-review-2.md
[bkit] write: .claude/agents/bkit-plan-scope-check.md
[bkit] write: .claude/agents/bkit-plan-update.md
[bkit] write: .claude/agents/bkit-ship-conflict-resolve.md
[bkit] write: .claude/agents/bkit-ship-deferred-sweep.md
[bkit] write: .claude/agents/bkit-ship-update-docs.md
[bkit] write: .claude/agents/bkit-utility-compress-markdown.md
[bkit] write: .claude/agents/bkit-utility-update-decisions.md
[bkit] write: .claude/agents/bkit-utility-update-deferrals.md
[bkit] write: .claude/agents/bkit-utility-update-documentation.md
[bkit] write: .claude/agents/bkit-utility-update-failures.md
[bkit] write: .claude/agents/bkit-utility-update-knowledge.md
[bkit] write: .claude/agents/bkit-utility-update-roadmap.md
[bkit] write: .claude/agents/bkit-utility-update-tracker.md

 ✓ .bkit/core/engine/install/modules/claude.test.ts (17 tests) 125ms
 ✓ .bkit/core/engine/audits/templates/mcp-toolsets.test.ts (13 tests) 43ms
 ✓ .bkit/core/engine/commands/workflow/audit-report.test.ts (10 tests) 44ms
 ✓ .bkit/core/engine/commands/setup/setup.test.ts (17 tests) 1762ms
   ✓ bkit setup protect-main — apply (5)
     ✓ PUTs the policy requiring the default capstone check 316ms
 ✓ .bkit/core/engine/audits/repo/vitest-timeout-budget.test.ts (19 tests) 480ms
 ✓ .bkit/core/engine/commands/workflow/runtime.test.ts (52 tests) 5726ms
   ✓ bkit runtime detect — the table (19)
     ✓ local (no primitives) -> LOCAL, worktrees and dev pushes 358ms
     ✓ the marker is read from the main checkout even when run inside a linked worktree 322ms
     ✓ runtime detect reports the registered linked worktree holding feat/{fid} when outside .worktrees 447ms
     ✓ resolveFeatureWorktree ignores a prunable or replaced linked worktree belonging to another repository 313ms
stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > is a no-op (returns false) when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798385433590.md — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > inverted markers (end before start) — skips with warning
[bkit-install] Inverted managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798385433597.md (end before start) — skipping

stderr | .bkit/core/engine/install/managed-block.test.ts > updateManagedBlock > duplicate markers — skips with warning (preserves all content)
[bkit-install] Multiple managed-block markers in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-managed-1798385433599.md — skipping (expected exactly one of each)

stderr | .bkit/core/engine/install/managed-block.test.ts > slash-comment marker round-trip (markerStyle: 'slash-comment') > updateManagedBlock with slash-comment no-op when markers absent
[bkit-install] Managed block markers absent in /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-test-slash-1798385433612.js — skipping

 ✓ .bkit/core/engine/ledgers/compact.test.ts (18 tests) 43ms
 ✓ .bkit/core/engine/install/managed-block.test.ts (39 tests) 37ms
 ✓ .bkit/core/engine/commands/install/install.test.ts (23 tests) 68ms
 ✓ .bkit/core/engine/audits/repo/vitest-test-lock.test.ts (14 tests) 917ms
   ✓ raw Vitest lock decisions (10)
     ✓ testWorkers reads the script's slots output and returns four workers on 10 local cores 303ms
     ✓ testWorkers returns cores - 1 with BKIT_TEST_SLOTS=1 or a cloud runtime, and no limit under CI 587ms
 ✓ .bkit/core/engine/commands/workflow/time-split.test.ts (3 tests) 17ms
stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > repeat harvest of same rows does not duplicate (idempotent)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app/.bkit/friction.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app/.bkit/friction.jsonl — pruned 1 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 1, kept in repos: 0
[bkit-harvest] 1 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app/.bkit/stats.jsonl — copied 1 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app/.bkit/friction.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ofZ7t6/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 1, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > rows with different identity keys are preserved (not over-deduped)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-ZFStBe/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest dedup by per-kind composite identity (WS4-T2) > store keeps both same-key rows; the fold reads the later one (higher ts)
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/consumer-app/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/consumer-app/.bkit/friction.jsonl — copied 2 rows (malformed: 0)
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3BGB9Z/consumer-app/.bkit/friction.jsonl — pruned 2 harvested row(s)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 1, pruned from repos: 2, kept in repos: 0
[bkit-harvest] 2 row(s) now exist ONLY in harvest/ (gitignored, not backed up by bkit).

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > skips a half-written trailing line without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/consumer-app/.bkit/stats.jsonl — copied 2 rows (malformed: 1)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-PAoHby/consumer-app/.bkit/stats.jsonl — kept 1 line(s) not in the store (malformed, or appended after the copy)
[bkit-harvest] Done — total rows collected: 2, entities after fold: 2, pruned from repos: 0, kept in repos: 1

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles entirely empty .jsonl file without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 0)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-jjDPN4/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

stderr | scripts/harvest/ledgers.test.ts > Harvest tolerant-tail: half-written tail is skipped+counted (WS4-T2) > handles a file with only malformed lines without throwing
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0
[bkit-harvest] Found 1 consumer(s) in harvest/consumers.md
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit/.bkit/stats.jsonl — not found, skipping
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] Harvesting: /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app/.bkit/stats.jsonl — copied 0 rows (malformed: 2)
[bkit-harvest] /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app/.bkit/friction.jsonl — not found, skipping
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/bkit — falling back to path-derived slug "bkit". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] no git remote at /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-harvest-unit-3nRtzZ/consumer-app — falling back to path-derived slug "consumer-app". This is NOT an owner/repo slug and will not join rows from the same repo harvested elsewhere.
[bkit-harvest] Done — total rows collected: 0, entities after fold: 0, pruned from repos: 0, kept in repos: 0

 ✓ scripts/harvest/ledgers.test.ts (7 tests) 839ms
 ✓ .bkit/core/engine/audits/workflows/runtime-prose-audit.test.ts (26 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/skip-ci-subject-audit.test.ts (24 tests) 30ms
 ✓ .bkit/core/engine/shared/package-roots.test.ts (17 tests) 1576ms
 ✓ .bkit/core/engine/commands/ci/pins.test.ts (14 tests) 202ms
 ✓ .bkit/core/engine/commands/workflow/skills.test.ts (12 tests) 767ms
 ✓ .bkit/core/engine/audits/repo/readme-models.test.ts (6 tests) 63ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 3601ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 1304ms
     ✓ validates adapted legacy and fallback context through the same receipt path 548ms
 ✓ .bkit/core/engine/audits/workflows/generated-marker.test.ts (29 tests) 55ms
 ✓ .bkit/core/engine/audits/repo/release-workflow.test.ts (30 tests) 12ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 50ms
 ✓ .bkit/core/engine/audits/templates/tmp-prune.test.ts (19 tests) 290ms
 ✓ .bkit/core/engine/install/payload-links.test.ts (13 tests) 249ms
stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > writes the file when absent and records the write
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > is idempotent — a second run changes nothing
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > dry-run writes nothing but records the same write set (the `bkit check` drift signal)
[test] [dry-run] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > regenerates a hand-edited file whole
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > picks up consumer allowed-domains from .agents/context.md
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records the fingerprint of its own domains list
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves the fingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > records widenedFingerprint of the Cursor and Codex list
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — .bkit/allowlist.json > moves widenedFingerprint when allowed-domains changes
[test] core: .bkit/allowlist.json
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > removes the retired copy bkit recorded and records the removal
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > dry-run keeps the retired copy but reports the removal
[test] [dry-run] core: .bkit/allowlist.json
[test] [dry-run] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > leaves a .cursor/allowlist.json bkit never recorded alone
[test] core: .bkit/allowlist.json

stdout | .bkit/core/engine/install/network-allowlist.test.ts > writeNetworkAllowlist — migration off .cursor/allowlist.json (installs up to 5.2.4) > is idempotent — a second run finds nothing to migrate
[test] core: .bkit/allowlist.json
[test] core: removed .cursor/allowlist.json (moved to .bkit/allowlist.json)

 ✓ .bkit/core/engine/install/network-allowlist.test.ts (13 tests) 51ms
 ✓ .bkit/core/engine/commands/install/check.test.ts (6 tests) 29ms
 ✓ .bkit/core/engine/install/modules/opencode.test.ts (6 tests) 32ms
 ✓ .bkit/core/engine/checks/before/version.test.ts (9 tests) 33ms
 ✓ .bkit/core/engine/audits/workflows/model-presets-parity.test.ts (8 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/rules-sync.test.ts (8 tests) 17ms
 ✓ .bkit/core/engine/commands/workflow/ledger-boundaries.test.ts (6 tests) 11056ms
   ✓ ledger selection boundaries (6)
     ✓ missing pathspec spellings leave HEAD and the index unchanged 583ms
     ✓ commits only a literal filename containing pathspec characters 2119ms
     ✓ all-months bookkeeping requires an explicit caller allowance 453ms
     ✓ subdirectory root checks HEAD ancestors relative to root 2060ms
     ✓ non-directory and symlink-loop path ancestors fail with EXIT_STAGE 453ms
     ✓ subdirectory root refuses tracked or staged file ancestors at or above root 5385ms
 ✓ .bkit/core/engine/audits/workflows/telemetry-workflow-writers.test.ts (20 tests) 24ms
 ✓ .bkit/core/engine/audits/templates/template-action-pins.test.ts (6 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/test-blocks.test.ts (14 tests) 471ms
 ✓ .bkit/core/engine/audits/workflows/auto-fid-guard.test.ts (66 tests) 30ms
 ✓ .bkit/core/engine/commands/workflow/completeness.test.ts (6 tests) 391ms
 ✓ .bkit/core/engine/ledgers/migrate.test.ts (11 tests) 178ms
 ✓ .bkit/core/engine/audits/templates/compaction-parity.test.ts (3 tests) 40ms
 ✓ .bkit/core/engine/audits/templates/insert-ignore.test.ts (9 tests) 65ms
(node:99746) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(Use `node --trace-warnings ...` to show where the warning was created)
(node:99746) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ CLOUD_RUNNER }". Set mapAsMap: true to use object keys.
(node:99746) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
(node:99746) Warning: Keys with collection values will be stringified due to JS Object restrictions: "{ DEFAULT_BRANCH }". Set mapAsMap: true to use object keys.
 ✓ .bkit/core/engine/audits/templates/branding.test.ts (6 tests) 105ms
 ✓ .bkit/core/engine/audits/repo/vitest-repo-config-guard.test.ts (12 tests) 2176ms
   ✓ repoConfigFile (3)
     ✓ answers for the cwd, not an inherited GIT_DIR 360ms
   ✓ guardRepoConfig (6)
     ✓ fails the test whose temp-repo `git init` re-initialised the checkout, and puts core.bare back 323ms
     ✓ fails a fixture identity written through a leaked GIT_DIR, and removes it 360ms
 ✓ .bkit/core/engine/audits/templates/disk-prune.test.ts (13 tests) 150ms
 ✓ .bkit/core/engine/commands/lib-boundaries.test.ts (2 tests) 378ms
   ✓ journal identifier boundaries (2)
     ✓ invalid run identifiers avoid IO while valid identifiers retain engine-call journaling 329ms
 ✓ .bkit/core/engine/install/context-ci-workflow.test.ts (9 tests) 21ms
 ✓ .bkit/core/engine/commands/workflow/step-base.test.ts (7 tests) 4517ms
   ✓ stepBase (7)
     ✓ returns the commit that holds the last step-done row 717ms
     ✓ with a step name returns the commit of the row before that step's latest row 631ms
     ✓ falls back to the run start commit, and null with no run 659ms
     ✓ returns the parentSha of an uncommitted row even after a later commit sweeps it in 459ms
     ✓ with no file on a feat/{FID} branch, picks that FID's run when another run is in progress 742ms
     ✓ skips a build-takeover row written inside the step it measures 586ms
     ✓ with no file on a branch that is not feat/{FID}, picks the run this branch started when another run is in progress 718ms
 ✓ .bkit/core/engine/shared/package-json.test.ts (23 tests) 40ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 1224ms
   ✓ bkit tests jump (4)
     ✓ tests jump reads the queue and jumps through the template's script 343ms
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 509ms
 ✓ .bkit/core/engine/audits/repo/package-json.test.ts (9 tests) 11ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 133ms
 ✓ .bkit/core/engine/install/project-docs.atomic.test.ts (2 tests) 172ms
 ✓ .bkit/core/engine/shared/json.test.ts (10 tests) 20ms
 ✓ .bkit/core/engine/audits/workflows/comply-gate-wiring.test.ts (22 tests) 14ms
 ✓ .bkit/core/engine/checks/after/host-permissions.jsonc.test.ts (5 tests) 23ms
 ✓ .bkit/core/engine/checks/after/suppression.test.ts (12 tests) 24ms
 ✓ .bkit/core/engine/audits/workflows/models-table-parity.test.ts (4 tests) 32ms
 ✓ .bkit/core/engine/audits/workflows/workflow-book-paths.test.ts (20 tests) 25ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/audits/repo/ledger-read-idiom.test.ts (11 tests) 1037ms
 ✓ .bkit/core/engine/audits/templates/template-no-userpath.test.ts (75 tests) 34ms
 ✓ .bkit/core/engine/shared/dep-updater.test.ts (21 tests) 40ms
 ✓ .bkit/core/engine/audits/workflows/slash-arg-expansion.test.ts (2 tests) 11ms
 ✓ .bkit/core/engine/shared/protected-paths.test.ts (12 tests) 9ms
 ✓ .bkit/core/engine/tools/grammar-density.test.ts (6 tests) 84ms
 ✓ .bkit/core/engine/audits/repo/vitest-child-deadline.test.ts (5 tests) 1455ms
   ✓ withChildDeadline (5)
     ✓ stops a spawnSync with no timeout at the remaining time and names it 320ms
     ✓ limits execSync and execFileSync the same way 612ms
     ✓ stops a child that ignores SIGTERM at the remaining time 307ms
 ✓ .bkit/core/engine/install/hosts.test.ts (8 tests) 23ms
 ✓ .bkit/core/engine/shared/package-manager.test.ts (7 tests) 12ms
 ✓ .bkit/core/engine/ledgers/clamp-log.test.ts (5 tests) 150ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 31ms
 ✓ .bkit/core/engine/commands/workflow/feature-base.test.ts (3 tests) 1605ms
   ✓ featureBase and defaultRange (3)
     ✓ name the origin/dev meeting point when local dev has not moved 413ms
     ✓ read from local dev's tip when the branch was cut after local dev moved ahead 671ms
     ✓ featureBase falls back to the origin/dev meeting point when local dev already contains HEAD 517ms
 ✓ .bkit/core/engine/shared/egress.test.ts (5 tests) 11ms
 ✓ .bkit/core/engine/commands/workflow/scrub-secrets.test.ts (6 tests) 139ms
 ✓ .bkit/core/engine/audits/repo/config-keys.test.ts (4 tests) 7ms
 ✓ .bkit/core/engine/audits/templates/settings-ask-rules.test.ts (2 tests) 17ms
 ✓ .bkit/core/engine/audits/repo/version-hashes.test.ts (1 test) 11ms
 ✓ .bkit/core/engine/audits/repo/dogfood-noop.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/templates/context-fetch-contexts.test.ts (1 test) 9ms
 ✓ .bkit/core/engine/commands/workflow/plan-versions.test.ts (3 tests) 9ms
 ✓ .bkit/core/engine/commands/workflow/loops.test.ts (11 tests) 8ms
 ✓ .bkit/core/engine/install/modules/v6-fixtures.test.ts (8 tests) 12ms
 ✓ .bkit/core/engine/shared/branches.test.ts (3 tests) 6ms
 ✓ .bkit/core/engine/shared/timeouts.test.ts (3 tests) 7ms
 ✓ .bkit/core/engine/shared/log-prefix.test.ts (2 tests) 7ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 6ms
 ✓ .bkit/core/engine/audits/repo/json-parse-owner.test.ts (4 tests) 13243ms
   ✓ JSON.parse inside a try statement belongs to shared/json.ts (4)
     ✓ no engine source parses JSON inside its own try 13226ms
 ✓ .bkit/core/engine/audits/workflows/workflow-fence-syntax.test.ts (15 tests) 16860ms
   ✓ workflow shell fences (4)
     ✓ every fence parses under bash -n 9116ms
     ✓ every fence parses under zsh -n 7684ms

⎯⎯⎯⎯⎯⎯⎯ Failed Tests 1 ⎯⎯⎯⎯⎯⎯⎯

 FAIL  .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts > advanceGlob stays linear on brace-separated unclosed brackets and preserves live-file-write hard deny
AssertionError: expected Object{ tier: 'edit', …(1) } to match object { tier: 'deny', table: 'hard', …(1) }
(5 matching properties omitted from actual)

- Expected
+ Received

  {
-   "id": "live-file-write",
-   "table": "hard",
-   "tier": "deny",
+   "tier": "edit",
  }

 ❯ .bkit/core/engine/audits/hooks/guardrails-tiers.test.ts:2348:19
    2346|   const arg = "{" + "*[,".repeat(14000) + "}";
    2347|   const verdict = classifyShell(`cat ${arg} && echo x > .claude/settin…
    2348|   expect(verdict).toMatchObject({ tier: "deny", table: "hard", id: "li…
       |                   ^
    2349| });
    2350|

⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯⎯[1/1]⎯


 Test Files  1 failed | 205 passed (206)
      Tests  1 failed | 10584 passed | 3 skipped (10588)
   Start at  01:20:22
   Duration  636.01s (tests 97%, import 1%, transform 1%, setup 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1798384628538-5429-67ef1c212368-hMZNUU/reports/vitest-5326.xml
 % Coverage report from v8
-------------------|---------|----------|---------|---------|-------------------
File               | % Stmts | % Branch | % Funcs | % Lines | Uncovered Line #s 
-------------------|---------|----------|---------|---------|-------------------
All files          |    89.9 |    84.51 |   95.59 |    91.6 |                   
 engine            |   80.43 |       85 |      95 |   80.74 |                   
  cli.ts           |   80.43 |       85 |      95 |   80.74 | ...1090,1095-1097 
 ...e/checks/after |   91.25 |     87.3 |   95.86 |   94.65 |                   
  auth.ts          |   98.95 |    94.56 |     100 |     100 | ...00,210,223,236 
  ci-yml.ts        |   90.74 |    82.83 |     100 |   93.01 | ...09,422-424,435 
  github.ts        |   95.45 |     93.1 |     100 |   97.05 | 288-289,300-301   
  index.ts         |    86.4 |    74.31 |     100 |   97.26 | ...06,326,427-428 
  managed.ts       |    81.7 |    87.87 |   58.33 |   83.87 | 216-237           
  suppression.ts   |     100 |      100 |     100 |     100 |                   
  tools.ts         |   93.75 |    91.77 |     100 |   93.56 | ...71,588,645,668 
 .../checks/before |   95.17 |    89.67 |   96.36 |   98.12 |                   
  context-fetch.ts |    98.8 |    91.95 |     100 |     100 | ...17,539,553,600 
  env.ts           |   90.16 |    79.62 |     100 |   91.83 | 176-181,188-196   
  files.ts         |      96 |    93.33 |   96.42 |   98.97 | 197               
  index.ts         |   85.55 |    76.36 |     100 |     100 | ...53,161,172-193 
  mcp.ts           |     100 |    96.96 |     100 |     100 | 81                
  repo.ts          |   94.73 |    94.64 |   90.62 |   95.04 | 251-259           
  version.ts       |   96.87 |    82.35 |     100 |     100 | 18-20,34,61-62    
 engine/commands   |   90.42 |    84.73 |      95 |   92.48 |                   
  analysis.ts      |   95.87 |    85.59 |     100 |   98.27 | 669-678,730       
  comply.ts        |   69.52 |    70.66 |    87.5 |    67.7 | ...31-332,365-410 
  land.ts          |   89.92 |    81.44 |     100 |    92.3 | ...81,194,196,203 
  launch.ts        |     100 |    95.65 |     100 |     100 | 41,47             
  lib.ts           |   91.36 |    87.77 |      97 |   94.97 | ...1325,1374,1437 
  registry.ts      |     100 |      100 |     100 |     100 |                   
  stats.ts         |    87.4 |    77.14 |   76.92 |   86.88 | ...83-396,422-423 
  telemetry.ts     |       0 |        0 |       0 |       0 | 14-30             
  tips.ts          |     100 |    85.71 |     100 |     100 | 40                
 ...ne/commands/ci |   95.61 |    89.05 |   91.95 |   97.61 |                   
  ci.ts            |   96.43 |    88.82 |      96 |   98.04 | ...8,854,941,1125 
  pins.ts          |   92.39 |    89.23 |   70.58 |    92.5 | 141-145,163       
  push-gate.ts     |   95.03 |     89.5 |     100 |   99.28 | 294               
 ...mmands/install |    51.5 |       49 |   61.17 |   52.31 |                   
  check.ts         |   76.92 |    53.33 |   66.66 |   76.92 | 53,65,71          
  doctor.ts        |    75.3 |    70.25 |   86.66 |   77.12 | ...76-319,399-420 
  install.ts       |   17.67 |    20.78 |   42.85 |    15.7 | ...30-134,205-637 
  uninstall.ts     |   68.95 |    66.41 |   68.42 |      70 | ...1194,1217-1384 
  upgrade.ts       |   31.49 |    29.58 |   33.33 |   32.63 | 374-377,557-1106  
 ...commands/setup |     100 |    94.11 |     100 |     100 |                   
  setup.ts         |     100 |    94.11 |     100 |     100 | 77,80             
 ...mands/workflow |   90.83 |    84.95 |   96.17 |   92.62 |                   
  audit-report.ts  |    92.4 |    71.96 |   97.14 |    97.6 | 101-102,240       
  branches.ts      |   89.66 |    83.79 |   98.93 |   91.43 | ...3618,3643,3791 
  challenge.ts     |   98.96 |    90.74 |     100 |    98.8 | 274-276,764       
  ...ion-advice.ts |     100 |    88.75 |     100 |     100 | 112,136,143-150   
  completeness.ts  |   91.66 |       85 |   66.66 |   93.18 | 32,39,94          
  context.ts       |   95.82 |    87.16 |   98.24 |   97.13 | ...2115,2139,2142 
  counters.ts      |   97.04 |    93.79 |     100 |   98.53 | ...5,638,936,1180 
  decisions.ts     |   94.76 |    88.06 |     100 |   96.67 | ...1738,1810,2009 
  disk.ts          |   93.69 |    87.77 |   96.61 |   97.02 | ...46,262,339,712 
  feature-base.ts  |   92.59 |     93.1 |      60 |   90.47 | 15,60             
  fids.ts          |   98.16 |    94.72 |   98.75 |   98.92 | 161,447,952-953   
  guard.ts         |    5.81 |        0 |       0 |    7.14 | ...80-154,180-183 
  issues.ts        |   95.99 |    91.16 |   96.61 |   97.48 | ...1171,1191-1201 
  junit.ts         |   94.49 |    87.35 |   97.72 |   96.35 | ...95-396,413,591 
  ledgers.ts       |   89.97 |    81.89 |   96.05 |   92.43 | ...2955,3140,3149 
  locks.ts         |   93.01 |    82.14 |   92.85 |   93.82 | ...65-366,553-554 
  loops.ts         |     100 |      100 |     100 |     100 |                   
  open-decision.ts |   94.29 |    89.16 |     100 |   99.06 | ...1,564,890,1490 
  plan-blocks.ts   |   91.86 |    84.25 |     100 |   92.01 | ...33-735,738-739 
  plan-versions.ts |     100 |     90.9 |     100 |     100 | 18                
  plans.ts         |   91.62 |    85.94 |   97.61 |   94.55 | ...75,584-586,750 
  prs.ts           |   91.26 |     88.5 |     100 |    93.2 | ...1479,1495-1496 
  repo.ts          |   98.92 |     96.2 |     100 |     100 | 72-73,227         
  ...w-findings.ts |   96.45 |    89.65 |   97.91 |   98.86 | ...1194-1195,1301 
  review.ts        |   89.86 |     77.7 |   97.87 |    92.7 | ...24,830,836,887 
  roadmap.ts       |   96.72 |       92 |     100 |   97.23 | ...02,522-524,528 
  run-facts.ts     |    94.7 |    90.05 |   99.24 |   95.51 | ...1563,1692-1693 
  runs.ts          |   90.95 |    84.16 |   99.28 |   92.46 | ...3042,3086-3090 
  runtime.ts       |   98.11 |    87.65 |   95.23 |     100 | ...78,324,344-349 
  scrub-secrets.ts |     100 |    76.47 |     100 |     100 | 41,56-62          
  skills.ts        |     100 |     92.3 |     100 |     100 | 98,103            
  status.ts        |   96.39 |     93.5 |     100 |   97.26 | ...,994,1011,1244 
  step-base.ts     |   93.75 |    82.35 |     100 |   97.95 | 108               
  step-table.ts    |   97.19 |    95.71 |     100 |     100 | ...84,305,325,465 
  steps.ts         |   91.39 |    84.64 |   96.06 |   92.07 | ...3036,3041,3043 
  ...y-findings.ts |   96.29 |    83.07 |     100 |   96.42 | ...18-225,331-332 
  summary.ts       |   96.39 |    90.23 |   98.41 |   97.68 | ...1190-1191,1244 
  tasks.ts         |   90.72 |    81.52 |   96.73 |   93.84 | ...08,925,956,960 
  test-blocks.ts   |   95.59 |    88.46 |   96.96 |   96.77 | 23-24,248-249     
  tests-base.ts    |   70.59 |    69.34 |   86.56 |      76 | ...1123-1133,1140 
  tests-changed.ts |   95.63 |    83.64 |     100 |   98.82 | 244-245           
  tests-jump.ts    |   93.93 |    78.57 |     100 |   93.33 | 28,40             
  tests.ts         |   95.21 |    89.08 |   97.72 |   96.24 | ...4425,4486-4487 
  time-split.ts    |   95.05 |    82.63 |     100 |   97.46 | 217,262-264       
  tracker.ts       |    91.4 |    84.04 |   97.43 |   93.44 | ...2109,2135-2140 
  workflows.ts     |    93.6 |    86.55 |   97.75 |   95.06 | ...2703,2992,3807 
  worktrees.ts     |   54.56 |    59.63 |   63.15 |   57.09 | ...2465,2468-2469 
 engine/install    |   93.64 |    85.81 |    96.8 |   96.29 |                   
  cloud-env.ts     |   96.69 |    91.01 |     100 |    99.3 | 240,255           
  managed-block.ts |   97.52 |    90.06 |     100 |     100 | ...35,340,346-347 
  manifest.ts      |     100 |    88.23 |     100 |     100 | 637-644           
  placeholders.ts  |     100 |    81.25 |     100 |     100 | 32-33             
  ...ate-copies.ts |   75.72 |    52.94 |   78.57 |    81.7 | ...41-143,204-221 
  version-file.ts  |     100 |    95.91 |     100 |     100 | 71,303            
  write.ts         |   92.35 |    86.36 |   95.09 |   94.95 | ...-498,1034,1365 
 engine/ledgers    |   94.94 |    92.26 |   96.93 |   96.39 |                   
  status.ts        |   94.49 |    92.29 |   94.95 |   97.28 | ...1445-1451,1485 
  telemetry.ts     |    95.2 |    92.24 |   98.28 |   95.91 | ...2436,2604,2970 
 engine/render     |   93.78 |    85.61 |     100 |   95.89 |                   
  hosts.ts         |   94.36 |    84.45 |     100 |   95.41 | ...63-264,695-696 
  models.ts        |   91.75 |    84.16 |     100 |   95.65 | ...82,268,290,324 
  trackers.ts      |     100 |      100 |     100 |     100 |                   
 engine/shared     |    99.6 |       98 |     100 |     100 |                   
  package-json.ts  |     100 |    96.77 |     100 |     100 | 65                
  ...ge-manager.ts |     100 |      100 |     100 |     100 |                   
  package-roots.ts |   97.82 |    88.88 |     100 |     100 | 43,79,142         
  ...cted-paths.ts |     100 |      100 |     100 |     100 |                   
  settings.ts      |     100 |    99.46 |     100 |     100 | 385               
  timeouts.ts      |     100 |      100 |     100 |     100 |                   
 engine/tools      |   89.58 |     84.7 |   95.83 |    90.3 |                   
  cli-doc.ts       |   71.42 |       70 |   93.75 |   69.44 | 94-104,109        
  instructions.ts  |   90.25 |    85.16 |      96 |   91.12 | ...1790-1875,1880 
-------------------|---------|----------|---------|---------|-------------------
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
 ELIFECYCLE  Command failed with exit code 1.
> [bkit] TRUNCATED — kept 2088 of 5007 lines (167 KB of 413 KB); the rest is NOT in this file, re-run the source to see it.
> Dropped content was NOT read. Its absence is not evidence.
