
> @cbartens/bkit@6.3.0 bkit:gate:changed /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> bash scripts/ci/bkit-machine-lock.sh run --lock tests -- node scripts/gate/bkit-gate-changed.mjs .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/tests-base.js dist/shared/chats.js scripts/harvest/bkit-harvest.test.mjs

[machine-lock] ⏳ bkit tests run bkit:gate:changed 1225-test-commands-enforce build-holistic-gate is waiting for tests (up to 60s), 4th in line: in use by bkit tests run bkit:gate:changed 1785-server-proxied-web build-group-gate-1 — /Users/christian/Documents/GitHub/app-gether-life/.worktrees/1785-server-proxied-web (pid 85379, since 18:18:25), last run took 1m20s; bkit tests run bkit:gate:changed 1237-shared-findings-engine build-holistic-gate — /Users/christian/Documents/GitHub/bkit/.worktrees/1237-shared-findings-engine (pid 28956, since 17:53:19), last run took 0m3s

[bkit:gate:changed] related: vitest related --run --passWithNoTests .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/tests-base.js dist/shared/chats.js scripts/harvest/bkit-harvest.test.mjs

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/commands/workflow/tests-base.integration.test.ts (54 tests) 154831ms
   ✓ local gate evidence capture (3)
     ✓ captures the original local gate generation at completion 1683ms
     ✓ isolates two overlapping executed gates sharing requested output paths 2979ms
     ✓ keeps a queue-only contender from changing another gate's evidence 2442ms
   ✓ unchanged failed-file diagnosis (26)
     ✓ retains the formal count when one report disappears or another report takes its place 3362ms
     ✓ verifies newly generated checkout-relative evidence without exempting sibling files 5644ms
     ✓ requires the recorded failing names and keeps pre-existing files in the source comparison 2453ms
     ✓ keeps a source file selected as the raw log in the checkout comparison 1088ms
     ✓ uses tested on a local formal row with no source discriminator 3138ms
     ✓ diagnostic comparison preserves an explicit original file during class fallback 7079ms
     ✓ diagnostic comparison keeps ambiguous original identities unknown 4962ms
     ✓ diagnostic comparison does not substitute a same-name case from another class 5442ms
     ✓ diagnostic comparison runs each unchanged failed file once 1714ms
     ✓ diagnostic comparison retains original reports beside its own outcomes 1345ms
     ✓ withholds PASS when a copy could stand in for a second formal failure with the same saved label 747ms
     ✓ keeps an unverified or changed checkout from supplying an unchanged result 1127ms
     ✓ cannot verify a comparison when the runner edits the tracked source 1295ms
     ✓ diagnostic comparison keeps missing reports setup failures and unresolved paths unknown 2300ms
     ✓ diagnostic assertion messages cannot establish a process timeout or machine-load cause 1372ms
     ✓ diagnostic comparison preserves a verified lock wait without a test verdict 5106ms
     ✓ does not attribute a later report generation to the original suite 2080ms
     ✓ compares distinct classes in one file with one runner invocation 2194ms
     ✓ keeps formal counts when original evidence is incomplete or legacy 5442ms
     ✓ returns unknown for two formal failures sharing one journal and normalized log 1771ms
     ✓ keeps gate generations separate across resume and reused log retries 3911ms
     ✓ recognizes passing reports and custom logs by captured provenance 1988ms
     ✓ recognizes an unchanged prior diagnostic output on the next invocation 4307ms
     ✓ rejects source edits and unsafe generated output claims 9392ms
     ✓ invalidates passing observations when source or capture changes during comparison 7531ms
     ✓ reads a complete gate capture as recorded with no hash or resolved-path re-check, and a capture file shorter than its manifest as unknown 4593ms
   ✓ bkit tests base (19)
     ✓ reports all from a local run at the merge-base 859ms
     ✓ a failing file absent at the base commit is the branch's 427ms
     ✓ an undeclared bkit:test:file reads unknown 394ms
     ✓ a failed base install reads unknown and removes the worktree 422ms
     ✓ installs at base with --frozen-lockfile --prefer-offline 612ms
     ✓ copies the worktreeCopy entries into the base checkout 653ms
     ✓ a base file run that writes no report reads unknown 730ms
     ✓ a missing required flag is a usage error 301ms
     ✓ a passing CI run at the exact base sha settles none without a local run 696ms
     ✓ a CI run that cannot settle the base falls back to the local run 5808ms
     ✓ a pull_request-event CI run at the base sha does not settle none 1011ms
     ✓ a base file run that exits non-zero without the failing case reads unknown 874ms
     ✓ a case skipped at the base commit reads unknown, not the branch's 855ms
     ✓ the base test run does not inherit the hooks-off git config 853ms
     ✓ adopt follows the run's runtimeWorktrees 1810ms
     ✓ worktreeInstall off reads unknown 465ms
     ✓ preserves pinned plain base numbers and nested-report case order 4167ms
   ✓ group 2 output containment and removed diagnostic receipts (2)
     ✓ refuses to overwrite symlink targets at log or artifact paths during tests run 4187ms
     ✓ keeps source verified after a prior checkout-relative diagnostic output is removed 12343ms
   ✓ group 3 symlinked checkout alias and --out containment (2)
     ✓ verifies an unchanged checkout and bound capture when invoked through a symlinked checkout alias 6599ms
     ✓ refuses to overwrite a symlink target at --out 4577ms
   ✓ group 4 symlinked status file and base rerun log containment (2)
     ✓ refuses to append to symlinked status file targets during tests run 2887ms
     ✓ refuses to overwrite symlink targets under the base rerun log directory 4357ms
 ✓ .bkit/core/engine/commands/workflow/tests.test.ts (283 tests) 69047ms
   ✓ closed workflow runs do not supply a slop base to the full gate 709ms
   ✓ a newer debug run prevents a completed build from supplying its slop base 540ms
   ✓ a gate run inside a workflow run gets the run's start commit as SLOP_BASE_REF, and a set SLOP_BASE_REF wins 2572ms
   ✓ a passing diagnostic leaves the original gate failed and its counts unchanged 1005ms
   ✓ CI evidence test rounds (5)
     ✓ runs local gates only after current-generation remediation or soak 722ms
   ✓ bkit tests run (14)
     ✓ --tail bounds the echoed lines; --tail=0 echoes none 331ms
   ✓ bkit tests run --file (10)
     ✓ appends one test-run row per run, pass or fail, with the step, attempt, run number and verdict 684ms
     ✓ a run stopped at the tests-lock hold limit exits 4 and writes a row with no verdict, never a FAIL 388ms
     ✓ numbers runs within the workflow's active run and per step 1357ms
     ✓ tests run --file records the tested snapshot on its test-run row 568ms
     ✓ a FAIL test-run row records each failing case as file and name 561ms
     ✓ a PASS test-run row records no failed tests 1338ms
     ✓ failedTests keeps at most 100 sorted names and sets failedTestsTruncated 591ms
     ✓ without --file no row is written and the output carries row null 311ms
     ✓ preserves the formal result when local evidence capture is unavailable 1870ms
   ✓ bkit tests run --changed-since (21)
     ✓ changed-since runs the changed gate on changed files and writes a test-run row 800ms
     ✓ rebased build-group-start parentSha from status route scopes --changed-since to the group's own commits even after pruning 2142ms
     ✓ changed-since runs the --gate whole when bkit:gate:changed is undeclared 628ms
     ✓ changed-since with no changed files writes a PASS row and runs nothing 400ms
     ✓ the nothing-to-run row records the tested snapshot 450ms
     ✓ an empty selection replaces a reused red log before recording its zero-file PASS 484ms
     ✓ an empty selection whose raw log cannot be written records no PASS 499ms
     ✓ --since-pass-of tests only the files that differ from the newest passing run's snapshot 1656ms
     ✓ --changed-since and --since-pass-of ignore bkit bookkeeping records 1315ms
     ✓ --since-pass-of skips failing runs and steps it does not name 2117ms
     ✓ --since-pass-of falls back to --changed-since with no passing run 1408ms
     ✓ --since-pass-of falls back to --changed-since when the snapshot is gone 779ms
     ✓ changed-since counts failures from the changed gate's JUnit reports 726ms
     ✓ changed-since refuses a sha that names no commit 351ms
     ✓ a change that only deletes a file runs the gate on the files that mention it 920ms
     ✓ a deleted file that no file mentions passes and the log says so 603ms
     ✓ a failed importer search runs the whole check 937ms
     ✓ --changed-since=feature-base starts at the feature's start commit 1086ms
     ✓ --changed-since=feature-base with no origin/dev meeting point measures from origin/dev and says so 315ms
     ✓ changed-since on a tests-lock wait exits 81 with no row and reports lockHolder 807ms
   ✓ bkit tests run — targets under a linked folder (1)
     ✓ tests run accepts --log, --artifact and --file under a linked folder and keeps its three accident refusals 1263ms
   ✓ bkit tests run — push-gate receipt (7)
     ✓ a passing required push gate records a receipt 582ms
     ✓ a passing required push gate with only bookkeeping uncommitted records a receipt 549ms
     ✓ a failing required push gate leaves the failed marker 456ms
     ✓ uncommitted code blocks the receipt until it is committed 881ms
     ✓ a staged rename of code into a bookkeeping path records no receipt 432ms
     ✓ only the required push gate records a receipt 446ms
     ✓ a gate that gave up on the tests lock exits 81 from the status file and records no receipt 476ms
   ✓ bkit tests red / green (54)
     ✓ runs each planned test file once and writes one build-tests-red row with a state and blob per planned test 333ms
     ✓ a file that fails to load is a red of kind red-not-loaded 335ms
     ✓ a PASSES line in the writer's log turns a passing test into passed-accepted 338ms
     ✓ a planned test file failing bkit:lint:file is a lint gap, and the file is not run 496ms
     ✓ a test an earlier row of the group proved red is not run again unless its file changed, and green reads every row 679ms
     ✓ per-test proof (5)
       ✓ records each test's own lines, and a proven red stands while they are unchanged, whatever else in the file changes 387ms
       ✓ an existing test the tests step changed and that passes is updated, with the group's start commit, and green lists it for the verifier 524ms
       ✓ an update that only adds lines to the test is additive, and the report says no expectation was dropped 395ms
       ✓ groupStartSha maps a rebased build-group-start parentSha to the rebased commit's parent so updated tests keep their base even after pruning 776ms
     ✓ takeover (8)
       ✓ tests red records a failing takeover as red with from 311ms
       ✓ tests red records a passing build-written takeover as taken-over over a PASSES line 336ms
       ✓ tests red records a passing pre-run takeover as updated against the run start 485ms
       ✓ tests red records from as the owner when an unbuilt task between the two names the test 385ms
       ✓ tests green lists a takeover whose nearest earlier task has no red as taken over from the owner 411ms
       ✓ a resumed tests red skips a taken-over entry 434ms
       ✓ tests green lists takenOver and never counts it as a gap or unproven 421ms
     ✓ green reads the group's build-tests-red rows: a planned test not passing now is not-green, and no row leaves every planned test unproven, never a gap 704ms
     ✓ green: a passed-accepted test is already landed, not a gap 401ms
     ✓ green: a red state the tests step left as a gap is unproven, naming the state 337ms
     ✓ green: task-like text outside every block is a plan-level gap, and the rest is still audited 342ms
     ✓ green: a DELETE still referenced in the tree is a delete-still-referenced gap 374ms
     ✓ green: a file moved to a CREATE of the same name is referenced only by imports of the old path 474ms
     ✓ green: a DELETE named only in a superseded keyed-ledger row is not a reference; the current row still is 435ms
     ✓ green: DELETE file check ignores bare-word mentions and historical docs/plans/**/logs/** while catching real imports 546ms
     ✓ green: a killed git grep during DELETE check exits 4 as a tool failure, not a delete-still-referenced gap 565ms
     ✓ green prints a verdict and a fixable per gap: every gap fixable is CONCERNS 500ms
     ✓ green folds a multi-line failure message onto its gap line, so a ## line never ends the Gaps section 352ms
     ✓ green: lists each gap kind, with the runner output 349ms
     ✓ test exceptions (3)
       ✓ green reads a TEST EXCEPTION field inside the block: it clears a missing red only from a human-made commit, never not-green 639ms
     ✓ refuses tests red after a group code step until a new build-plan-tests row reopens the group 365ms
     ✓ refuses tests red in an active build run once build-tests-red consumed the group build-plan-tests row 355ms
   ✓ bkit tests run — status lock and compatibility publication (5)
     ✓ publishes compatibility reports atomically without mixing or crashing on a concurrent clear 308ms
     ✓ refuses symlinked or directory status lock files without reading target contents or crashing with EISDIR 910ms
 ✓ .bkit/core/engine/commands/land.test.ts (46 tests) 26546ms
   ✓ pushToDev (32)
     ✓ runs docs/plans/notes.md through its declared gate in the built checkout 1128ms
     ✓ runs code.ts through its declared gate in the built checkout 1026ms
     ✓ runs code.ts through its declared gate in the built checkout 1086ms
     ✓ runs docs/audits/202611/logs.md through its declared gate in the built checkout 1056ms
     ✓ runs an audit template's project-section change through bkit:gate:min 1161ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"process.exit(7);"} 910ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('notes.txt', 'gate mutation');"} 923ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"script":"fs.writeFileSync('untracked.txt', 'gate output');"} 977ms
     ✓ refuses a failed or unverifiable landing before updating the remote: {"missing":true} 587ms
     ✓ runs the full gate for replayed debug code 864ms
     ✓ copies ignored inputs while retaining the built checkout's tracked files 1014ms
     ✓ installs local dependencies against the built target tree 825ms
     ✓ runs the configured frozen install even without root dependencies 548ms
     ✓ isolates installation from the main checkout's workspace (target workspace: false) 550ms
     ✓ isolates installation from the main checkout's workspace (target workspace: true) 586ms
     ✓ lands the commit on origin/dev and leaves the main checkout alone 617ms
     ✓ never pushes local dev commits missing from origin/dev 632ms
     ✓ dev moved: rebuilds on the new dev and pushes again 1219ms
     ✓ dev moved before every push: exhausted, nothing landed 1744ms
     ✓ any other refusal is returned, not retried 578ms
     ✓ pushToDev replays a commit range onto origin/dev 728ms
     ✓ a replay retries on the new dev when dev moved 1177ms
     ✓ pushToDev log line names what it lands 778ms
     ✓ runs no git hooks in the throwaway checkout, and says so 778ms
     ✓ removes a locked throwaway a killed landing left behind, then lands 722ms
     ✓ a push that fails without a server answer is returned once, never retried 658ms
     ✓ a fetch that loses the origin/dev ref race retries and lands 881ms
     ✓ a fetch that loses the origin/dev ref race on every attempt is returned as fetch-failed 715ms
     ✓ lands from a clone whose fetch refspec omits dev 770ms
     ✓ pushToDev runs the landing gate and pushes while the load is above the limit, because landing skips the load check 869ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 270352ms
   ✓ bkit workflows start (22)
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1452ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 358ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 504ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 497ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 487ms
       ✓ workflows start writes a session row with platform unknown when no host is found 463ms
       ✓ a run resumed in another host gets a second session row naming that host 746ms
     ✓ opens the next run after a finished one, and after another workflow's run 405ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 382ms
     ✓ design / plan / build / debug book in the current worktree 318ms
     ✓ --lock-held checks the lock is ours 415ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 430ms
   ✓ bkit workflows start — resume facts (12)
     ✓ an OPEN decision of an earlier run never resurfaces 364ms
     ✓ workflows start reports openDecision for a DECIDED decision file that no build-decision row names 302ms
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 743ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 324ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1235ms
     ✓ workflows fail adds next:debug alongside bkit:merged and bkit:failed on post-merge red ship CI 397ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 393ms
     ✓ aborts a rebase only when one is in progress 474ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 452ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 651ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 831ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 342ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 780ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 782ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 357ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 410ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 367ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 407ms
     ✓ skips an error file in the log folder that is a directory 405ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 385ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 825ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 631ms
     ✓ scrubs an AWS key ID followed by more letters, digits or an underscore 311ms
     ✓ redacts the values of credential env vars named KEY, PASS or WEBHOOK from the error and stderr files 429ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 374ms
     ✓ a debug run in SOAK mode always needs a handover 315ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 666ms
       ✓ counts subagents of an earlier chat the run's session rows name 640ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 523ms
       ✓ records no context block, and still closes, outside a Claude Code session 550ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 720ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 686ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 857ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 597ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 535ms
     ✓ records ending held and publish false on the workflow-done row 479ms
     ✓ defaults the close row to ending done 468ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 479ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 479ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 474ms
     ✓ always writes the telemetry, whatever the runtime 427ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 419ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 503ms
     ✓ an unwritable stats path is logged and never fails the close 483ms
     ✓ appends the completeness row before the workflow-done row 530ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 460ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 474ms
     ✓ writes one completeness row per close 798ms
     ✓ leaves out the previous run's rows that share a second with this run's start 446ms
     ✓ still closes when the completeness check throws 505ms
     ✓ still closes when the completeness row write throws 518ms
     ✓ ship: run.pr, size of the squash commit, and coverage 545ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 741ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 470ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 436ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 590ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 533ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 589ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 533ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 551ms
     ✓ --record-step writes the close step's row before workflow-done 406ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 540ms
     ✓ --number without --outbox is a usage error 595ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 665ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 652ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 571ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 548ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 472ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1342ms
     ✓ --flush with nothing to record commits and pushes nothing 679ms
     ✓ --flush carries the named worktree's logs into the dev commit 1300ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1778ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 2135ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 2064ms
     ✓ closePr titles the PR by the record it carries 2315ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 14883ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 3414ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 4079ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 3367ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 2817ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 3091ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 2434ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2026ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 4694ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 15030ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 3607ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 3455ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 5100ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 3334ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 3526ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 3781ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 3676ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 4069ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 2600ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 1899ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1838ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 3076ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2688ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 2827ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 3122ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 3488ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 5241ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 3629ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 3825ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 918ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 633ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 1061ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 973ms
       ✓ --ref, no push → route stop, no message 638ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 1180ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 2951ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 2818ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1500ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1728ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1448ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1492ms
     ✓ --push on dev never carries a row whose references name another feature 1497ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1395ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2569ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1318ms
     ✓ --push commits in the named worktree, not the checkout it runs from 692ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 1773ms
     ✓ preserves unlanded file deletions and ledger additions on close 3558ms
     ✓ preserves dirty work and uncertain branch evidence during close 3274ms
     ✓ preserves a local feature ref changed after its cleanup proof 3515ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1870ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1356ms
     ✓ a close that landed releases the lock 1780ms
     ✓ removes the worktree before it releases the lock 1770ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2254ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13456ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3124ms
       ✓ closePr refuses when the PR base is unknown 1633ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1350ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 399ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 398ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 683ms
     ✓ a second run's record does not let this FID's close commit 329ms
     ✓ record is present after workflows close and before the push 744ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1342ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1144ms
       ✓ a run closed by workflow-failed keeps no parked copy 1296ms
       ✓ a run closed by workflow-done keeps no parked copy 1382ms
       ✓ a FAILED run gets no row 1166ms
       ✓ a DONE run gets no row 1296ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1030ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 481ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 340ms
     ✓ puts each --line after the summary, in flag order 334ms
     ✓ --summary prints the file and keeps a copy in --outbox 338ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 332ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.integration.test.ts (117 tests) 272309ms
   ✓ ship feature reconciliation wiring (2)
     ✓ reconciles cloud and laptop feature commits through the command boundary 2503ms
     ✓ keeps a newer remote feature tip while closing the landed local tip 69143ms
   ✓ bkit worktrees setup — mint (create) (20)
     ✓ cuts feat/{fid} off a freshly fetched origin/dev, even when the clone's fetch refspec skips dev 967ms
     ✓ cuts feat/{fid} off origin/dev for design and plan, even while local dev is ahead 761ms
     ✓ cuts feat/{fid} off local dev for build while it is ahead of origin/dev, and says so 725ms
     ✓ stays on origin/dev when local dev has diverged from it, and says so 980ms
     ✓ runs direnv allow on a .envrc identical to the main checkout's 1111ms
     ✓ leaves a .envrc that differs from the main checkout's unallowed, and narrates direnv failures 1966ms
     ✓ setup with an .envrc differing from the main checkout's reports that the push will block 910ms
     ✓ copies the configured list, narrates each missing entry, and nothing outside it 562ms
     ✓ reads package.json bkit.workflows.worktree: copy list (files and folders) and install off 319ms
     ✓ links bkit's own .bkit/.env to the main checkout's, so the worktree can sign in 652ms
     ✓ creates no .bkit/.env and reports none when the main checkout has none 620ms
     ✓ design installs dependencies like build and debug 653ms
     ✓ plan installs dependencies like build and debug 688ms
     ✓ design stops on a failed install (5) 752ms
     ✓ plan stops on a failed install (5) 892ms
     ✓ adds the existing local feat/{fid} rather than cutting a new one 1266ms
     ✓ tracks origin/feat/{fid} when only the remote has it 1054ms
     ✓ reports a failed install with its own exit code, after the worktree is ready 748ms
     ✓ reports a package manager that could not run (127) apart from a failed install 981ms
   ✓ bkit worktrees setup — mint (resume) (86)
     ✓ rebases onto origin/dev and clears a stale sentinel 2770ms
     ✓ build: a conflict is left in progress for the resolver, with sentinel and log 4787ms
     ✓ design: a conflict is left in progress for the resolver, with sentinel and log 3832ms
     ✓ build: a branch that tracks its rebase log can continue the paused rebase 2029ms
     ✓ plan: a branch that tracks its rebase log can continue the paused rebase 3428ms
     ✓ design: a branch that tracks its rebase log can continue the paused rebase 3667ms
     ✓ a plan-closed branch with a leftover push (2)
       ✓ a plan-closed branch with a leftover push: branches rebase keeps dev's copy and setup then starts 4020ms
       ✓ a code conflict beside the plan logs still stops the start, and the reason names the rule 3163ms
     ✓ rebases onto local dev while it is ahead of origin/dev, without rewriting its commits 1915ms
     ✓ refuses a resumed design / plan worktree whose branch carries unpushed dev work 2154ms
     ✓ debug preserves failed CI ancestry when dev changes b.txt 2201ms
     ✓ debug preserves failed CI ancestry when dev changes a.txt 2593ms
     ✓ build: commits a failed ship's leftovers, drops the logs dev already holds, then rebases 3764ms
     ✓ build: a resume after a refused step commits the run record only and sets the source edits aside 3713ms
     ✓ build: an untracked source file left by a failed run is set aside and removed from the tree 3375ms
     ✓ build: the set-aside patch applies on the pre-carry HEAD and gives back the failed run's tree 3773ms
     ✓ build: a leftover binary file is held byte for byte in the patch and restored 3510ms
     ✓ build: an untracked file in a directory that exists only as a leftover is set aside and its directory removed 3141ms
     ✓ build: a leftover in a path with a space is set aside 3743ms
     ✓ build: a resume with no leftover outside the record writes no patch and says so 3228ms
     ✓ build: a patch that cannot be written stops the resume with the tree as it found it 1707ms
     ✓ build: a set-aside patch applies whatever the repo's diff config (diff.external, diff.noprefix, color.diff) 1870ms
     ✓ build: a leftover with a textconv diff driver is set aside byte for byte 1968ms
     ✓ build: a staged leftover deleted from the tree never rides into the carry commit 1704ms
     ✓ build: a staged edit whose tree copy is back at HEAD is set aside, not committed 1647ms
     ✓ build: a leftover nested git repository never crashes the resume and keeps its files 1774ms
     ✓ build: restoring a file over a directory preserves a hidden ignored file 1511ms
     ✓ build: restoring a file over a directory preserves a hidden nested repository 1402ms
     ✓ build: restoring a file over a fully saved directory succeeds 2277ms
     ✓ build: a partial set-aside reports its recovery patch and retains ignore rules 2385ms
     ✓ build: saves an ignored submodule commit alone 4908ms
     ✓ build: saves an ignored submodule commit beside a source edit 4446ms
     ✓ build: commits only protective untracked ignore rules and keeps personal files across two successful resumes 5842ms
     ✓ build: keeps an untracked protective rule when a changed tracked rule goes into the patch 3969ms
     ✓ build: a retry after partially removing ignore rules preserves personal files 4429ms
     ✓ build: refuses normalized bytes before removing the original with eol=lf 1978ms
     ✓ build: refuses normalized bytes before removing the original with eol=crlf 1286ms
     ✓ build: a text edit that round-trips through Git attributes remains recoverable 1444ms
     ✓ build: refuses bytes that a detached recovery worktree would check out differently 1392ms
     ✓ build: refuses before a protective rule is hidden by a restored parent rule 1741ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (shared.excludes) 1687ms
     ✓ build: honors a repo-relative excludes file when deciding whether to carry a rule (./config/shared.excludes) 1589ms
     ✓ build: honors a stable excludes file with different case in the config 1648ms
     ✓ build: refuses a changed excludes file when Git and disk spell it differently 1113ms
     ✓ build: preserves the tree when the excludes file depends on parent traversal after a directory link 1653ms
     ✓ build: preserves the tree when the excludes file depends on a changed intermediate link 1706ms
     ✓ build: preserves directory spelling and ignored siblings of a case-only directory rename 1654ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("base\n") 1459ms
     ✓ build: recovers the spelling and bytes of a case-only rename ("unstaged after rename\n") 1476ms
     ✓ build: restores literal ignore-rule bytes after the checkout attributes change 2265ms
     ✓ build: the recovery instructions in the patch restore attributes and draft bytes together 1452ms
     ✓ build: refuses an empty sibling directory before removing its saved neighbor 1558ms
     ✓ build: refuses a newly staged submodule before changing the tree or index 1294ms
     ✓ build: a submodule with a changed commit survives resume 2707ms
     ✓ build: a submodule with an inner edit survives resume 2359ms
     ✓ build: a failed HEAD listing stops the set-aside before any tracked file is touched 1876ms
     ✓ build: a staged edit outside the record never rides into the carry commit 1962ms
     ✓ build: a staged leftover deleted from the tree puts only itself in the patch, never the record or a copied entry 1997ms
     ✓ build: a failed index listing stops the set-aside before any unstaged edit is lost 1566ms
     ✓ build: a nested git repository left in place still rebases past engine-call rows the carry commit's hook appended 1550ms
     ✓ keeps a dropped log that differs from dev's copy outside the tree, and removes an identical one 1244ms
     ✓ keeps a dangling untracked symlink among the dropped logs as a link, and still starts 1252ms
     ✓ keeps an untracked symlink to a folder among the dropped logs as a link, leaving the folder untouched 1189ms
     ✓ resumes when a tracked .env in the copy list differs from the main checkout's, and never commits it 1490ms
     ✓ commits leftovers when a copy entry points outside the checkout 1246ms
     ✓ never commits the entries setup copies in from the main checkout 1466ms
     ✓ never commits bkit's own .bkit/.env, even where .gitignore lost its line 1473ms
     ✓ resumes with bkit's own env in the copy list (.bkit/.env) 699ms
     ✓ resumes with bkit's own env in the copy list (./.bkit/.env) 613ms
     ✓ skips the owned env with Windows path normalization (.bkit/.env) 609ms
     ✓ skips the owned env with Windows path normalization (./.bkit/.env) 768ms
     ✓ skips the owned env with Windows path normalization (.bkit\.env) 782ms
     ✓ skips the owned env with Windows path normalization (.\.bkit\.env) 801ms
     ✓ re-links bkit's own .bkit/.env on resume, so a worktree made earlier heals itself 1088ms
     ✓ leaves a worktree .bkit/.env that differs from the main checkout's, and says so 1210ms
     ✓ refreshes a bkit-made .bkit/.env copy after the main checkout's token changes 1319ms
     ✓ reports a .bkit/.env it could neither link nor copy, instead of throwing 517ms
     ✓ leaves a clean worktree's history alone 1322ms
     ✓ a rebase that cannot start (the leftovers' commit refused) writes the sentinel with its own exit code 1461ms
     ✓ rebases past engine-call rows the carry commit's hook appended to the status file, and puts them back 1574ms
     ✓ still refuses a status file the carry commit's hook dirtied with any other row: exit 9 1770ms
     ✓ rebases past friction rows the carry commit's hook appended, and puts them back 1729ms
     ✓ puts friction rows back after a rebase onto a dev that appended to the same file 1871ms
     ✓ still refuses a friction file the carry commit's hook dirtied with another kind: exit 9 1530ms
     ✓ does not mark a resumed worktree it did not create 733ms
   ✓ bkit worktrees setup — a host-made worktree on feat/{fid} (2)
     ✓ plan from a host-made worktree on feat/{fid} adopts it without rebasing 446ms
     ✓ refuses plan from a host-made worktree whose branch carries unpushed dev work 330ms
   ✓ bkit worktrees setup — debug adopts, never mints (2)
     ✓ adds a worktree for an existing feat/{fid}, marks it, installs 410ms
   ✓ bkit worktrees setup — ship (2)
     ✓ ships origin's feat/{fid} over the session branch when only the remote has it 688ms
     ✓ mints feat/{fid} off origin/dev from a dev session, and does not rebase on resume 1293ms
   ✓ bkit worktrees remove (1)
     ✓ preserves a worktree setup created when it holds uncommitted changes 698ms
 ✓ .bkit/core/engine/commands/workflow/branches.test.ts (331 tests) 277830ms
   ✓ bkit branches parse (2)
     ✓ rejects missing explicit and ambiguous existing branch selections 320ms
   ✓ branches rebase: behaviour (32)
     ✓ resolves a ledger conflict and completes the rebase, with no .gitattributes 800ms
     ✓ --file records the completed rebase as an engine-action row, from the old tip to the new 797ms
     ✓ writes the note worktrees setup held during the pause ahead of its own lines, then drops it 403ms
     ✓ a refused --continue carries git's own reason 444ms
     ✓ --file records nothing for a refused rebase 346ms
     ✓ refuses a code conflict and aborts the rebase on the spot 419ms
     ✓ a refused rebase whose --abort itself fails: aborted false, exit 3, ABORT FAILED in the log 794ms
     ✓ refuses a mixed set without mutating the resolvable ledger in it 396ms
     ✓ produces byte-identical output to merge=union 887ms
     ✓ restores a trailing newline so the next append starts on its own line 670ms
     ✓ skips a commit the resolution emptied instead of stalling the rebase 607ms
     ✓ keeps going when the skip lands on a next commit that conflicts again 889ms
     ✓ refuses a union that leaves a line which is not JSON 441ms
     ✓ unions docs/roadmap.md without de-duplicating its repeated lines 601ms
     ✓ resolves a lockfile from the rebase target's copy, then regenerates it 926ms
     ✓ refuses a lockfile whose regenerate command fails 608ms
     ✓ settles a generated register on the rebase target's copy, then rebuilds and commits it 1174ms
     ✓ carries the branch's edit to the hand-written region onto the target's copy 863ms
     ✓ keeps the target's edit to the hand-written region when the branch left it alone 769ms
     ✓ refuses and aborts when both sides changed the hand-written region 486ms
     ✓ keeps the target's copy unrebuilt when the repo has no rebuild script 557ms
     ✓ completes the rebase when the rebuild fails, keeping the target's copy and logging why 668ms
     ✓ settles a doc's generated block on the target's copy, keeps the branch's other edits, then rebuilds 771ms
     ✓ refuses and aborts when the doc also conflicts outside the generated block 549ms
     ✓ merges the install record entry by entry, taking the target's value where both sides changed one 707ms
     ✓ refuses and aborts when a side deleted the install record 387ms
     ✓ refuses a conflicted doc the repo's script does not list 354ms
     ✓ --sentinel and --log-file record a refusal and survive the abort 323ms
     ✓ removes a stale sentinel when the rebase succeeds 435ms
     ✓ resolves two ledgers conflicting in the same commit in one pass 592ms
     ✓ resolves a conflict in each of two replayed commits across rounds 516ms
   ✓ branches rebase: plan-closed branch with a leftover push (17)
     ✓ takes the rebase target's copy of a plan log both sides added, and completes the rebase 606ms
     ✓ takes the target's copy in each round when the branch changed the plan log in a later commit 761ms
     ✓ completes the rebase when the branch ends on the same plan-log bytes as the target, emptying its commit 592ms
     ✓ settles the feature's plan file on the target's copy and still unions status.jsonl in the same pass 628ms
     ✓ refuses another feature's plan log and names the rule in the reason 404ms
     ✓ refuses a code conflict beside the plan logs, leaving the plan log unresolved 375ms
     ✓ keeps a differing branch copy larger than 1 MiB aside and names it 619ms
     ✓ names the kept branch copy in the rebase log by an outbox-relative path, never an absolute one 608ms
     ✓ gives a branch not named feat/{fid} no plan-log rule 424ms
     ✓ does not silently drop a later branch edit to the plan file when dev changed an adjacent line 865ms
     ✓ refuses and aborts the rebase when the branch's differing plan-log copy cannot be kept aside 893ms
     ✓ removes only the glob-named plan log dev deleted and keeps the feature's other logs 995ms
     ✓ gives a branch whose feat/ suffix is not a feature id no plan-log rule 471ms
     ✓ names the plan log whose rebase-target copy emptied the commit on the SKIPPED line 598ms
     ✓ names a plan log the branch deleted and dev edited on the SKIPPED line 626ms
     ✓ takes dev's copy of only the glob-named plan log and still unions the ledger its name matches 902ms
     ✓ keeps every differing branch copy of one rebase under one dropped-logs/{time}/ folder 915ms
   ✓ branches anchor-read (19)
     ✓ --against (build's Plan Current trigger) (10)
       ✓ skips (12) with no plan file 352ms
       ✓ skips (12) with no anchor 350ms
       ✓ skips (12) when the base is unreachable in this clone 482ms
       ✓ skips (12) when nothing landed since the base 461ms
       ✓ runs (0) with the landed path count once dev moved 854ms
       ✓ errors (2) when the --against ref does not exist, instead of skipping 381ms
       ✓ --against-dev-base (the dev a feature branch is based on) (4)
         ✓ sees a landing on local dev that is not pushed yet (#1220) 550ms
         ✓ compares with origin/dev when local dev is behind it 750ms
         ✓ names the ref it skipped on when local dev and origin/dev match 342ms
         ✓ errors (2) when --against is given as well 311ms
   ✓ branches push (21)
     ✓ pushes a feature branch with --force-with-lease and reports the ref pushed 626ms
     ✓ refuses a dev push with no shared-checkout record (exit 20) and pushes nothing 383ms
     ✓ a feature-mode push of an amended dev is refused rather than forced 526ms
     ✓ pushes when the pre-push hook prints more than Node's 1MB default 836ms
     ✓ runs exactly one git push 785ms
     ✓ --set-upstream records the upstream 549ms
     ✓ refuses with no branch checked out 376ms
     ✓ --mode=dev refuses a feature checkout 355ms
     ✓ --require-ci refuses a HEAD carrying a skip-CI token, in any spelling 833ms
     ✓ --require-ci merges dev's new ledger rows in before pushing, so GitHub sees no conflict 1372ms
     ✓ --require-ci pushes as-is when dev has not moved 599ms
     ✓ --mode=feature without --require-ci never merges dev (ship's force-push) 1071ms
     ✓ --require-ci stops (11) and pushes nothing when dev's commits conflict outside docs/ and the ledgers 1408ms
     ✓ --require-ci also reads the message body, as the HEAD-Subject Assertion did 376ms
     ✓ --mode=abort never pushes into an open PR, and says what was not pushed 609ms
     ✓ --mode=abort pushes when the branch has no open PR 533ms
     ✓ --mode=abort hands the probe to MCP (80) when gh fails 476ms
     ✓ --mode=abort hands the probe to MCP (80) when gh is not installed 345ms
     ✓ --open-pr carries the MCP answer and skips gh 464ms
     ✓ --mode=abort on dev pushes plainly without probing 460ms
     ✓ rejects an unknown mode 376ms
   ✓ branches push — in place on dev with a shared-checkout record (10)
     ✓ push after a replay reports the pushToDev sha not HEAD 1949ms
     ✓ replay build callback cherry-picks exactly the recorded SHAs 785ms
     ✓ replay conflict exits non-zero naming the paths and removes the throwaway checkout 861ms
     ✓ a server-refused pushToDev exits EXIT_PUSH_FAILED naming the refusal 1890ms
     ✓ skip-ci HEAD on the replay is refused 584ms
     ✓ a skip-ci foreign HEAD does not block a replay whose last run commit is clean 1422ms
     ✓ abort mode on dev with a record pushes only recorded SHAs 2007ms
     ✓ a level local dev is a plain push, recording nothing extra 717ms
     ✓ a record with no commits pushes nothing 592ms
     ✓ without a record the dev push is refused (exit 20), pushing nothing 491ms
   ✓ branches push --mode=plain (5)
     ✓ pushes the branch without a force flag and records the upstream 869ms
     ✓ a rewritten branch is refused, never forced 638ms
     ✓ refuses dev and main with exit 21 and pushes nothing 428ms
     ✓ --ahead-of fetches the ref and refuses a branch with no commits beyond it (exit 21) 1169ms
     ✓ refuses a detached HEAD (exit 5) 509ms
   ✓ branches push --commit (5)
     ✓ stages everything, makes the marker commit with the auto-route suffix, and pushes it 1080ms
     ✓ the marker commit leaves out a copied-in worktree.copy entry (.env) 960ms
     ✓ an empty tree still gets the marker commit, without the suffix when bkit:auto is absent 1038ms
     ✓ a re-run after the commit landed pushes again without a second marker commit 1051ms
     ✓ --commit needs --file and --workflow, and refuses a skip-CI token in the message 617ms
   ✓ branches fast-forward (4)
     ✓ fetches and fast-forwards onto the remote branch 1268ms
     ✓ an up-to-date branch is a no-op 656ms
     ✓ refuses a diverged branch with exit 22 and leaves HEAD where it was 915ms
     ✓ a fetch that fails exits 10 374ms
   ✓ branches scan-diff (41)
     ✓ scan-diff does not treat an existing skip in a re… 485ms
     ✓ scan-diff still reports a new skip when its test … 509ms
     ✓ scan-diff reports a skip moved onto a different t… 521ms
     ✓ scan-diff does not cancel a skip moved between am… 500ms
     ✓ scan-diff does not spend an unchanged duplicate t… 463ms
     ✓ scan-diff recognizes a renamed test file 503ms
     ✓ scan-diff recognizes a suite moved into a differe… 444ms
     ✓ scan-diff does not let unrelated additions hide a… 552ms
     ✓ scan-diff attributes deletion to its old test ins… 684ms
     ✓ scan-diff consumes each moved assertion once and … 616ms
     ✓ scan-diff does not match identical assertions fro… 607ms
     ✓ scan-diff does not match the same leaf test name … 509ms
     ✓ scan-diff does not match a same-named test with d… 456ms
     ✓ scan-diff does not match a same-named test with c… 454ms
     ✓ --paths finds a changed path matching the pattern (exit 0) and names it 537ms
     ✓ --paths with no match exits 1 484ms
     ✓ --paths that is not a valid pattern is a usage error (exit 2) 415ms
     ✓ --marker finds an added line carrying the marker outside docs/plans 721ms
     ✓ scan-diff without --base ignores a match that only an unpushed local dev commit adds 821ms
     ✓ scan-diff without --base finds a marker the branch added when local dev already contains the branch 689ms
     ✓ --marker reads a diff over 1 MiB 805ms
     ✓ --expect-none turns the answer round: 0 when nothing matched, 1 naming the hits 708ms
     ✓ --code finds a change outside docs/plans and the ledgers (exit 0), and none when only they changed 797ms
     ✓ scan-diff finds an added skip 745ms
     ✓ scan-diff ignores a skip predating the base 657ms
     ✓ scan-diff reports a disabled test with its line 815ms
     ✓ scan-diff exits 0 on a diff that adds no disabled test 778ms
     ✓ scan-diff ignores a removed comment in a test file 941ms
     ✓ scan-diff ignores an assertion moved within the file 925ms
     ✓ scan-diff still reports a removed assertion 864ms
     ✓ scan-diff reports an assertion re-added only outside the test file 784ms
     ✓ scan-diff finds an added pytest mark skip 949ms
     ✓ scan-diff finds an added unittest skip 788ms
     ✓ scan-diff finds an added bare skip call 870ms
     ✓ scan-diff ignores a quoted skip in a documentation file 920ms
     ✓ scan-diff ignores a marker literal in a non-test source file 789ms
     ✓ scan-diff ignores an assertion whose expectation changed 947ms
     ✓ scan-diff ignores an assertion replaced by another in the same test 818ms
     ✓ scan-diff reports a deleted test file 545ms
     ✓ needs exactly one of --paths, --marker, --code; an unknown base exits 23 384ms
   ✓ branches force-build (8)
     ✓ with an open PR: adds the marker to the title, then pushes the empty marker commit 1133ms
     ✓ a title that already carries the marker is left alone 713ms
     ✓ with no open PR: pushes the marker commit and edits no title 774ms
     ✓ a re-run is deduped: no second marker commit 1461ms
     ✓ keys the row on the run that just closed, so the next run makes its own commit 1915ms
     ✓ gh unavailable hands the PR to MCP (80) before committing anything 699ms
     ✓ --title-set skips gh entirely 1185ms
     ✓ refuses dev and main (exit 21) 592ms
   ✓ branches sync feature coverage (3)
     ✓ invalidates coverage when only an imported merge result changes 2252ms
     ✓ retains coverage across proven automatic dev integration and bookkeeping 3589ms
     ✓ invalidates coverage for feature content resolved inside a dev merge 2104ms
   ✓ branches sync feature reconciliation (19)
     ✓ reconciles with tracked workflow bookkeeping but refuses unrelated dirty code 4168ms
     ✓ continues only the explicitly recorded target through the public merge command 3218ms
     ✓ fetches the unseen feature head before classifying the base 2549ms
     ✓ fast forwards the feature before either base path is chosen 5046ms
     ✓ merges divergent feature tips without rebasing either side 3012ms
     ✓ continues the feature merge before starting a dev merge 4614ms
     ✓ publishes local code with a CI running head before bookkeeping 5326ms
     ✓ refuses feature reconciliation without losing work when fetch or merge fails 6756ms
     ✓ refuses remote feature work that imports unpublished local dev ancestry 3946ms
     ✓ rechecks inherited dev work when a retry observes a new feature candidate 1598ms
     ✓ --reconcile-feature writes --sentinel when a feature merge leaves pending conflicts (24) 1177ms
     ✓ --reconcile-feature writes --sentinel when a feature merge or pre-merge check is refused 2167ms
     ✓ --reconcile-feature clears a stale --sentinel and emits sentinel null when clean 1075ms
     ✓ --reconcile-feature writes --sentinel and emits sentinel when bkit:generate fails after merging (25) 1128ms
     ✓ --reconcile-feature writes --sentinel when ship-eligibility refuses unpublished local dev ancestry 1848ms
     ✓ --reconcile-feature does not write --sentinel through a leaf link to a file outside the repository that the pending merge checked out 1234ms
     ✓ --reconcile-feature does not empty an ignored in-repository file through a leaf link the pending merge checked out at --sentinel 1184ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when unrelated uncommitted work refuses reconciliation 709ms
     ✓ sync --reconcile-feature reports a failed --sentinel write as sentinelError when the feature carries unpublished dev work 867ms
   ✓ branches sync (37)
     ✓ Path A when origin/dev is an ancestor of HEAD 740ms
     ✓ Path B once dev moved; --head checks a given commit 1313ms
     ✓ Path B once dev moved, from a clone whose fetch refspec omits dev 1341ms
     ✓ --merge-docs merges dev when docs/ is behind 1441ms
     ✓ --merge-docs merges dev when only a ledger outside docs/ moved on dev 1580ms
     ✓ --merge-docs runs a declared bkit:generate after the merge and commits its output 2339ms
     ✓ --merge-docs commits only what bkit:generate changed; other uncommitted work stays out 2180ms
     ✓ --merge-docs exits 25 when bkit:generate fails after the merge, logging its output 1749ms
     ✓ --merge-docs skips an empty bkit:generate script 1691ms
     ✓ --merge-docs leaves the branch alone when only code moved on dev 1437ms
     ✓ --merge-docs never merges on dev itself 1412ms
     ✓ --merge-docs takes dev's side for a conflicted docs/ file 1847ms
     ✓ --merge-docs unions a conflicted ledger instead of dropping the branch's rows 1652ms
     ✓ --merge-docs aborts (11) on a conflict outside docs/ 1630ms
     ✓ --merge merges dev into the feature branch with a merge commit, never a rebase 1856ms
     ✓ --merge does nothing when origin/dev is already an ancestor, and clears a stale sentinel 1061ms
     ✓ --merge commits the run's uncommitted work first, so a ledger dev also appended to can merge 2275ms
     ✓ --merge regenerates a conflicted lockfile from dev's copy 1843ms
     ✓ --merge leaves a code conflict for a hand resolution (24) and completes once it is staged 1597ms
     ✓ --merge refuses (11), aborts the merge and writes the sentinel when a lockfile regenerate fails 1086ms
     ✓ --merge runs a declared bkit:generate after the merge and commits its output 1227ms
     ✓ --merge settles a conflicted register on dev's copy and rebuilds it, leaving nothing for a hand resolution 1532ms
     ✓ --merge merges the install record entry by entry, taking dev's value where both sides changed one 1130ms
     ✓ --merge settles a doc's generated block on dev's copy and rebuilds its register 1357ms
     ✓ --merge --file records an engine-action row keyed on the tip it merged from 873ms
     ✓ refuses --merge with --head or --merge-docs, on dev, and detached (5) 406ms
     ✓ exits 10 when the fetch fails 433ms
     ✓ refuses --merge-docs with --head, and an unknown --head 394ms
     ✓ --merge writes --sentinel and emits sentinel when bkit:generate fails after the merge (25) 1075ms
     ✓ --merge preserves an existing --sentinel when fetch or --target validation fails during a pending merge 958ms
     ✓ sync writes --sentinel under a linked folder inside the repository 885ms
     ✓ sync reports a failed --sentinel write as sentinelError and keeps its exit code 909ms
     ✓ --merge does not write --sentinel through a leaf link to a file outside the repository that the merge target checked out 943ms
     ✓ --merge does not empty an ignored in-repository file through a leaf link the merge target checked out at --sentinel 939ms
     ✓ sync rejects --sentinel resolving outside the repository root before deleting or writing 471ms
     ✓ sync rejects --sentinel traversing a regular-file ancestor with usage exit 2 438ms
     ✓ sync accepts an in-repo relative --sentinel when invoked from a symlinked checkout root 2622ms
   ✓ branches sync-dev (6)
     ✓ fast-forwards local dev without checking it out 796ms
     ✓ on dev: moves the checkout too, and installs only because dev moved 848ms
     ✓ a failed install stops ship (16) 790ms
     ✓ lists local-only dev commits with the command to publish them, and pushes nothing 807ms
     ✓ fast-forwards local dev from a clone whose fetch refspec omits dev 796ms
     ✓ exits 10 when the fetch fails 643ms
   ✓ shared landed comparison (7)
     ✓ preserves unlanded executable bit changes in the shared landed comparison 456ms
     ✓ preserves unlanded file type changes in the shared landed comparison 454ms
     ✓ a later dev commit on the same file does not turn a landed branch back into unlanded 923ms
     ✓ names only the file whose branch version never reached dev 943ms
     ✓ a deleted file that dev deleted and a later commit re-added counts as landed 943ms
     ✓ names a path under a directory named : when dev deleted, re-added and later edited the top-level file 1178ms
     ✓ a path under a directory named : that dev never touched is not reported landed 416ms
   ✓ branches land (28)
     ✓ local: stops (17) when this run's artifacts were written to the main checkout, untracked 534ms
     ✓ local: squashes feat/{fid} onto origin/dev, commits `design DONE`, pushes, fast-forwards dev, and audits 1993ms
     ✓ local: lands with files staged in the main checkout and leaves them staged 1864ms
     ✓ local: dev with commits of its own is left alone; only the close is pushed 1917ms
     ✓ local: the main checkout on another branch stays there; only the dev pointer moves 2057ms
     ✓ dev moved during the push: rebuilds on the new dev and pushes again 2721ms
     ✓ dev moved before every push: stops (8) with nothing landed and the branch kept 3504ms
     ✓ local: stops (17) when the squash would bring non-doc files to dev 539ms
     ✓ local: names unpushed dev as the cause when the branch carries it 592ms
     ✓ local: separates this run's own non-doc file from the unpushed dev work it inherited 628ms
     ✓ PR shape: dev refuses the push → pushes the roadmap commit, then hands PR creation to MCP (80, stage open) without gh 1294ms
     ✓ PR shape on a laptop: commits the roadmap row in the worktree holding the branch 1595ms
     ✓ PR merge refused: updates the PR branch from dev and merges on the next try 1215ms
     ✓ uses tree entry equivalence for design and plan land cleanup 5078ms
     ✓ local: uncommitted work in the feature worktree keeps the worktree and the branch 1591ms
     ✓ branch work missing from dev: stops (18) and keeps the branch and its worktree 1252ms
     ✓ PR state unread (one gh view failed): retried like an open PR, then merges 1167ms
     ✓ PR merge refused on every try: stops (17) after LAND_ATTEMPTS, PR left open 748ms
     ✓ local: a squash that drops the branch's ledger rows puts them back (no merge=union) 2193ms
     ✓ land removes the worktree when only the copied .env is untracked 1580ms
     ✓ land keeps the worktree for real leftovers and names only them, not the copied .env 1543ms
     ✓ local: lands and audits from a clone whose fetch refspec omits dev 1439ms
     ✓ a concurrent landing already moved local dev past this close: localDev is current, no publish advice 2282ms
     ✓ local: a locked throwaway checkout left by a killed close is removed, then the close lands 1411ms
     ✓ landPr refuses a main-based PR without retrying 487ms
     ✓ landPr refuses when the PR base is unknown 454ms
     ✓ PR not open (closed): stops (17) at once, no retry 607ms
   ✓ branches regenerate (9)
     ✓ commits only what bkit:generate changed; the run's status.jsonl stays uncommitted 544ms
     ✓ --attempt names the merge round in a fix commit 493ms
     ✓ commits a rewritten and a deleted tracked file 514ms
     ✓ reports unchanged and commits nothing when bkit:generate changed nothing 642ms
     ✓ reports undeclared and runs nothing with no scripts 492ms
     ✓ reports undeclared and runs nothing with an empty script 435ms
     ✓ exits 25 when bkit:generate fails, logging its output, and commits nothing 517ms
     ✓ exits 25 and commits nothing when bkit:generate rewrites a path that was already changed 641ms
     ✓ refuses dev, and an --attempt that is not a whole number >= 1 434ms
   ✓ branches scan-diff --since-step (5)
     ✓ scan-diff --since-step --code exits 0 when the subagent committed its fix before steps finish 574ms
     ✓ scan-diff --since-step --code exits 0 when the fix was left uncommitted and the finish commit holds it 534ms
     ✓ scan-diff --since-step --code exits 1 when the step changed only logs 595ms
     ✓ scan-diff --since-step --code exits 0 when a refused finish wrote a takeover row after the subagent committed its fix 606ms
     ✓ scan-diff --since-step with --paths on the plan file finds a plan-only change 1252ms
   ✓ restoreBranchRows (2)
     ✓ restoreBranchRows puts back a row in a ledger whose name git quotes 313ms
 ✓ .bkit/core/engine/commands/workflow/tests-changed.test.ts (44 tests) 15445ms
   ✓ snapshotTree / changedBetween (6)
     ✓ changedBetween leaves out bkit bookkeeping records from both files and deleted 328ms
   ✓ tests changed (16)
     ✓ runs bkit:gate:changed with the changed files as its arguments 728ms
     ✓ counts files committed since --base 339ms
     ✓ returns FAIL with exit 1 when bkit:gate:changed fails 496ms
     ✓ runs the --fallback gate with no file arguments when bkit:gate:changed is undeclared 440ms
     ✓ runs the --fallback gate even when no file changed, as it did before 415ms
     ✓ exits 4 when the gate could not run 474ms
     ✓ changed-since exits 81 with the holder read from the status file 433ms
     ✓ exits 4 with no verdict when the status file says the hold limit stopped the gate 482ms
     ✓ exits 1 when the gate exits 75 and writes no status file 470ms
     ✓ tests changed changed-since exits 81 with the load reading as lockHolder and runs no gate 421ms
     ✓ tests changed prints the waiting-for-room note while it waits 390ms
   ✓ tests changed default base (10)
     ✓ a feature without an active run does not inherit the sole foreign run slop base 910ms
     ✓ tests changed passes the active run's start commit to the gate as SLOP_BASE_REF 1367ms
     ✓ lists a file the subagent committed after the last step-done commit 487ms
     ✓ lists the same file when it is left uncommitted 359ms
     ✓ leaves out a file only the previous step's own commit touched 385ms
     ✓ lists the subagent's file when a later commit sweeps in an uncommitted step-done row 379ms
     ✓ lists the subagent's committed file when another feature's run is also in progress 554ms
     ✓ on an in-place shared-branch run leaves out a file another agent committed after the last step-done commit 420ms
     ✓ on an in-place shared-branch run with a second run in progress and a dirty status file leaves out another agent's commit 525ms
     ✓ lists the subagent's committed file on an adopted branch when another feature's run is also in progress 595ms
 ✓ .bkit/core/engine/commands/workflow/worktrees.test.ts (113 tests) 54380ms
   ✓ bkit worktrees setup — adopt the checkout the session is already on (9)
     ✓ adopts the linked worktree already on feat/{fid} for design, plan, build and debug 978ms
     ✓ refuses design, plan and build in place in a submodule's main checkout on feat/{fid} 1233ms
     ✓ says so when the adopted worktree has no hooks directory 564ms
     ✓ does not report a ~ hooks directory that exists 412ms
     ✓ names no package install for a missing hooks directory outside the checkout 424ms
     ✓ a plan session on another branch still mints .worktrees/{fid} 449ms
   ✓ bkit worktrees setup — debug (5)
     ✓ adopts a requested debug branch without mutating conflicting worktrees 571ms
   ✓ bkit worktrees setup — debug in place on dev shares the checkout (26)
     ✓ in-place debug on dev writes the shared-checkout record 640ms
     ✓ debug in place on dev from a linked worktree records its own checkout 724ms
     ✓ in-place debug on dev returns startSha and aheadAtStart 537ms
     ✓ a new run of the same FID rewrites startSha 803ms
     ✓ a resume of the same FID reuses the record 758ms
     ✓ a resume with no record rebuilds it from the run-commits row (17)
       ✓ restores the commits, the pushed list and startSha of the newest row 867ms
       ✓ drops a commit id that is not on the branch 913ms
       ✓ keeps the fresh startSha when the row's startSha is not a commit 975ms
       ✓ writes an empty commit list when the run has no run-commits row 969ms
       ✓ ignores a row from before the open run started 958ms
       ✓ restores the commits from the row on origin/dev when the handover landed 1277ms
       ✓ restores the commits when origin/dev holds only the lines the checkout lacks 1204ms
       ✓ ignores the row on origin/dev when the checkout's log shows the run closed 1055ms
       ✓ ignores the row on origin/dev when the run there is closed 1056ms
       ✓ from the parked local copy (8)
         ✓ restores commits, pushed and startSha when no copy of the row is reachable 1007ms
         ✓ wins over the row on origin/dev, which is then not needed 1325ms
         ✓ wins over the row in the checkout's own log while the run is open 1328ms
         ✓ still drops a commit id that is not on the branch 1421ms
         ✓ is ignored and removed when the checkout's log shows the run closed 1307ms
         ✓ is ignored when it was parked for another workflow 1754ms
         ✓ is removed once the record is rebuilt 1445ms
         ✓ is removed when the live record already stands for the open run 1010ms
     ✓ setup refuses with EXIT_SHARED_BUSY when another FID has a record and a live lock 533ms
     ✓ setup refuses with EXIT_SHARED_BUSY for a closed run that has not released its lock yet 574ms
     ✓ setup refuses while another setup holds the guard, and clears a stale guard 836ms
     ✓ a stale record without a lock is replaced 867ms
   ✓ bkit worktrees setup — ship branch (10)
     ✓ fetches a remote only ship branch before adopting it 462ms
     ✓ refuses inherited unpublished dev commits in every ship mode 1472ms
     ✓ names inherited commits and ship recovery in the refusal 359ms
     ✓ ships the prompt-named branch, else feat/{fid} when it exists, else the session branch 398ms
     ✓ warns on stderr and in branchWarning when the ship branch names neither the FID nor the issue 419ms
   ✓ bkit worktrees remove (30)
     ✓ --branch (24)
       ✓ preserves staged-only content during landed cleanup 427ms
       ✓ preserves staged-only mode during landed cleanup 406ms
       ✓ preserves staged-only type during landed cleanup 396ms
       ✓ preserves staged-only deletion during landed cleanup 452ms
       ✓ removes landed staged content when both index and working contents are on dev 619ms
       ✓ with the run's own engine-call rows appended to its status file (8)
         ✓ removes the worktree on the first call, past the row that call appended 548ms
         ✓ removes the worktree on a repeat call after an earlier call was refused as not-landed 804ms
         ✓ still refuses appended friction rows as uncommitted 468ms
         ✓ still refuses friction rows alone as uncommitted 400ms
         ✓ still refuses another dirty path as uncommitted 467ms
         ✓ still refuses an edited committed row as uncommitted 526ms
         ✓ still refuses a removed committed row as uncommitted 587ms
         ✓ still refuses a staged edit under the appended rows as uncommitted 630ms
       ✓ deletes the proved local and remote branch at their landed tips 738ms
       ✓ retains the remote branch when origin refuses its conditional deletion 979ms
       ✓ removes the worktree and local branch when a later dev commit changed the branch's file 1459ms
       ✓ deletes the remote branch when a later dev commit changed the branch's file 1358ms
       ✓ removes the worktree when its work landed on local dev only, as a squash 822ms
       ✓ still refuses as not-landed when a branch file differs from local dev 685ms
   ✓ bkit worktrees setup --detect (3)
     ✓ a runtime that mints worktrees resumes .worktrees/{fid}; one that cannot adopts 506ms
 ✓ .bkit/core/engine/commands/workflow/steps.test.ts (296 tests) 65156ms
   ✓ interrupted reviewer reports (7)
     ✓ refuses header-only and truncated reports for every scoped reviewer 1647ms
   ✓ test-round completion evidence (7)
     ✓ requires local evidence for the Build producer named by its clamp log 463ms
   ✓ bkit steps done (24)
     ✓ --attempt=next advances with each row, so the next parentSha differs 310ms
     ✓ reports a failed commit with exit 8 without writing the row 399ms
     ✓ a failed commit restores an already-staged status.jsonl to its pre-attempt index entry 304ms
     ✓ a failed commit whose status.jsonl gained another writer's row does not report nothing written 435ms
     ✓ a failed commit that removed status.jsonl still exits 8 with the commit error and an unstaged index 522ms
   ✓ bkit steps finish --post (4)
     ✓ a re-run of the same step and body is deduped: nothing posted again 491ms
     ✓ a failed post keeps the exit code and prints done false; the row still lands 308ms
   ✓ bkit steps done — a run in place on dev that shares its checkout (5)
     ✓ writeStepRow with a shared-checkout record never commits a recorded path 361ms
     ✓ writeStepRow refuses when a recorded path changed 419ms
     ✓ writeStepRow appends its commit sha to the record 382ms
     ✓ a hook-refused own-path commit exits without staging a recorded path or writing the row 432ms
   ✓ bkit steps finish — the tests step touches only tests, the code steps never touch a test (48)
     ✓ derives the block from the recorded blob when the row has none: a neighbour edit passes, a planned-test edit is refused 321ms
     ✓ skips a red record for a test name the plan no longer holds, and still locks the planned test 430ms
     ✓ passes the execute step when every planned test file matches the row, and checks nothing without a row 484ms
     ✓ applies the blob check to the gaps-remediate step, against the latest blob each file was recorded at 366ms
     ✓ refuses the holistic gaps fix, which has no group, when it edits any group's planned test, exit 11 393ms
     ✓ allows the tests step to add a file no CREATE line of the plan names, and refuses one a CREATE line names 596ms
     ✓ refuses the gaps-remediate step when it changes another group's planned test, exit 11 310ms
     ✓ the tests step's finish refuses an earlier task's changed planned test with exit 11 384ms
     ✓ the tests step's refusal names the code step's takeover route next to the restore 372ms
     ✓ the tests step's finish passes its own group's and taken-over tests 544ms
     ✓ the refusal names the recorded baseline to restore 303ms
     ✓ refuses a later code step that changes a BLOCKED change again 378ms
     ✓ refuses a new BLOCKED reason for another edit of a legacy recorded change 447ms
     ✓ uses a red the tests step recorded after a code step's change as the baseline 746ms
     ✓ refuses a code step that writes a planned test whose red recorded its file missing, exit 11 352ms
     ✓ refuses a code step whose BLOCKED-named change removes a line from a planned test, exit 11 340ms
     ✓ a code step's finish adds one takeover task and one build-takeover row for a contradicted test, exit 11 372ms
     ✓ the contradiction's problem says the takeover task rewrites the test and no BLOCKED line keeps it 325ms
     ✓ the same contradicted finish run again adds no second task or row 359ms
     ✓ a mixed refusal names both tests and words the problem for each kind 301ms
     ✓ passes a group 2 code step when a later tests step added a test to a file whose group 1 planned test has no recorded block 467ms
     ✓ still refuses a group 2 code step that changes a file whose group 1 planned test has no recorded block, exit 11 367ms
     ✓ passes group 2's tests step that appends its test to a file whose group 1 test has no recorded block, before group 2's red 585ms
     ✓ passes group 2's tests step that creates the file a group 1 test was recorded missing in 580ms
     ✓ a takeover chain switching from suite path to bare name collapses to one takeover from the latest owner 337ms
     ✓ code-step refusal rejects a non-SHA recorded blob instead of interpolating it into git show or takeover reason 385ms
     ✓ refuses a bkit.workflows.tasks edit with exit 13 before allocating takeovers or writing plan and status 379ms
   ✓ bkit steps finish — a step commit never changes bkit.workflows (3)
     ✓ in a shared checkout, a bkit.workflows edit dirty before the run is not the step's 362ms
   ✓ bkit steps finish — a build code step makes the generated output current first (30)
     ✓ a code step finish builds the declared bkit:generate output first, so a stale-output hook lets the commit through 723ms
     ✓ the gaps-remediate and holistic steps build the output too 992ms
     ✓ an empty bkit:generate script counts as undeclared 378ms
     ✓ a FAIL code step whose bkit:generate fails still lands its row so the remediate loop runs 619ms
     ✓ a HANDOVER code step whose bkit:generate fails still lands its row so the handover re-run happens 570ms
     ✓ a PASS code step whose bkit:generate fails lands with generate failed, a friction row and the commit 661ms
     ✓ a bkit:generate killed by a signal lands the step with generate failed, a friction row and a log line that names the signal 601ms
     ✓ a failing bkit:generate exits 0, not 16, and lands the step row, the commit and one friction row 711ms
     ✓ a hook refusal about something else stays exit 8 after bkit:generate ran 885ms
     ✓ a generated bkit.workflows key in a repo that is not bkit's own exits 13, names bkit:generate and commits nothing 636ms
     ✓ in bkit's own repo a generated added bkit.workflows key rides the step commit and is printed and on the row 1144ms
     ✓ in bkit's own repo the step's own bkit.workflows edit made before bkit:generate exits 13 as the step's edit 904ms
     ✓ in bkit's own repo a bkit:generate that changes an existing bkit.workflows value exits 13 and names bkit:generate 776ms
     ✓ in bkit's own repo a key the code agent's own bkit:generate run added rides the step commit 1084ms
     ✓ in bkit's own repo a generated added key left by a finish the hook refused rides the re-run 1643ms
     ✓ in bkit's own repo a hand-added bkit.workflows key that bkit:generate does not produce exits 13 and leaves package.json as the step wrote it 611ms
     ✓ in bkit's own repo a seeded bkit.workflows key with a hand-changed value exits 13 and keeps the hand value 619ms
     ✓ outside bkit's own repo a bkit.workflows difference before bkit:generate exits 13 and finish never rewrites package.json 544ms
     ✓ in bkit's own repo a bkit:generate that fails after a bkit.workflows difference restores the step's package.json and exits 13 652ms
     ✓ in bkit's own repo a bkit:generate that leaves package.json unparseable gets the step's original package.json back and exits 13 595ms
     ✓ in bkit's own repo a finish that cannot write package.json back says it was not restored and names the write error 793ms
     ✓ in bkit's own repo a read-only package.json at finish names the write error in the not-restored message 899ms
     ✓ a failed bkit:generate friction row is not folded into an earlier test-lock row of the same step 1162ms
     ✓ steps finish build-plan-tests accepts a rerun after the group's reds are recorded and still refuses a --plan that does not exist 711ms
     ✓ folds task ticking into build-plan-verify so partial ticks do not leak into Step 9 scan-diff --since-step 1313ms
     ✓ folds cross-group task ticking into build-plan-verify-holistic commit 527ms
   ✓ bkit steps finish — plan tick rollback and Tasks validation (3)
     ✓ rolls back ticked plan file when writeStepRow throws during build-plan-verify finish 308ms
     ✓ emits empty ticked array when build-plan-verify commit fails and rolls back plan ticks 433ms
     ✓ returns EXIT_INVALID with reask when build-plan-verify artifact has malformed or out-of-group Tasks header 471ms
 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 84598ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 19185ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2096ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2085ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1057ms
     ✓ node — with no report path the test file is left as it was 19162ms
     ✓ bats — with no report path the test file is left as it was 2088ms
     ✓ node — with no report path the test file is left as it was 2251ms
     ✓ vitest — with no report path the test file is left as it was 1316ms
     ✓ a run naming files of two kinds is refused as a usage error 688ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 836ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 826ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 434ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 411ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 624ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 622ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30911ms
 ✓ .bkit/core/engine/commands/workflow/runs.test.ts (233 tests) 45772ms
   ✓ rejects fork verification runs that shadow a red selected workflow at the same head 819ms
   ✓ preserves the requested event for selected-workflow verification 453ms
   ✓ requires selected other-workflow success at the exact pushed head 1560ms
   ✓ bkit runs locate (16)
     ✓ locates CI evidence using prompt saved issue and local precedence 831ms
     ✓ a CI selection keeps the failed job names, capstone left out 388ms
     ✓ filters branch and PR discovery by configured workflow and exact head 439ms
     ✓ validates branch fork ancestor divergent and unavailable ancestry evidence 1278ms
     ✓ distinguishes proven automatic no-red from explicit non-red and unavailable lookup 1248ms
   ✓ bkit runs gate (75)
     ✓ refuses green CI when dev advanced beyond the validated code head 892ms
     ✓ does not let bookkeeping or a CI override waive stale dev ancestry 819ms
     ✓ checks the named repository base and fails closed on missing evidence 342ms
     ✓ refuses stale or missing MCP base evidence despite green CI without gh 306ms
     ✓ rejects MCP capstone jobs belonging to another run 392ms
     ✓ accepts MCP green-run facts without repository names or URLs and still rejects a run at another head or workflow 455ms
     ✓ --fetch refreshes origin/<branch> before gating 328ms
   ✓ bkit runs wait (10)
     ✓ CLI: gh not on PATH exits 80; budget exhausted exits 1 1069ms
   ✓ bkit runs dispatch (21)
     ✓ self-healed: one clean re-trigger commit is pushed, the re-poll finds the run 339ms
     ✓ a failed re-trigger push never piles up commits: the re-run pushes the same re-trigger commit 457ms
     ✓ no-ci only when no CI workflow is declared; a declared one's silence is ci-declared-no-run 743ms
     ✓ self-heal is capped at one re-trigger, and nothing is pushed after the verdict 376ms
     ✓ retrigger-suppressed maps to unresolved only, never no-ci 411ms
     ✓ a re-poll that only errored is gh-error, not a no-ci pass 333ms
     ✓ a turn loop that saw no run goes on to the same self-heal, not straight to unresolved 420ms
     ✓ a hand-off in the re-poll resumes from the saved receipt with no second re-trigger commit 416ms
     ✓ CLI: verdict JSON, body scan, exit codes 313ms
   ✓ bkit runs dispatch on dev (a debug run in place) (8)
     ✓ dispatch on dev with a pushed sha and no pr proves the run started 646ms
     ✓ re-trigger on dev with a record pushes through the own-commit push 577ms
     ✓ re-trigger on dev with a record never commits a foreign staged path 617ms
     ✓ dispatch on dev with no pr and a record follows the landed sha through the re-trigger 620ms
     ✓ re-trigger on dev without a record commits and pushes nothing, and hands off to the Failure Path 452ms
     ✓ dispatch --sha=abc1234 is refused: the CI run is matched on the full 40-hex sha 306ms
   ✓ bkit runs gate — PR heads, snapshot and audit rows (15)
     ✓ --snapshot appends the pre-merge snapshot before the gate decides 326ms
     ✓ --wait (4)
       ✓ waits for a run still going at the squash commit, then judges and records it 1214ms
   ✓ bkit runs revalidate (7)
     ✓ requires reconciliation for remote code first observed during revalidation while retaining bookkeeping reuse 1191ms
   ✓ bkit runs context (21)
     ✓ debug with no declared test workflow: a green run is not returned, a failed one is 660ms
     ✓ runs context refuses an issue-less marker and branch naming the missing issue 390ms
   ✓ bkit runs dispatch — the verdict row and the close transport (4)
     ✓ writes the step's row with its ciDispatch verdict, then the close-transport row 674ms
     ✓ --step=build-close-workflow appends a newer outcome row with the dispatch added to ci 464ms
     ✓ --step=build-close-workflow with an unresolved dispatch restates the outcome as close-failed 442ms
   ✓ bkit runs handoff (10)
     ✓ derives handoff decisions from persisted poll observations and target identity 2291ms
     ✓ the gate and runs handoff reach the same verdict: poll, a run found 493ms
     ✓ the gate and runs handoff reach the same verdict: poll, every poll errored 411ms
     ✓ the gate and runs handoff reach the same verdict: poll, no run on a suppressed head 446ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found 442ms
     ✓ the gate and runs handoff reach the same verdict: repoll, every re-poll errored 434ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and no CI declared 434ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run and CI declared 418ms
     ✓ the gate and runs handoff reach the same verdict: repoll, no run on a suppressed re-trigger 448ms
     ✓ the gate and runs handoff reach the same verdict: repoll, a run found on a suppressed re-trigger 418ms
 ✓ .bkit/core/engine/commands/workflow/decisions.test.ts (197 tests) 29886ms
   ✓ bkit decisions skip (9)
     ✓ keeps the re-run when the owner's Fix now beats an engine Accept (assumed) 371ms
   ✓ bkit decisions counts (43)
     ✓ counts prints gateRerun false when an item stands beside the loop question 340ms
     ✓ writes the attempt line, progress, base check and loop question into the engine file only 363ms
     ✓ recommends Decide when the last round changed no source 332ms
     ✓ recommends Try again when the last round made progress 389ms
     ✓ Try again is offered for every base verdict 605ms
   ✓ bkit decisions source change from git (2)
     ✓ decisions counts derives sourceChanged from the git diff since the latest verify row and rejects --source-changed 577ms
     ✓ decisions skip refuses continue when a decision header says no source change while git diff shows modified source 355ms
   ✓ bkit decisions route (7)
     ✓ decisions route covers every route in DECISION_ROUTES refuses OPEN or invalid pauses with exit 6 and ticks accepted verify and holistic tasks once 3242ms
     ✓ decisions route grants allowance idempotently on used-up verify, holistic, and tests loops and updates challengeRound and challengeDone 1955ms
     ✓ decisions route overrides a header claiming no source change when git diff shows a source change since verify 2107ms
     ✓ decisions route evaluates pre-answer gateRerun on settled retry pauses for gate-only vs mixed pauses 1406ms
     ✓ decisions route sends holistic, holistic continue, and holistic --rerun to Step 7 whenever a takeover task is unticked including after build-tests-red 1645ms
     ✓ decisions route refuses a pause with a missing or unknown From header or a verify pause without Group with exit 2 and no write 1062ms
     ✓ decisions route ticks a verify Fix now gapped task as carried when its fix task is placed in a later group so plan-check passes and context brief --next picks the new group 1832ms
   ✓ bkit decisions route with missing verification evidence (1)
     ✓ decisions route restarts full applicable verification without grants or ticks when its commit is missing 584ms
 ✓ .bkit/core/engine/commands/ci/ci.test.ts (106 tests) 40610ms
   ✓ bkit ci slop — gate decision (7)
     ✓ fails on a net-new finding, prints the guidance, and removes the base worktree 516ms
     ✓ passes when the change only resolves findings 343ms
     ✓ compares the base commit's tree against the working-tree top, even when run from a subdirectory 367ms
   ✓ bkit ci slop — base ref resolution (6)
     ✓ skips (exit 0) when the base resolves to HEAD 332ms
     ✓ reads $SLOP_BASE_REF when --base is not given, and --base wins over it 561ms
     ✓ defaults to the merge-base with origin/dev, then origin/main, then HEAD~1 430ms
   ✓ bkit ci slop — slop-scan failures (6)
     ✓ exits 4 when slop-scan fails, logs its stderr, and still removes the worktree 442ms
     ✓ exits 3, not as a gate failure, when slop-scan could not run (126 / 127) 447ms
     ✓ exits 4 on a dropped net field instead of silently passing 402ms
     ✓ exits 4 on no summary instead of silently passing 400ms
     ✓ exits 4 on output that is not JSON instead of silently passing 489ms
   ✓ bkit ci slop — large reports (1)
     ✓ reads a report far larger than a pipe buffer from a slop-scan that exits straight after writing 656ms
   ✓ bkit ci slop — real slop-scan (7)
     ✓ a local build excludes inherited findings against stale origin/dev and still rejects a feature finding 5557ms
     ✓ run-start gates reject an uncommitted feature finding while HEAD still equals the start 3858ms
     ✓ only an inferred run-start base scans a dirty HEAD, while explicit bases and clean trees skip 915ms
     ✓ a genuinely new finding fails the gate 785ms
     ✓ names the file and rule when a per-file finding's count grows (score rise, flat count) 761ms
     ✓ an unchanged tree nets to zero and passes — and every gated summary field is present 710ms
     ✓ a pre-existing finding that merely moves nets to zero and passes (#226) 712ms
   ✓ bkit ci slop — interrupted (1)
     ✓ removes the base worktree when SIGTERM arrives mid-scan, then dies of the signal 1247ms
   ✓ bkit ci prose — gate (9)
     ✓ defaults to tracked and unignored new prose, excluding nested checkouts 518ms
   ✓ bkit ci bookkeeping-push (6)
     ✓ CHANGELOG.md passes only through bkit.testing.ciSkipPaths in package.json 432ms
   ✓ bkit ci min-push (44)
     ✓ checks every --ref: one code ref among min-push refs fails the push 400ms
     ✓ measures from the merge-base, so earlier code commits on the branch count 301ms
     ✓ bkit.testing.minPushPaths and ciSkipPaths add to the floor; a repo file passes only through them 521ms
     ✓ refuses an audit template that changes lines on both sides of its bkit:end, beside one changed only below its bkit:end 326ms
     ✓ --update exits 0 when the update changes only an audit template's project section, and logs the template once 332ms
     ✓ --update exits 1 and lists only the code file when a project-section edit ships beside a code file 322ms
     ✓ --target=main refuses a docs/audits change even when minPushPaths matches it 344ms
     ✓ --target=main refuses a change to an audit template's project section only 457ms
     ✓ --target=main finds an audit report already on origin/dev but not on origin/main 415ms
     ✓ --target=main accepts a range that looks empty against origin/dev and adds no audit file 334ms
     ✓ --target=main refuses an audit template's project section even when minPushPaths matches docs/** 338ms
     ✓ --target=main refuses a docs/audits file whose name has non-ASCII characters 308ms
     ✓ --target=main refuses an audit template project section already on origin/dev when its managed block also changed since origin/main 389ms
     ✓ --target=main refuses an audit template new to main whose project section was edited on origin/dev 346ms
     ✓ --target=main refuses an audit template edit when a second end marker sits in its project section 319ms
     ✓ --target=main refuses a CRLF audit template edit even when minPushPaths matches docs/** 302ms
     ✓ --target=main refuses an audit template new to main whose project section sits below a duplicated bkit:end marker 370ms
     ✓ --target=main still compares only the project section of a template whose block parses at both sides 357ms
     ✓ --target=main is not proven a min push when a changed audit template cannot be read at the pushed commit 409ms
     ✓ --target=main refuses a docs/audits change when a local branch named origin/main shadows the remote-tracking ref 318ms
     ✓ --target=main refuses a docs/audits change when a local tag named origin/main shadows the remote-tracking ref 313ms
     ✓ --target=main says on stderr that audit files may skip CI on dev only, and only on an audit refusal 544ms
     ✓ --target=main lists refused audit files in audit and keeps outside for files no min-push path matches 534ms
 ✓ .bkit/core/engine/commands/workflow/ledgers.test.ts (169 tests) 29128ms
   ✓ bkit ledgers commit (tests/book-commit.bats) (28)
     ✓ a tracked *.bkit-lock that was removed is committed as a deletion by the bookkeeping commit 307ms
     ✓ top-level docs/*.md and the repo's ciSkipPaths are committed under scope=pr, not under scope=core or scope=full 650ms
     ✓ scope=pr reaches bkit.testing.ciSkipPaths from package.json, and nothing else outside the list 350ms
     ✓ scope=pr does not reach nested docs (another FID's plan, docs/templates/**) 304ms
     ✓ --stage-tracked-updates also stages tracked non-bookkeeping changes, never untracked ones 340ms
     ✓ --stage-tracked-updates with --mode=commit commits the tracked changes with the bookkeeping 350ms
   ✓ bkit ledgers commit --path (8)
     ✓ commits the named path alone, leaving every other change in the tree 398ms
     ✓ commits a deleted literal file and a filename beginning with two dots 446ms
     ✓ an unchanged path is nothing-to-commit under --mode=commit 309ms
   ✓ bkit ledgers commit — a run in place on dev that shares its checkout (7)
     ✓ stageTrackedUpdates skips recorded paths 383ms
     ✓ --path records its commit on the run's record, like every other commit mode 523ms
     ✓ a recorded ledger commits only the rows the run appended 540ms
     ✓ a ledger the user staged before the run keeps their rows in the index after the run's commit 661ms
     ✓ a recorded ledger under an eol attribute still commits only the run's rows 556ms
     ✓ commitBookkeeping refuses when a recorded path changed 300ms
     ✓ a recorded tracked lock deleted during an in-place run does not refuse the bookkeeping commit 372ms
   ✓ --squash-of (tests/book-commit.bats, #493) (3)
     ✓ commits the squashed paths (deletion included) and bookkeeping, not another staged file 416ms
     ✓ under --mode=commit counts the squashed paths as something to commit 393ms
   ✓ bkit ledgers only-bookkeeping (8)
     ✓ another FID's plan file in the range: exit 7 302ms
   ✓ bkit ledgers append (25)
     ✓ append refuses missing or blank summary across all append ledgers and accepts long summaries 2773ms
   ✓ bkit ledgers append --invocation (7)
     ✓ rejects conflicting attribution and retains legacy writer restrictions 430ms
   ✓ bkit ledgers append --operation (6)
     ✓ keeps ledger operation intents and receipts out of committed book paths 325ms
   ✓ bkit ledgers append --ledger=decisions provenance (9)
     ✓ append records step and goal in decided 412ms
     ✓ real ledger append refuses supplied attribution without changing bytes 368ms
     ✓ Integration: append to the run summary (3)
       ✓ real appended decision revisions reach only their run summary after resume 637ms
 ✓ .bkit/core/engine/commands/workflow/planned-test-lock.integration.test.ts (16 tests) 34596ms
   ✓ the planned-test lock across groups (2)
     ✓ a persisted legacy cross-group code change with an answered CHANGED_TESTS decision stops green and the next code step at exit 11 2754ms
     ✓ blocks a code step from re-recording a rewritten planned test with tests red to pass steps finish 1893ms
   ✓ a planned test whose name holds backticks (3)
     ✓ tests red records it under its full name with a block, and an edit to another test of its file finishes the code step 1543ms
     ✓ an edit inside the planned test is refused with exit 11 naming that test 1425ms
     ✓ of two names sharing the text before their first backtick, an edit inside one names only that one 1370ms
   ✓ planned-test refusal and takeover (6)
     ✓ a fix that removes lines of an open task's planned test in its own group 1476ms
     ✓ one refused finish hands a ticked owner's test and an open owner's test to one takeover group 1244ms
     ✓ a BLOCKED line cannot permit an additive change to a planned test 748ms
     ✓ a takeover reason comes from the recorded test change without a BLOCKED line 750ms
     ✓ the tests step's refusal names the recorded red of the test it refuses 786ms
     ✓ the code step's refusal identifies the recorded red to restore 803ms
   ✓ a takeover of an earlier task's planned test (4)
     ✓ a takeover across groups lets the next code step finish 1476ms
     ✓ a mid-build contradiction adds a takeover task and the next code step finishes 4237ms
     ✓ reusing a regular future group task does not prematurely trigger pending takeover or break group 1 verification 5653ms
     ✓ an unapproved legacy changedTests row cannot silently clear a weakened planned test through green 2544ms
   ✓ missing verification evidence recovery over the real CLI (1)
     ✓ real CLI recovery repeats applicable verification and routes from its fresh result rather than a saved false answer 5889ms
 ✓ .bkit/core/engine/commands/workflow/prs.test.ts (121 tests) 17897ms
   ✓ bkit prs open (42)
     ✓ creates the PR with the github marker first and the plan in the bkit block 355ms
     ✓ exits 3 when the branch already has an open PR, and reuses it with --existing=reuse 308ms
     ✓ retries a failed create once, and exits 5 when it fails twice 352ms
   ✓ bkit prs probe ship entry (3)
     ✓ does not adopt a merged PR when the feature has newer work 1236ms
     ✓ refuses merged entry when current feature evidence cannot be read 382ms
     ✓ qualifies MCP merged PR facts against newer feature work without gh 568ms
   ✓ bkit prs merge ship retry (4)
     ✓ returns an explicit terminal reason for other merge refusals 372ms
   ✓ bkit prs update-branch --only-if-required (6)
     ✓ ignores dev rulesets that require no checks 323ms
   ✓ bkit prs checks (7)
     ✓ exits 4 when gh errors, 80 when it needs auth, 2 on a bad --number 481ms
   ✓ bkit prs verbose-ci (4)
     ✓ strips the marker, with or without its bkit prefix 365ms
     ✓ exits 5 when gh cannot edit, 80 when it needs auth, 2 on a bad --state 511ms
 ✓ .bkit/core/engine/ledgers/journal.integration.test.ts (24 tests) 23705ms
   ✓ the dispatch seam on a real worktree (7)
     ✓ a call launched from a git hook writes no engine-call row 549ms
     ✓ branches rebase finishes a rebase paused on a commit that carries the run's status file 584ms
   ✓ explicit invocation on real worktrees (3)
     ✓ resumes explicit invocation across two real worktrees without identity leakage 344ms
     ✓ completes missing subagent attribution before a real append 305ms
   ✓ replay-safe ledger appends on real files (8)
     ✓ reconciles lost append response at each durable checkpoint without duplicate rows 364ms
     ✓ serializes concurrent append operations and blocks partial uncertain ledger writes 2534ms
     ✓ keeps rendered audit report appended rows and tracker draft counts identical 517ms
     ✓ resolves a pending ledger intent after its invocation is stale 442ms
     ✓ appends the printed audit ledgerRows verbatim under the standalone invocation 326ms
   ✓ persistent CI handoff on a real local remote (3)
     ✓ resumes nonwaiting CI polls without resetting attempts or duplicating retrigger 7862ms
     ✓ blocks a resumed re-trigger push when the remote moved and the tracking ref already holds it 2052ms
     ✓ does not push a second re-trigger copy after a lost push response on a shared branch 2800ms
   ✓ bounded correction on real ledgers (2)
     ✓ exposes a real ledger rejection scope in ordinary output and preserves JSON and generic refusals 644ms
     ✓ resumes corrected substep and blocks exhausted unauthorized or uncertain effects 2298ms
pulling
db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'db' failed (non-blocking): db unavailable: 3 GB free, needs 10 GB
[cloud-setup] provision 'cli' failed (non-blocking): exit 1
[cloud-setup] UNAVAILABLE in this environment: db, cli. Their setup failed: treat them as absent and do not retry the install.
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 26390ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 6774ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 3736ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2637ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 882ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1167ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 1080ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 3343ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 1864ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1841ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 3058ms
 ✓ .bkit/core/engine/commands/workflow/shared-checkout.integration.test.ts (10 tests) 34832ms
   ✓ the push of a debug run in place on dev sends only the run's commits (4)
     ✓ push from an ahead local dev lands only the run commits 3131ms
     ✓ a foreign commit made mid-run never reaches the remote 2752ms
     ✓ feature-mode push on dev with a record never pushes the foreign commit 3428ms
     ✓ push from a level local dev is a plain push 1550ms
   ✓ the dev push lands on a moved origin and only with the run's own record (3)
     ✓ a local dev one remote commit behind origin/dev lands by replay, not a rejected push 3573ms
     ✓ with the record gone, the dev push refuses and the foreign commit stays local 2064ms
     ✓ two records on dev: each push selects its own FID's commits 6048ms
   ✓ the commits of a debug run in place on dev carry only the run's own paths (3)
     ✓ foreign staged and untracked files survive a run commit 2514ms
     ✓ close commit tree excludes foreign files 4536ms
     ✓ debug-on-dev roadmap mirror row lands while the foreign issues.jsonl row does not 5232ms
 ✓ .bkit/core/engine/commands/lib.test.ts (82 tests) 9341ms
   ✓ repo facts on a real repository (5)
     ✓ design / plan / build / debug: worktree copy when it exists, else the main checkout 315ms
     ✓ a host-made linked worktree holds the run 551ms
     ✓ ship: the tree it runs in — the worktree being shipped, or the adopted checkout 396ms
   ✓ runGit / runTool output limit (6)
     ✓ bounds a slow child with an optional deadline and classifies timeout 1450ms
     ✓ runGit names ENOBUFS when output passes the limit 1642ms
     ✓ runTool reports ENOBUFS as found, with the cause, not as missing from PATH 2123ms
   ✓ explicit invocation context (2)
     ✓ rejects stale cross-worktree invocation and conflicting overrides 391ms
   ✓ readAncestry (1)
     ✓ readAncestry lists ancestor names nearest first and is empty when ps fails 1115ms
 ✓ .bkit/core/engine/commands/workflow/context.test.ts (123 tests) 19895ms
   ✓ bkit context clamp — per-context profiles (#697) (5)
     ✓ keeps each context's own section header and drops every other context's 730ms
     ✓ keeps each context's own section banner and drops every other context's 1646ms
   ✓ bkit context run-block / finalise (#427 T4) (16)
     ✓ a clamped fetch keeps the whole payload in the outbox; the record carries the block body as its source 317ms
     ✓ clamps a ci block with the ci profile and a runtime block without it 495ms
     ✓ finalise derives verdict, artifacts, configured contexts and clamp records 359ms
     ✓ finalise --record writes and commits the context-fetch row, and prints the step comment 883ms
   ✓ bkit context diff (10)
     ✓ writes origin/dev...HEAD without docs/plans/** and prints the numstat numbers 686ms
     ✓ --base narrows the range to the commits after a group's start sha 577ms
     ✓ diff from a group start covers only the group's commits 702ms
     ✓ an empty range writes a one-line note and zero numbers 632ms
     ✓ over the guard: the first line says so, then --stat, then the largest files first, each cut 912ms
     ✓ --reset-log empties the step's clamp log before the record lands 1332ms
     ✓ the budget honours topFiles and totalLines and says when the ceiling cut a file 326ms
   ✓ featureBase (#960) (7)
     ✓ featureBase picks the origin/dev meeting point when local dev equals origin/dev 536ms
     ✓ featureBase picks the origin/dev meeting point when the branch was cut from origin/dev and local dev diverged 648ms
     ✓ featureBase combines both meeting points when origin/dev was merged into a branch cut from local dev 1124ms
     ✓ featureBase falls back to the origin/dev meeting point and logs when the combination conflicts 889ms
     ✓ context diff without --base leaves out an unpushed local dev commit 403ms
 ✓ .bkit/core/engine/commands/workflow/issues.test.ts (114 tests) 16371ms
   ✓ orthogonal workflow queues (4)
     ✓ bkit issues labels --write --next writes next:* alongside phase across github, linear, and jira 1064ms
   ✓ bkit issues labels (25)
     ✓ autoRouteSuffix follows an exact bkit:auto label, with or without a transition 354ms
     ✓ trackerState for {"tracker":{"default":"linear"}}: phase start "started", hand-off "In Review" 323ms
     ✓ trackerState for {"tracker":{"default":"jira"}}: phase start "In Progress", hand-off "In Review" 317ms
     ✓ trackerState for {"tracker":{"default":"jira","jira":{"review":"Code Review"}}}: phase start "In Progress", hand-off "Code Review" 311ms
     ✓ trackerState for {}: phase start null, hand-off null 318ms
   ✓ bkit issues comment (34)
     ✓ renders header fields in the order the flags were given 538ms
   ✓ bkit issues comment --post (7)
     ✓ renders audit comments from the report and preserves tracker adapters 429ms
     ✓ --file: an engine-action row per run dedups a re-run without reading the issue 352ms
   ✓ bkit issues comment workflow-run proof (7)
     ✓ session proof accepts a path under the outbox sessions folder even once deleted and refuses one outside it 378ms
     ✓ status proof accepts a status file with a run of the workflow and refuses a missing file or one without that run 361ms
     ✓ audit proof accepts a body file in its own audit outbox folder and refuses one elsewhere 327ms
     ✓ checks the run proof before skipping an issue-less call 394ms
   ✓ bkit issues labels --write (7)
     ✓ withholds the full label set after a failed authoritative read and prints the rule delta, including explicit clearing 1234ms
     ✓ on a cloud or CI runtime the board is skipped:cloud and never called 371ms
 ✓ .bkit/core/engine/commands/workflow/tasks.test.ts (70 tests) 9377ms
   ✓ bkit tasks currency (6)
     ✓ currency matches a task on a moved symbol 575ms
     ✓ currency leaves run logs out: a symbol named only in another plan's log matches no task 328ms
     ✓ currency exits 0 with no hunks when no task matches 343ms
     ✓ currency judges base...against (origin/dev), not base...HEAD 359ms
   ✓ bkit tasks takeover (28)
     ✓ addTakeoverTasks reuses the open task on a second call 318ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the task cap 725ms
     ✓ a refusal batch opens one fresh takeover group when the last group is at the test cap 334ms
     ✓ a conflicting takeover allocation preserves the plan and status 425ms
     ✓ packs a refusal larger than the task cap and records every test exactly once 342ms
     ✓ pendingTakeovers returns the earliest pending takeover group while addTakeoverTasks still reuses an unrecorded last group 351ms
     ✓ pack rejects an infeasible multi-file refusal batch without exponential backtracking 677ms
     ✓ rejects an infeasible 25-test 15-file refusal under default caps without exponential backtracking 456ms
     ✓ pendingTakeovers skips ticked takeover tasks and advances to later open takeover groups 363ms
 ✓ .bkit/core/engine/commands/workflow/progress.integration.test.ts (12 tests) 8070ms
   ✓ workflow progress command wiring (12)
     ✓ progress loop attempts and grants 1267ms
     ✓ workflow progress command wiring progress specialized completion producers 3698ms
     ✓ workflow progress command wiring progress gate only completions 462ms
     ✓ progress excludes noncompletions 1125ms
stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/status.test.ts (121 tests) 5783ms
   ✓ bkit status route (22)
     ✓ maps a rebased build-group-start parentSha to the rebased commit's parent while keeping an un-rebased ancestor unchanged 1270ms
   ✓ bkit status resume with an unticked takeover task (3)
     ✓ status resume restarts full applicable verification with missing commits after unfinished fixes and takeovers 948ms
 ✓ .bkit/core/engine/commands/workflow/context-fetch.test.ts (12 tests) 2258ms
   ✓ selected CI context evidence (3)
     ✓ accepts only matching complete CI receipts with nonempty logs 876ms
 ✓ .bkit/core/engine/commands/workflow/challenge.test.ts (78 tests) 5656ms
   ✓ bkit challenge gate (6)
     ✓ challenge gate writes a challenge-gate row 485ms
     ✓ challenge gate fetches origin dev first, so dev's own changes do not count 831ms
     ✓ challenge gate without --base sizes only the branch's own lines 391ms
 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 5321ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 306ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 481ms
     ✓ is null when first is not an ancestor of last, or either is missing 422ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 2532ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 376ms
 ✓ .bkit/core/engine/commands/workflow/step-table.test.ts (56 tests) 1609ms
 ✓ .bkit/core/engine/commands/workflow/counters.test.ts (92 tests) 1983ms
   ✓ bkit counters route --point (9)
     ✓ route and max return ask false by default for non-grill points and true for design.grill 340ms
 ✓ .bkit/core/engine/checks/status-holes.test.ts (80 tests) 1686ms
 ✓ .bkit/core/engine/commands/workflow/guard.integration.test.ts (7 tests) 1447ms
 ✓ .bkit/core/engine/commands/workflow/tests-jump.test.ts (4 tests) 956ms
   ✓ bkit tests jump (4)
     ✓ tests jump reports no match in the EXIT.NO style when the script finds none 359ms
 ✓ .bkit/core/engine/checks/tips/catalogue.test.ts (95 tests) 1045ms
 ✓ .bkit/core/engine/audits/workflows/workflow-shape.test.ts (383 tests) 954ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 330ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/shared/chats.test.ts (31 tests) 952ms
 ✓ .bkit/core/engine/audits/templates/template-ci-yml.test.ts (17 tests) 695ms
 ✓ .bkit/core/engine/commands/workflow/workflows.integration.test.ts (2 tests) 1043ms
   ✓ real failure command queues debug only for a debug next step and rejects auto workflow 954ms
 ✓ .bkit/core/engine/commands/workflow/challenge.integration.test.ts (2 tests) 547ms
 ✓ .bkit/core/engine/commands/workflow/summary.test.ts (111 tests) 142ms
 ✓ .bkit/core/engine/audits/workflows/verdict-vocabulary.test.ts (42 tests) 109ms
 ✓ .bkit/core/engine/audits/workflows/question-option-format.test.ts (71 tests) 497ms
 ✓ .bkit/core/engine/audits/workflows/text-omit-audit.test.ts (12 tests) 89ms
stdout | .bkit/core/engine/commands/stats.test.ts > bkit stats > writes .bkit/stats.md, and the same ledgers give the same file
# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

### Agent context peaks

No context data. A close records it from the Claude Code session that ran the workflow.

### Post-compaction rules re-reads

No compactions recorded (0/0, n/a).

## Direct chats (`utility`)

Rows a direct chat wrote outside any workflow run (`by.workflow` `utility`). They are never added to the workflow figures.

No outcome or compliance rows from direct chats.

# bkit stats

> [!CAUTION]
> **Purpose:** This repo's workflow statistics, computed from `.bkit/stats.jsonl`, `.bkit/friction.jsonl`, `docs/deferrals.jsonl`. Workflow closes append the rows; rows a direct chat wrote (`utility`) are reported apart.
>
> **Rules:**
>
> - Generated — do not edit. `bkit stats` rewrites this file.

## Rows

<!-- prettier-ignore -->
| Kind | Workflow rows | Direct-chat rows |
| --- | --- | --- |
| outcome | 1 | 0 |

<!-- prettier-ignore -->
| Workflow | Rows |
| --- | --- |
| build | 1 |

## Workflow runs

Rows a workflow close wrote at the end of a design, plan, build, debug or ship run.

### Run durations

No outcome row records a duration.

### Change size vs failures

A run counts as an error when it added failures. Dispatch-size threshold: 1000 lines added.

<!-- prettier-ignore -->
| Lines added | Runs | Errors | Error rate |
| --- | --- | --- | --- |
| XS (0–49) | 1 | 0 | 0.0% |

Attempt counters: 0 counted by the shell (trusted), 1 reported by the model (untrusted).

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

 ✓ .bkit/core/engine/commands/stats.test.ts (14 tests) 56ms
 ✓ .bkit/core/engine/cli.test.ts (153 tests) 76ms
 ✓ .bkit/core/engine/audits/workflows/untrusted-fence.test.ts (24 tests) 52ms
 ✓ .bkit/core/engine/tools/cli-doc.test.ts (7 tests) 39ms
 ✓ .bkit/core/engine/commands/workflow/summary-findings.test.ts (7 tests) 20ms
 ✓ .bkit/core/engine/commands/workflow/runs-month-boundaries.test.ts (2 tests) 14ms
 ✓ .bkit/core/engine/commands/workflow/guard.test.ts (2 tests) 7ms

 Test Files  51 passed (51)
   Affected  51 of 268 test files (related to 8 files)
      Tests  4388 passed (4388)
   Start at  18:38:35
   Duration  423.41s (tests 99%, import 1%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797323871983-90217-4798c935f9dd-piQQZI/reports/vitest-98873.xml

[bkit:gate:changed] named: vitest run --passWithNoTests .bkit/core/engine/audits/repo/test-file-script.integration.test.ts .bkit/core/engine/commands/analysis.test.ts .bkit/core/engine/commands/conventions.test.ts .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/workflows.test.ts .bkit/core/engine/shared/chats.test.ts

 RUN  v5.1.0 /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > undefined, never a throw, when a folder cannot be read
[bkit-telemetry] chat file agent-u.jsonl not read: EACCES: permission denied, open 'agent-u.jsonl'

stderr | .bkit/core/engine/commands/workflow/run-facts.test.ts > agentContextBlock > agentContextBlock returns undefined and never throws when another Antigravity conversation database has an unexpected column or a workspace file URL with a host
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin
[bkit-telemetry] antigravity workspace URL has no local path: File URL path must not include encoded / characters

 ✓ .bkit/core/engine/commands/workflow/run-facts.test.ts (84 tests) 6402ms
   ✓ runLines (5)
     ✓ counts deleted lines into changed 383ms
     ✓ cuts at each merge on the first-parent chain, so merged-in work is not counted 761ms
     ✓ is null when first is not an ancestor of last, or either is missing 441ms
   ✓ vitest.setup.ts host session isolation (1)
     ✓ vitest.setup.ts strips ANTIGRAVITY_CONVERSATION_ID and ANTIGRAVITY_APP_DATA_DIR alongside Claude session vars 3005ms
   ✓ hostChat — host detection (11)
     ✓ readHostHooks skips a record file that is a FIFO without waiting on it, and still reads the others 520ms
stderr | .bkit/core/engine/shared/chats.test.ts > shared/chats: Antigravity > readChat reads an Antigravity conversation whose workspace file URL turns unmappable after it was listed, with no workspace
[bkit-telemetry] antigravity workspace URL has no local path: File URL host must be "localhost" or empty on darwin

 ✓ .bkit/core/engine/shared/chats.test.ts (31 tests) 783ms
 ✓ .bkit/core/engine/commands/conventions.test.ts (16 tests) 565ms
   ✓ registered commands (3)
     ✓ follow the conventions, and list every exit code their source can return 484ms
 ✓ .bkit/core/engine/commands/analysis.test.ts (40 tests) 77ms
 ✓ .bkit/core/engine/commands/workflow/tests-base.test.ts (19 tests) 25873ms
   ✓ diagnostic case matching (1)
     ✓ requires one proven observation for each original occurrence 9720ms
   ✓ bound capture manifest identity (1)
     ✓ rejects mismatched or path-traversal manifest ids before diagnostic writes 4006ms
   ✓ diagnostic sameCase null classname contract (1)
     ✓ does not match an original failure missing classname to a named rerun class 2635ms
   ✓ tests base — --out under a linked folder (1)
     ✓ tests base accepts --out under a linked folder and keeps its accident refusals 1057ms
   ✓ tests base — load limit (6)
     ✓ tests base --diagnose gives a file whose load wait gave up a null verdict and still exits 0 1071ms
     ✓ tests base gives a base-commit file whose load wait gave up verdict unknown with a not-run reason 811ms
     ✓ tests base --diagnose shares one wait budget across multiple failing test files 2114ms
     ✓ tests base honours maxLoadPerCore 0 from the current checkout when the base commit enforces a low limit 954ms
     ✓ tests base redacts a tests-lock gave-up holder path from the base-commit reason 1182ms
     ✓ tests base --diagnose shares one wait budget across the diagnostic pass and the base-commit run 2313ms
stderr | .bkit/core/engine/commands/workflow/workflows.test.ts > bkit workflows close > outcome.models > an unreadable chat file never fails the close and the outcome row is still written
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'
[bkit-telemetry] chat file 0c0c0c0c-1111-2222-3333-444455556666.jsonl not read: EACCES: permission denied, open '0c0c0c0c-1111-2222-3333-444455556666.jsonl'

 ✓ .bkit/core/engine/audits/repo/test-file-script.integration.test.ts (17 tests) 88759ms
   ✓ bkit:test:file runs every test file kind into a JUnit report (9)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs reports its named test passed 20781ms
     ✓ bats — tests/shell/bkit-gh-stub.bats reports its named test passed 2630ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs reports its named test passed 2951ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… reports its named test passed 1240ms
     ✓ node — with no report path the test file is left as it was 19821ms
     ✓ bats — with no report path the test file is left as it was 2185ms
     ✓ node — with no report path the test file is left as it was 2397ms
     ✓ vitest — with no report path the test file is left as it was 1207ms
     ✓ a run naming files of two kinds is refused as a usage error 606ms
   ✓ bkit:test:file reports a failing test file kind as a red (2)
     ✓ node — a failing probe.test.mjs exits non-zero with a <failure> for its named test 819ms
     ✓ bats — a failing probe.bats exits non-zero with a <failure> for its named test 931ms
   ✓ bkit:lint:file passes a test file its linter does not cover (4)
     ✓ node — scripts/ci/bkit-test-awake.test.mjs lints clean 531ms
     ✓ bats — tests/shell/bkit-gh-stub.bats lints clean 491ms
     ✓ node — scripts/harvest/bkit-harvest.test.mjs lints clean 709ms
     ✓ vitest — .bkit/core/engine/audits/repo/config-ke… lints clean 653ms
   ✓ bkit:test:file ends a node --test file whose test awaits a child that never exits (1)
     ✓ node — a test awaiting a child that never exits fails within the limit 30799ms
 ✓ .bkit/core/engine/commands/workflow/workflows.test.ts (266 tests) 253584ms
   ✓ bkit workflows start (22)
     ✓ warns when the previous run for this fid was holey 418ms
     ✓ prints nothing when the previous run is clean, absent, or unreadable 1829ms
     ✓ takes the lock and opens run 1 with a workflow-started row carrying HEAD 312ms
     ✓ workflow-started freezes ask false defaults for build and debug runs 577ms
     ✓ freezes the workflow's own limits from package.json in the workflow-started row 334ms
     ✓ writes no limits for a workflow with no ask point 345ms
     ✓ does not open a new run when resuming the same workflow's IN_PROGRESS run 388ms
     ✓ resumes the workflow's own IN_PROGRESS run when another workflow's run came after it 403ms
     ✓ start records the chat that runs the workflow (6)
       ✓ writes one session row per chat; a resume in the same chat adds none 645ms
       ✓ a new run in the same chat gets its own session row 399ms
       ✓ names the host with no session field when the host sets no chat-id variable 348ms
       ✓ writes an antigravity session row when ANTIGRAVITY_CONVERSATION_ID is set 563ms
       ✓ workflows start writes a session row with platform unknown when no host is found 593ms
       ✓ a run resumed in another host gets a second session row naming that host 868ms
     ✓ opens the next run after a finished one, and after another workflow's run 370ms
     ✓ writes workflow-started for ship in the worktree being shipped, its lock in the main checkout 436ms
     ✓ design / plan / build / debug book in the current worktree 450ms
     ✓ --lock-held checks the lock is ours 462ms
     ✓ --branch refuses a checkout on another branch (exit 15), writing no row and taking no lock 397ms
     ✓ ship clears stale sentinels beside status.jsonl; other workflows leave them 594ms
   ✓ bkit workflows start — resume facts (12)
     ✓ workflows start reports the status of a reopened DECIDED decision file in openDecision 522ms
     ✓ workflows start does not report openDecision for a DECIDED decision file that a build-decision row names 309ms
     ✓ openDecision gate is null without the header 346ms
     ✓ openDecision gate ignores a Gate line below the header 311ms
   ✓ bkit workflows fail (52)
     ✓ workflows fail adds next:debug only when --next-step targets /bkit-debug 1212ms
     ✓ writes workflow-failed, releases its lock, and reports no handover 468ms
     ✓ aborts a rebase only when one is in progress 535ms
     ✓ aborts a merge left in progress (ship Step 4's hand-resolution state) 458ms
     ✓ the workflow-failed row survives the rebase abort when status.jsonl is tracked in the rebasing tree 479ms
     ✓ reports handoverNeeded and clears .rebase-failed after branches sync --merge leaves a pending conflict 994ms
     ✓ computes the bkit:failed label set; trackerState is null without a Linear or Jira tracker 307ms
     ✓ redacts credentials beyond the tracker keys from the error and stderr files 339ms
     ✓ redacts token-shaped values that no environment variable holds from the error and stderr files 407ms
     ✓ redacts refresh_token and id_token values and the ghu_, ghr_, sk_live_, rk_live_, ASIA, AIza and npm_ prefixes 333ms
     ✓ redacts JSON-quoted access_token, refresh_token and id_token values and keeps their keys 349ms
     ✓ scrubs the log folder of a linked worktree that sits outside the main checkout 310ms
     ✓ skips an error or stderr file outside the run's log folder, names it in refusedFiles, and still records the failure 858ms
     ✓ skips an error or stderr file that is a symbolic link to a file outside the log folder and leaves that file unchanged 854ms
     ✓ skips a log-folder file other than {workflow}-error.md and {workflow}-stderr.md, such as status.jsonl 405ms
     ✓ skips an error file it cannot rewrite, quotes none of it, and still records the failure 382ms
     ✓ keeps the --error text and says on the Error line that the error file was skipped, and why 357ms
     ✓ skips a stderr file in the log folder that is a hard link to a file outside it, and leaves that file unchanged 410ms
     ✓ skips an error file in the log folder that is a directory 421ms
     ✓ skips a stderr file in the log folder that is a FIFO, without waiting on it 397ms
     ✓ skips a missing error file, still prints the comment and names it in refusedFiles 386ms
     ✓ skips an error file that is a dangling symbolic link, still prints the comment and names it in refusedFiles 389ms
     ✓ bkit workflows fail refuses a bad --next-step with an exit code no other usage error shares 333ms
     ✓ a debug run in SOAK mode always needs a handover 309ms
   ✓ bkit workflows close (31)
     ✓ context peaks (6)
       ✓ records each agent type's peak from the closing Claude Code session 727ms
       ✓ counts subagents of an earlier chat the run's session rows name 701ms
       ✓ a Codex close started from a Claude Code shell reads no context from the inherited Claude chat 560ms
       ✓ records no context block, and still closes, outside a Claude Code session 531ms
       ✓ records orchestrator context peak from the closing Antigravity 2.0 session 515ms
       ✓ close writes its outcome row when an Antigravity conversation database cannot be queried 524ms
     ✓ outcome.models (2)
       ✓ two runs in one status file each record their own host in outcome.models 754ms
       ✓ an unreadable chat file never fails the close and the outcome row is still written 507ms
     ✓ writes workflow-done and schema-valid counter + outcome rows 516ms
     ✓ records ending held and publish false on the workflow-done row 540ms
     ✓ defaults the close row to ending done 512ms
     ✓ stamps its compliance rows with the same run.parentSha as its counter and outcome, at the close step 484ms
     ✓ writes plan source converted from a build-plan-convert row, ignores a planSource meta, and carries the repo / per-run ledger counts 507ms
     ✓ counts plan tasks from the task headings, never the sub-step checkboxes 516ms
     ✓ always writes the telemetry, whatever the runtime 513ms
     ✓ with no workflow-started row: time null, per-run counts omitted, attempt 1 366ms
     ✓ counts attempts from distinct workflow-started rows (a union merge may duplicate one) 469ms
     ✓ an unwritable stats path is logged and never fails the close 439ms
     ✓ appends the completeness row before the workflow-done row 503ms
     ✓ close on a tracker-none consumer writes a CLEAN completeness row for a fully journaled run 459ms
     ✓ prints one telemetry line on stderr when the journal looks dead at close 586ms
     ✓ writes one completeness row per close 911ms
     ✓ leaves out the previous run's rows that share a second with this run's start 459ms
     ✓ still closes when the completeness check throws 481ms
     ✓ still closes when the completeness row write throws 501ms
     ✓ ship: run.pr, size of the squash commit, and coverage 552ms
     ✓ lists the feature's docs and this workflow's logs on the ref as links 829ms
     ✓ per-run counts are distinct keys; failures come from docs/failures.jsonl 573ms
     ✓ absent ledgers still give a schema-valid row with zero per-run counts 493ms
   ✓ bkit workflows close — commit, outbox, comment (9)
     ✓ --message commits everything, and bkit:auto appends the auto-route marker 636ms
     ✓ --message never commits the bkit.workflows.worktree.copy entries (.env) 627ms
     ✓ --message commits when bkit.workflows.worktree.copy names a path outside the checkout 669ms
     ✓ an exact bkit:auto match only — a near-miss label leaves the subject alone 648ms
     ✓ --verbose-ci-local appends the verbose marker only when the run's pushMode is LOCAL 645ms
     ✓ --record-step writes the close step's row before workflow-done 470ms
     ✓ --outbox writes the artifact links and telemetry, and --number prints the close comment 500ms
     ✓ --number without --outbox is a usage error 494ms
   ✓ bkit workflows handover (61)
     ✓ --push commits and pushes the record on the feature branch without a handover 619ms
     ✓ --push never commits the bkit.workflows.worktree.copy entries (.env), gitignored or not 621ms
     ✓ handover --push commits the record when a copy entry points outside the checkout 636ms
     ✓ --push commits the aborted subject, pushes, and links the handover in the comment 629ms
     ✓ --push keeps the remote head when the branch has an open PR (exit 9, no link) 451ms
     ✓ --flush lands ONE FAILED commit on dev from a throwaway checkout, the main checkout untouched 1500ms
     ✓ --flush with nothing to record commits and pushes nothing 736ms
     ✓ --flush carries the named worktree's logs into the dev commit 1446ms
     ✓ --flush refused by dev with the PR path failing keeps the record and exits 10 1672ms
     ✓ --flush refused by dev publishes the FAILED record through a PR 1930ms
     ✓ --flush refused by dev links the handover comment at dev once the PR merged 1812ms
     ✓ closePr titles the PR by the record it carries 1815ms
     ✓ --flush refused by dev twice for one FID publishes the second record through a PR 13778ms
     ✓ --flush refused by dev with ship-failed left on origin and no PR opens one PR on that branch 2654ms
     ✓ --flush refused by dev with a squash-merged ship-failed tip left on origin lands the new record 2897ms
     ✓ --flush refused by dev does not merge a leftover tip that changes code 1774ms
     ✓ --flush refused by dev with gh pr create failing names the pushed ship-failed branch 1750ms
     ✓ --flush refused by dev links the handover comment at the pushed commit when the PR did not merge 1915ms
     ✓ --flush refused by dev keeps the unmerged handover link readable after the branch is deleted 1797ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a symlinked ledger 2238ms
     ✓ --flush refused by dev with a fork PR on the ship-failed branch name opens its own PR 3165ms
     ✓ --flush refused by dev onto a leftover ship-failed branch keeps the skip token on the pushed head 13545ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a skill 4558ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl 4710ms
     ✓ --flush refused by dev runs the landing gate on a merged leftover tip 4959ms
     ✓ --flush refused by dev does not merge a leftover tip that adds files below a deeper logs folder 2094ms
     ✓ --flush refused by dev does not merge a leftover tip that adds a non-log file to the run's log folder 1897ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes ledger rows 2159ms
     ✓ --flush refused by dev does not merge a leftover tip that turns a ledger binary 2087ms
     ✓ --flush refused by dev does not merge a leftover tip that deletes a row from a ledger whose name git quotes 2133ms
     ✓ --flush refused by dev does not merge a leftover tip that writes .bkit/issues.jsonl in other letter case 1877ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in letter case 2116ms
     ✓ --flush refused by dev does not merge a leftover tip that writes another feature's log folder 1933ms
     ✓ --flush refused by dev merges a leftover tip without a shared-ledger row the local checkout does not hold 2918ms
     ✓ --flush refused by dev merges a leftover tip without the rows its forged start row vouches for 2935ms
     ✓ --flush refused by dev merges a leftover tip without the blank line it adds to a shared ledger 3120ms
     ✓ --flush refused by dev does not merge a leftover tip whose path differs from dev's only in Unicode normal form 2150ms
     ✓ --flush refused by dev does not merge a leftover tip that adds two paths differing only in letter case 1830ms
     ✓ --flush refused by dev merges a leftover tip whose shared-ledger rows the local ledger also holds 2748ms
     ✓ --flush refused by dev does not merge a leftover tip with a log name outside the safe characters 1895ms
     ✓ --flush refused by dev names a leftover tip's paths escaped 1944ms
     ✓ route and message: every exit the handover reaches ends the run as a stop (6)
       ✓ exit 0, pushed → route stop, no message 595ms
       ✓ ship's owner Stop on an open PR: exit 9, push skipped → route stop with the not-pushed line 420ms
       ✓ exit 10, the push refused → route stop with the not-pushed line 602ms
       ✓ exit 11, dev cannot be fetched → route stop with the not-pushed line 557ms
       ✓ --ref, no push → route stop, no message 321ms
       ✓ exit 80, gh cannot answer the open-PR lookup → prints nothing, so the workflow reads no route 486ms
     ✓ --push on dev lands only the logs and ledgers through a throwaway checkout, never the checkout's code 1525ms
     ✓ --push on dev hands the landed record back, so local dev fast-forwards onto it 1811ms
     ✓ --push on dev keeps a staged ledger in the checkout and names it 1484ms
     ✓ --push on dev carries only this run's rows: other sessions' rows and older rows stay put 1779ms
     ✓ --push on dev never carries the stats script's chat and run rows, whatever their workflow 1521ms
     ✓ --push on dev never carries another run's stats rows: a run.parentSha that is none of the run's shas 1536ms
     ✓ --push on dev never carries a row whose references name another feature 1527ms
     ✓ --push on dev with no start row carries no shared-ledger row, and says so 1531ms
     ✓ a second --push on dev lands the run's rewritten log, not only new files 2852ms
     ✓ --push on dev refused keeps the record in the checkout and exits 10 1430ms
     ✓ --push commits in the named worktree, not the checkout it runs from 764ms
   ✓ bkit workflows close --flush (ship) (13)
     ✓ preserves newer feature work when closing an already merged PR 2173ms
     ✓ preserves unlanded file deletions and ledger additions on close 3725ms
     ✓ preserves dirty work and uncertain branch evidence during close 3635ms
     ✓ preserves a local feature ref changed after its cleanup proof 3693ms
     ✓ lands ONE DONE commit on dev carrying the book, then removes the worktree and branch 1870ms
     ✓ a close that did not land keeps the lock, the worktree and the branch for the Failure Path 1479ms
     ✓ a close that landed releases the lock 1944ms
     ✓ removes the worktree before it releases the lock 1781ms
     ✓ close PR (dev refused the push) (4)
       ✓ closePr with base dev still merges 2410ms
       ✓ a second refused close for one FID reuses the open ship-close PR 13404ms
       ✓ a second refused close waits for the reused PR head to reach the pushed tip before merging 3741ms
       ✓ closePr refuses when the PR base is unknown 2061ms
     ✓ leaves a worktree no workflow created, and its branch, in place 1471ms
   ✓ --post on fail / links (6)
     ✓ fail --post fallback withholds the full label set and retains labels read before a write failure 472ms
     ✓ fail --post with the run's token: an engine-action row in status.jsonl dedups a re-run; commentFile holds the body 634ms
   ✓ bkit workflows close / handover — a debug run in place on dev that shares its checkout (12)
     ✓ close with a shared-checkout record never commits a recorded path 822ms
     ✓ close exits 10 when a recorded path changed during the run, writing no row and committing nothing 365ms
     ✓ close exits 14 when the run has no shared-checkout record, writing no row and committing nothing 302ms
     ✓ a second run's record does not let this FID's close commit 384ms
     ✓ record is present after workflows close and before the push 782ms
     ✓ handover --push lists the run's commits in a run-commits row (6)
       ✓ an IN_PROGRESS run gets one row with the record's commits and startSha, landed with the handover 1525ms
       ✓ an IN_PROGRESS run also keeps a local parked copy of the commit list 1524ms
       ✓ a run closed by workflow-failed keeps no parked copy 1518ms
       ✓ a run closed by workflow-done keeps no parked copy 1481ms
       ✓ a FAILED run gets no row 1477ms
       ✓ a DONE run gets no row 1749ms
     ✓ failed handover from dev removes the record and keeps recorded paths 1502ms
   ✓ bkit workflows input (10)
     ✓ plan appends the parent design and the audit reports in order, each dated; a missing one exits 13 321ms
     ✓ newerThanPlan counts the comments posted after the plan's last commit, by author date 346ms
   ✓ bkit workflows close --final-return (8)
     ✓ prints the summary verbatim, the issue link, the suggested replies and the tips 1874ms
     ✓ without facts or a warning prints the summary, the replies and the tips only 907ms
     ✓ puts each --line after the summary, in flag order 608ms
     ✓ --summary prints the file and keeps a copy in --outbox 558ms
     ✓ --summary on a missing file prints the --summary-missing line instead of exiting 13 551ms
   ✓ bkit workflows start — the run's progress link (3)
     ✓ a resumed start with another session keeps the run's first link 450ms

 Test Files  7 passed (7)
      Tests  473 passed (473)
   Start at  18:45:39
   Duration  254.24s (tests 99%)

JUNIT report written to /var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797323871983-90217-4798c935f9dd-piQQZI/reports/vitest-67542.xml

[bkit:gate:changed] named: node --test --import=tsx --test-timeout=180000 --test-force-exit --test-reporter=spec --test-reporter-destination=stdout --test-reporter=junit --test-reporter-destination=/var/folders/td/lj74ml2d0jz3thjqszy13trh0000gn/T/bkit-gate-exec-gen-1797323871983-90217-4798c935f9dd-piQQZI/reports/node-98857.xml scripts/harvest/bkit-harvest.test.mjs
bkit-harvest
▶ bkit-harvest
  ✔ slugFromRemote reads ssh and https remotes (0.669583ms)
  ✔ bkitCalls finds real bkit commands, direct and through a B=…/bkit variable, and skips prose (1.10475ms)
  ✔ expandedCommand reads opencode's anchor and Cursor's command block (0.607625ms)
  ✔ modelFamily gives one name per model across hosts (0.268042ms)
  ✔ versionAt is null before the first recorded version (0.126459ms)
  ✔ isoWeek puts a Sunday in the week that started the Monday before (14.795583ms)
  ✔ claude-code: one folded row per chat, with fingerprints and no prose (64.207458ms)
  ✔ a second scan appends nothing when the chats are unchanged (0.950209ms)
  ✔ a stored chat row without the split across runs is read again (2.704792ms)
  ✔ a resumed chat gets a new row with the same key; nothing is rewritten (2.582375ms)
  ✔ a chat changed inside the settle window is written as open, then again once settled (4.295167ms)
  ✔ codex: $bkit-build, parentSha, failed command, duplicate token event, subagent folded in (5.160709ms)
  ✔ codex: a zstd-compressed rollout is read like a plain one (4.119667ms)
  ✔ rescan re-reads a counted chat and appends a row only when the result changed (5.726542ms)
  ✔ codex: a guardian reviewer subagent is named codex-guardian and its tokens count (3.294375ms)
  ✔ chatClass leaves host reviewer agents out of the bkit-or-other agent count (0.295292ms)
  ✔ opencode: expanded command, exit code, subagent, fork counts only its own messages (16.281292ms)
  ✔ cursor: no token counts, command block, MCP naming, rejected call, subagent, archived transcript (19.122833ms)
  ✔ antigravity: tokens per model call, exit code, and the host folder is left untouched (14.346916ms)
  ✔ the report resolves names, links the chat to its outcome row exactly, and breaks down by platform and model (5.563084ms)
  ✔ toolMix counts each host's tool names and the shell commands by what they did (0.186584ms)
  ✔ a workflow named only in the host's summary keeps the issue but is not a workflow run (0.321417ms)
  ✔ planTasks reads both task shapes, `;` and bulleted Test first, and n/a (0.549125ms)
  ✔ splitRuns keeps a close step written after the end row in its run (3.276417ms)
  ✔ endingOf: a failure only at close is close-failed; a later close that starts CI is done (0.2875ms)
  ✔ derives held from a workflow-done row ending held (0.078084ms)
  ✔ keeps a normal done run as done (0.086084ms)
  ✔ counts held runs in the workflow report (5.50375ms)
  ✔ scan appends one run row per finished run, with fingerprints and no FID text (18.35275ms)
  ✔ a run without an end row is written as open, then settles as stopped or paused (54.977125ms)
  ✔ the report shows token types, agents, features, the verify loop, plan shape and step minutes (2.501208ms)
  ✔ the plan shape report reads a group plan (1.555875ms)
  ✔ active spans end at a gap over 5 minutes, and subagent events fill the main chat's wait (0.505ms)
  ✔ a run's active minutes come from its issue's chats, per step, and a newly counted chat re-counts it (53.1945ms)
  ✔ a run's parentSha is its last workflow-done row's, else its last close step's, else null (0.791333ms)
  ✔ runLines counts the run's own commits by code, tests and docs, leaving out merged-in work and plans (476.71375ms)
  ✔ testOrderGaps reads the current and the older report format, and only the round's own gaps (0.1355ms)
  ✔ plan shape stores every task's numbers and judges none; the reason is the check's own (1.505541ms)
  ✔ plan marker and fence regexes are the TS parser's (0.738708ms)
  ✔ buildFacts keys verify rounds by group (0.700208ms)
  ✔ buildFacts still reads an old subPlan run (0.4465ms)
  ✔ the build verify report groups rounds by group, and an old run's by sub-plan (1.800958ms)
  ✔ planShape reads groups (1.094417ms)
  ✔ planShape still reads an old sub-plan run (0.951541ms)
  ✔ the report lists open runs, marked, and leaves them out of the medians (1.239ms)
  ✔ validateTotals accepts every row the scans wrote (0.529375ms)
  ✔ validateTotals refuses each kind of mismatched total (8.110583ms)
  ✔ the writer skips a row that fails validateTotals and says why (1.493209ms)
  ✔ normalize maps a schema-1 chat row into the schema-3 shape (0.887667ms)
  ✔ a schema-2 chat row reads with context names (0.25525ms)
  ✔ normalize maps a schema-1 run row, its plan and build facts (0.667583ms)
  ✔ normalize puts an opencode chat's bash categories on its lowercase bash tool (0.175542ms)
  ✔ normalize sums a chat's total tokens from its models, as a fresh scan writes them (0.158333ms)
  ✔ normalize leaves null by fields out and always gives an outcome its ledgers (0.148917ms)
  ✔ normalize maps schema-1 outcome, counter and compliance rows (0.35425ms)
  ✔ the report renders a ledger that mixes schema-1 and schema-2 rows of every kind (2.270292ms)
  ✔ outcome readers keep only the newest row per repo, workflow and parentSha (0.545375ms)
  ✔ the run check pairs outcome rows with run rows on parentSha, per repo (0.696333ms)
  ✔ outcome readers keep a direct chat's outcome rows apart from workflow rows (0.197042ms)
  ✔ workflow starts: a Claude slash command names its issue as #N, N, URL or branch (0.404042ms)
  ✔ workflow starts: a start that names a PR, a CI run or nothing is a run with no issue (0.152333ms)
  ✔ workflow starts: a Codex skill link anywhere in the prompt, one entry per link (0.1705ms)
  ✔ workflow starts: a typed command anywhere in the prompt, with $ or / (0.604625ms)
  ✔ workflow starts: prose that names a workflow is not a start (0.068ms)
  ✔ workflow starts: a Skill tool call names a workflow, with or without a plugin prefix (0.261709ms)
  ✔ a chat that started a workflow with no issue still counts as running it (0.275916ms)
  ✔ run usage splits one chat by turn time (0.864834ms)
  ✔ agent instance records context at turn 10 (0.201375ms)
  ✔ plan reads count full and partial (0.662291ms)
  ✔ run row records owner waits and stops (1.928958ms)
  ✔ MARK_ROWS is the engine's (0.890375ms)
ℹ tests 71
ℹ suites 0
ℹ pass 71
ℹ fail 0
ℹ cancelled 0
ℹ skipped 0
ℹ todo 0
ℹ duration_ms 1533.709042

[bkit:gate:changed] lint: oxlint -c .oxlintrc.json --type-aware --tsconfig tsconfig.test.json --deny-warnings -f json .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts

[bkit:gate:changed] format: prettier --check --ignore-unknown .bkit/core/engine/commands/workflow/run-facts.test.ts .bkit/core/engine/commands/workflow/tests-base.test.ts .bkit/core/engine/commands/workflow/tests-base.ts .bkit/core/engine/shared/chats.test.ts .bkit/core/engine/shared/chats.ts dist/commands/workflow/tests-base.js dist/shared/chats.js scripts/harvest/bkit-harvest.test.mjs
Checking formatting...
All matched files use Prettier code style!

[bkit:gate:changed] types: pnpm typecheck

> @cbartens/bkit@6.3.0 typecheck /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc --noEmit && pnpm bkit:typecheck:tests


> @cbartens/bkit@6.3.0 bkit:typecheck:tests /Users/christian/Documents/GitHub/bkit/.worktrees/1225-test-commands-enforce
> tsc -p tsconfig.test.json


[bkit:gate:changed] every stage passed
